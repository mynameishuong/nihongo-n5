import { exams, examSections } from "./exam-data.js";
import { examAudio } from "./exam-audio-index.js";
import { beginSection, finishSection, formatRemaining, listeningSchedule, newAttempt } from "./exam-session.js";
import { examView, exampleView, pickerView, questionView } from "./exam-views.js";

const root = document.querySelector("#exam-main");
const dialog = document.querySelector("#exam-confirm");
const notice = document.querySelector("#exam-notice");
const reader = new Audio();
const storageKey = "nihongo-n5.mock-exams.v1";
let playerToken = 0;
let playingKey = "";
let listeningAllowed = false;
let visibleQuestion = -1;
let timeline = [];
let feedbackTimer;
let pendingConfirm;
let wrongOnly = true;
let { active, history } = restore();

function restore() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? "{}") ?? {};
    const current = saved.active;
    const valid = exams.some(({ number }) => number === current?.number) &&
      ["ready", "running", "result"].includes(current.phase) &&
      examSections[current.section] && current.answers && typeof current.answers === "object" &&
      (current.phase !== "running" || (Number.isFinite(current.startedAt) && Number.isFinite(current.deadline)));
    return { active: valid ? current : null, history: saved.history ?? {} };
  } catch {
    return { active: null, history: {} };
  }
}

function notify(message) {
  notice.textContent = message;
  notice.hidden = false;
  clearTimeout(feedbackTimer);
  feedbackTimer = setTimeout(() => { notice.hidden = true; }, 5000);
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ active, history }));
  } catch {
    notify("Trình duyệt chưa cho lưu lượt thi. Bạn vẫn có thể làm bài trong trang này.");
  }
}

const items = () => exams[active.number - 1].sections[active.section];

function render({ focus = false, scroll = false } = {}) {
  visibleQuestion = -1;
  root.innerHTML = examView(active, history, wrongOnly);
  if (focus) root.focus({ preventScroll: true });
  if (scroll) window.scrollTo({ top: 0, behavior: "instant" });
}

function stopReader() {
  playerToken++;
  playingKey = "";
  reader.pause();
  reader.removeAttribute("src");
  reader.load();
}

function playClip(key, src, elapsedAt = null) {
  if (playingKey === key) return;
  stopReader();
  playingKey = key;
  const token = playerToken;
  const fail = () => {
    if (token !== playerToken || playingKey !== key) return;
    playingKey = "";
    if (elapsedAt !== null && active?.phase === "running" && active.section === 2) {
      listeningAllowed = false;
      updateListening(Date.now());
    } else notify("Chưa phát được âm thanh. Bạn có thể thử lại.");
  };
  reader.src = src;
  reader.playbackRate = 1;
  reader.onloadedmetadata = elapsedAt === null ? null : () => {
    if (token === playerToken && Number.isFinite(reader.duration)) {
      const elapsed = Math.max(0, (Date.now() - elapsedAt) / 1000);
      reader.currentTime = Math.min(elapsed, reader.duration);
    }
  };
  reader.onerror = fail;
  reader.onended = () => {
    if (token === playerToken && elapsedAt === null) playingKey = "";
  };
  reader.play().catch(fail);
}

function playPractice(key) {
  if (!Object.hasOwn(examAudio, key)) return;
  if (playingKey === key) stopReader();
  else playClip(key, examAudio[key].src);
}

function submit() {
  if (!active || active.phase !== "running") return;
  stopReader();
  listeningAllowed = false;
  finishSection(active);
  if (active.phase === "result") {
    history[active.number] = { answers: { ...active.answers } };
    wrongOnly = true;
  }
  save();
  if (dialog.open) dialog.close("cancel");
  render({ focus: true, scroll: true });
}

function ask(title, message, label, callback) {
  dialog.querySelector("#confirm-title").textContent = title;
  dialog.querySelector("#confirm-message").textContent = message;
  dialog.querySelector("#confirm-action").textContent = label;
  dialog.returnValue = "";
  pendingConfirm = callback;
  dialog.showModal();
}

function updateListening(now) {
  const elapsed = now - active.startedAt;
  const pointer = timeline.findIndex(({ end }) => elapsed < end);
  if (pointer === -1) {
    submit();
    return;
  }
  const slot = timeline[pointer];
  const panel = root.querySelector("#listen-question");
  if (!panel) return;
  if (visibleQuestion !== pointer) {
    visibleQuestion = pointer;
    panel.innerHTML = slot.question ? questionView(slot.question, active) : exampleView(slot.group);
    root.querySelector("#listen-progress").textContent = slot.question ? "Câu " + slot.question.number + "/" + items().length : "Ví dụ · Dạng " + (slot.group + 1);
  }
  const preview = elapsed < slot.speakingAt;
  const speaking = !preview && elapsed < slot.speakingUntil;
  const status = !listeningAllowed ? "Bật âm thanh để nghe tiếp ở vị trí hiện tại. Đồng hồ vẫn chạy." :
    preview ? "Chuẩn bị nghe " + formatRemaining(slot.speakingAt - elapsed) :
      speaking ? (slot.question ? "Đang phát. Bạn có thể chọn đáp án khi nghe." : "Đang phát ví dụ.") :
        (slot.question ? "Thời gian trả lời " : "Câu kế tiếp sau ") + formatRemaining(slot.end - elapsed);
  const label = root.querySelector("#listen-status");
  if (label.textContent !== status) label.textContent = status;
  root.querySelector("#listen-enable").hidden = listeningAllowed;
  if (speaking && listeningAllowed) playClip(slot.key, slot.src, active.startedAt + slot.speakingAt);
  else if (!speaking && playingKey) stopReader();
}

function tick() {
  if (active?.phase !== "running") return;
  const now = Date.now();
  if (now >= active.deadline) {
    submit();
    return;
  }
  const timer = root.querySelector(".exam-clock");
  const text = formatRemaining(active.deadline - now);
  if (timer && timer.textContent !== text) {
    timer.textContent = text;
    timer.classList.toggle("urgent", active.deadline - now <= 60000);
  }
  if (active.section === 2) updateListening(now);
}

function clearAttempt() {
  stopReader();
  active = null;
  listeningAllowed = false;
  save();
  render({ focus: true, scroll: true });
}

function start() {
  if (active?.phase !== "ready") return;
  stopReader();
  if (active.section === 2) {
    listeningAllowed = true;
    timeline = listeningSchedule(items(), examAudio);
  }
  beginSection(active, Date.now());
  save();
  render({ focus: true, scroll: true });
  tick();
}

function jump(position) {
  if (active?.phase !== "running" || active.section >= 2 || !items()[position]) return;
  if (Date.now() >= active.deadline) {
    submit();
    return;
  }
  active.cursor = position;
  save();
  render({ focus: true });
  root.querySelector(".exam-question").scrollIntoView({ block: "start" });
}

root.addEventListener("click", (event) => {
  const control = event.target.closest("[data-exam]");
  if (!control || control.disabled) return;
  switch (control.dataset.exam) {
    case "sound": playPractice("sound-check"); break;
    case "review-audio":
      if (active?.phase === "result") playPractice(control.dataset.key);
      break;
    case "list":
      if (!active || (active.phase === "ready" && active.section === 0) || active.phase === "result") clearAttempt();
      break;
    case "choose":
      stopReader();
      active = newAttempt(Number(control.dataset.deck));
      save();
      render({ focus: true, scroll: true });
      break;
    case "previous-result": {
      const number = Number(control.dataset.deck);
      const previous = history[number];
      if (!previous) break;
      stopReader();
      active = { ...newAttempt(number), phase: "result", answers: { ...previous.answers } };
      wrongOnly = true;
      save();
      render({ focus: true, scroll: true });
      break;
    }
    case "filter":
      wrongOnly = !wrongOnly;
      render();
      root.querySelector('[data-exam="filter"]').focus({ preventScroll: true });
      root.querySelector(".exam-review-section")?.setAttribute("open", "");
      break;
    case "start": start(); break;
    case "enable-audio":
      if (active?.section === 2 && active.phase === "running") {
        listeningAllowed = true;
        tick();
      }
      break;
    case "jump": jump(Number(control.dataset.at)); break;
    case "submit": {
      if (active?.phase !== "running" || active.section >= 2) break;
      const remaining = items().filter(({ id }) => !Object.hasOwn(active.answers, id)).length;
      const message = (remaining ? "Còn " + remaining + " câu bỏ trống. " : "") + "Phần này sẽ được khóa khi nộp.";
      ask("Nộp phần này?", message, "Nộp phần", submit);
      break;
    }
    case "abandon":
      ask("Bỏ lượt thi đang làm?", "Các đáp án của lượt đang làm sẽ bị xóa.", "Bỏ lượt thi", clearAttempt);
      break;
  }
});

root.addEventListener("change", (event) => {
  const radio = event.target.closest("input[data-answer]");
  if (!radio || active?.phase !== "running") return;
  const now = Date.now();
  if (now >= active.deadline) {
    submit();
    return;
  }
  const slot = timeline[visibleQuestion];
  const question = active.section === 2 ? slot?.question : items()[active.cursor];
  if (question?.id !== radio.dataset.answer || (active.section === 2 && now - active.startedAt >= slot.end)) return;
  active.answers[question.id] = Number(radio.value);
  save();
  const picker = root.querySelector("#exam-picker");
  if (picker) picker.innerHTML = pickerView(items(), active);
});

dialog.addEventListener("close", () => {
  const callback = pendingConfirm;
  pendingConfirm = null;
  if (dialog.returnValue === "confirm") callback?.();
});

function restoreTimeline() {
  if (active?.phase === "running" && active.section === 2) timeline = listeningSchedule(items(), examAudio);
}

document.addEventListener("visibilitychange", tick);
window.addEventListener("pagehide", () => {
  stopReader();
  listeningAllowed = false;
});
window.addEventListener("pageshow", tick);
window.addEventListener("storage", (event) => {
  if (event.key !== storageKey) return;
  stopReader();
  ({ active, history } = restore());
  listeningAllowed = false;
  restoreTimeline();
  render();
  tick();
});

restoreTimeline();
render();
tick();
setInterval(tick, 250);
