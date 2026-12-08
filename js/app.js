
import { icon } from "./icons.js";
import { audioIndex as practiceAudio } from "./audio-index.js";
import { lessonAudioIndex } from "./lesson-audio-index.js";
import { evaluateSpeech, recognizeJapanese, speakJapanese, startRecording, stopSpeaking } from "./voice.js";
import { banks, isDone, modules, outline, pages, pageView, quizMessage, renderShell, speedOptions, wordGrid } from "./views.js";

const app = document.querySelector("#app");
const toast = document.querySelector("#toast");
const audioIndex = { ...lessonAudioIndex, ...practiceAudio };
const storageKey = "nihongo-n5.study.v1";
const drawerMode = matchMedia("(max-width: 52.5rem)");
let toastTimer;
let speechButton;
let currentAudio;

function loadProgress() {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) ?? "{}") ?? {};
    return {
      done: Object.fromEntries(modules.map(({ id }) => [id, Array.isArray(data.done?.[id]) ? data.done[id] : []])),
      starred: Array.isArray(data.starred) ? data.starred : [],
      speed: speedOptions.some(([speed]) => speed === data.speed) ? data.speed : 1,
      chapter: typeof data.chapter === "string" ? data.chapter : "",
    };
  } catch {
    return { done: {}, starred: [], speed: 1, chapter: "" };
  }
}

function storeProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state.saved));
  } catch {
    announce("Trình duyệt chưa cho lưu tiến độ. Bạn vẫn có thể học trong phiên này.");
  }
}

function blankChat() {
  return {
    started: false, turn: 0, history: [], draft: "", message: "", correct: false, error: false,
    hint: false, recording: null, recognizing: false, recognizer: null, requesting: false, url: "",
  };
}

function routeFromHash() {
  const [route, id] = location.hash.slice(1).split("/");
  return { route: Object.hasOwn(pages, route) ? route : "home", id };
}

const initial = routeFromHash();
const state = {
  route: initial.route, saved: loadProgress(), selected: {}, kana: "hiragana",
  wordSearch: "", wordTopic: "", starredOnly: false, vocabChapter: null, chapterWriting: null,
  answers: new Map(), chat: blankChat(), drawGuide: true, strokes: [],
};

if (state.saved.chapter) state.selected.plan = state.saved.chapter;
if (initial.id) state.selected[initial.route] = initial.id;
if (initial.route === "vocab" || initial.route === "write") setChapterFilter(initial.route, initial.id);

app.innerHTML = renderShell(state);
const content = document.querySelector("#content");

function announce(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.hidden = false;
  toastTimer = setTimeout(() => { toast.hidden = true; }, 4000);
}

function clearSpeechMarker() {
  speechButton?.removeAttribute("data-playing");
  speechButton = undefined;
}

function stopAudio() {
  clearSpeechMarker();
  if (currentAudio) {
    const audio = currentAudio;
    currentAudio = undefined;
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
  }
  stopSpeaking();
}

function play(text, button, { internal = false } = {}) {
  if (!text) return;
  if (!internal && state.route === "speak" && (state.chat.recording || state.chat.requesting || state.chat.recognizing)) {
    announce("Dừng mic trước khi phát âm thanh mẫu.");
    return;
  }
  if (button && speechButton === button) {
    stopAudio();
    return;
  }
  stopAudio();
  speechButton = button;
  button?.setAttribute("data-playing", "true");

  if (Object.hasOwn(audioIndex, text)) {
    const audio = new Audio(audioIndex[text]);
    currentAudio = audio;
    audio.playbackRate = state.saved.speed;
    audio.preservesPitch = true;
    audio.addEventListener("ended", () => {
      if (audio !== currentAudio) return;
      currentAudio = undefined;
      clearSpeechMarker();
    });
    const fallback = () => {
      if (audio !== currentAudio) return;
      currentAudio = undefined;
      playBrowserVoice(text);
    };
    audio.addEventListener("error", fallback, { once: true });
    audio.play().catch(fallback);
    return;
  }

  playBrowserVoice(text);
}

function playBrowserVoice(text) {
  try {
    speakJapanese(text, {
      rate: state.saved.speed,
      onEnd: clearSpeechMarker,
      onError(error) {
        clearSpeechMarker();
        announce(error.message);
      },
    });
  } catch (error) {
    clearSpeechMarker();
    announce(error.message);
  }
}

function finishChatSession() {
  const oldChat = state.chat;
  state.chat = blankChat();
  oldChat.recognizer?.cancel();
  oldChat.recording?.cancel();
  if (oldChat.url) URL.revokeObjectURL(oldChat.url);
}

function setMenu(open) {
  const isOpen = drawerMode.matches && open;
  app.classList.toggle("nav-open", isOpen);
  const menu = app.querySelector(".menu-toggle");
  const sidebar = app.querySelector(".sidebar");
  menu.setAttribute("aria-expanded", String(isOpen));
  menu.setAttribute("aria-label", isOpen ? "Đóng menu" : "Mở menu");
  menu.innerHTML = icon(isOpen ? "x" : "menu");
  sidebar.inert = drawerMode.matches && !isOpen;
  if (isOpen) sidebar.querySelector('[aria-current="page"]')?.focus();
}

function renderPage({ focus = false, detail = false } = {}) {
  content.innerHTML = pageView(state);
  const page = pages[state.route];
  document.querySelector("#current-page").textContent = page.title;
  document.title = state.route === "home" ? "Nihongo N5 · Học tiếng Nhật" : `${page.title} · Nihongo N5`;
  app.querySelectorAll(".nav-button").forEach((link) => {
    if (link.dataset.route === state.route) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  if (state.route === "write") mountCanvas();
  const log = content.querySelector(".chat-log");
  if (log) log.scrollTop = log.scrollHeight;
  if (focus) {
    content.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  } else if (detail && drawerMode.matches) {
    document.querySelector("#lesson-detail")?.scrollIntoView({ block: "start", behavior: "instant" });
  }
}

function selectedLesson(route = state.route) {
  const items = banks[route];
  return items?.find((item) => item.id === state.selected[route]) ?? items?.[0];
}

function setChapterFilter(route, id) {
  const chapter = outline.find((item) => String(item.id) === id);
  if (route === "vocab") {
    const number = chapter?.chapter ?? null;
    if (number !== state.vocabChapter) {
      state.wordSearch = "";
      state.wordTopic = "";
      state.starredOnly = false;
    }
    state.vocabChapter = number;
    return number ? chapter.id : undefined;
  }
  state.chapterWriting = chapter?.writingIds?.length ? chapter.writingIds : null;
  if (state.chapterWriting) {
    if (!state.chapterWriting.includes(state.selected.write)) state.selected.write = state.chapterWriting[0];
    return chapter.id;
  }
  return undefined;
}

function routeTo(route, id, { fromHistory = false } = {}) {
  if (!Object.hasOwn(pages, route)) route = "home";
  const previousRoute = state.route;
  const sameLesson = !id || selectedLesson()?.id === id;
  if (previousRoute !== route || !sameLesson) {
    stopAudio();
    if (previousRoute === "speak") finishChatSession();
  }
  if (previousRoute !== route || (route === "write" && !sameLesson)) state.strokes = [];
  const chapterFilter = route === "vocab" || route === "write" ? setChapterFilter(route, id) : undefined;
  const targetId = route === "plan"
    ? outline.find((item) => String(item.id) === id)?.id
    : banks[route]?.find((item) => item.id === id)?.id;
  if (targetId !== undefined) state.selected[route] = String(targetId);
  state.route = route;
  if (route === "plan") rememberChapter(state.selected.plan ?? outline[0]?.id);
  if (!fromHistory) {
    const pathId = chapterFilter ?? targetId;
    const hash = `#${route}${pathId === undefined ? "" : `/${pathId}`}`;
    if (location.hash !== hash) history.pushState(null, "", hash);
  }
  setMenu(false);
  renderPage({ focus: true });
}

function rememberChapter(id) {
  if (id === undefined) return;
  state.selected.plan = String(id);
  if (state.saved.chapter === String(id)) return;
  state.saved.chapter = String(id);
  storeProgress();
}

function setDone(route, id, done = true) {
  const values = new Set(state.saved.done[route]);
  if (values.has(id) === done) return;
  if (done) values.add(id);
  else values.delete(id);
  state.saved.done[route] = [...values];
  storeProgress();
}

function refreshWords(focusAction, focusID) {
  document.querySelector("#word-grid").innerHTML = wordGrid(state);
  if (focusAction && focusID) {
    content.querySelector(`[data-action="${focusAction}"][data-id="${CSS.escape(focusID)}"]`)?.focus({ preventScroll: true });
  }
}

function selectLesson(id) {
  stopAudio();
  if (state.route === "speak") finishChatSession();
  state.selected[state.route] = id;
  history.replaceState(null, "", `#${state.route}/${id}`);
  renderPage({ detail: true });
  if (!drawerMode.matches) content.querySelector('.lesson-select[aria-pressed="true"]')?.focus({ preventScroll: true });
  else focusDetail();
}

function focusDetail() {
  const detail = document.querySelector("#lesson-detail");
  if (!detail) return;
  detail.tabIndex = -1;
  detail.focus({ preventScroll: true });
}

function answerQuiz(index, option) {
  const item = selectedLesson();
  const correct = item.question.answer === index;
  state.answers.set(`${state.route}/${item.id}`, index);
  if (correct) {
    setDone(state.route, item.id);
    const currentLesson = content.querySelector('.lesson-select[aria-pressed="true"]');
    if (currentLesson && !currentLesson.querySelector(".icon")) currentLesson.insertAdjacentHTML("beforeend", icon("check"));
  }
  const quiz = option.closest(".quiz");
  quiz.querySelectorAll(".quiz-option").forEach((entry) => {
    delete entry.dataset.state;
    entry.setAttribute("aria-pressed", String(entry === option));
  });
  option.dataset.state = correct ? "correct" : "incorrect";
  const feedback = quiz.querySelector(".feedback");
  feedback.classList.toggle("success", correct);
  feedback.classList.toggle("error", !correct);
  feedback.textContent = quizMessage(item, correct);
}

function beginChat() {
  stopAudio();
  finishChatSession();
  state.chat.started = true;
  renderPage();
  document.querySelector(".chat-log")?.scrollIntoView({ block: "nearest" });
  content.querySelector('[data-action="recognize"]')?.focus({ preventScroll: true });
  play(selectedLesson().turns[0].jp, undefined, { internal: true });
}

function paintChat(focusAction) {
  renderPage();
  if (focusAction) content.querySelector(`[data-action="${focusAction}"]`)?.focus({ preventScroll: true });
}

function evaluateReply(input, fromMic = false) {
  const chat = state.chat;
  if (chat.correct) return;
  const turn = selectedLesson()?.turns[chat.turn];
  if (!turn) return;
  const result = evaluateSpeech(input, turn.accepted);
  chat.draft = result.transcript;
  chat.correct = result.correct;
  chat.error = !result.correct;
  const prefix = fromMic ? "Trình duyệt nghe được câu này. " : "";
  chat.message = result.correct
    ? `${prefix}Câu trả lời phù hợp với tình huống.`
    : `${prefix}Câu trả lời chưa khớp. Bạn có thể sửa câu, thử nói lại hoặc xem câu mẫu.`;
  paintChat(chat.correct ? "next-turn" : undefined);
  if (!chat.correct && !fromMic) document.querySelector("#chat-answer")?.focus();
}

function nextTurn() {
  const chat = state.chat;
  const item = selectedLesson();
  const previous = item.turns[chat.turn];
  if (!previous) return;
  stopAudio();
  chat.recognizer?.cancel();
  chat.recording?.cancel();
  chat.recognizer = null;
  chat.recognizing = false;
  chat.recording = null;
  chat.requesting = false;
  chat.history.push({ jp: chat.correct ? chat.draft : previous.answer, vi: chat.correct ? "" : `Câu mẫu · ${previous.answerVi}`, correct: chat.correct });
  chat.draft = "";
  chat.correct = false;
  chat.message = "";
  chat.error = false;
  chat.hint = false;
  chat.turn += 1;
  const next = item.turns[chat.turn];
  if (!next) setDone("speak", item.id);
  paintChat(next ? "recognize" : "start-chat");
  play(next?.jp ?? item.ending.jp, undefined, { internal: true });
}

function recognize() {
  const chat = state.chat;
  const turn = chat.turn;
  if (chat.recognizing) {
    chat.recognizer?.stop();
    return;
  }
  if (chat.recording || chat.requesting || chat.correct) return;
  stopAudio();
  chat.recognizing = true;
  chat.error = false;
  chat.message = "Đang nghe. Hãy nói câu trả lời của bạn.";
  try {
    chat.recognizer = recognizeJapanese({
      onResult(result) {
        if (chat !== state.chat || turn !== chat.turn) return;
        evaluateReply(result, true);
      },
      onError(error) {
        if (chat !== state.chat || turn !== chat.turn) return;
        chat.message = error.message;
        chat.error = true;
        paintChat();
      },
      onEnd() {
        if (chat !== state.chat || turn !== chat.turn) return;
        chat.recognizing = false;
        chat.recognizer = null;
        if (chat.message === "Đang nghe. Hãy nói câu trả lời của bạn.") {
          chat.message = "Chưa có kết quả nhận diện. Bạn có thể thử nói lại hoặc gõ câu trả lời.";
        }
        paintChat(chat.correct ? "next-turn" : "recognize");
      },
    });
  } catch (error) {
    chat.recognizing = false;
    chat.error = true;
    chat.message = error.message;
  }
  paintChat("recognize");
}

async function record() {
  const chat = state.chat;
  const turn = chat.turn;
  if (chat.requesting || chat.recognizing) return;
  if (chat.recording) {
    const handle = chat.recording;
    chat.recording = null;
    chat.requesting = true;
    paintChat();
    try {
      const blob = await handle.stop();
      if (chat !== state.chat || turn !== chat.turn) return;
      if (chat.url) URL.revokeObjectURL(chat.url);
      chat.url = URL.createObjectURL(blob);
      chat.message = "Đã thu âm. Bấm nút phát để nghe lại.";
      chat.error = false;
    } catch (error) {
      chat.message = error.message;
      chat.error = true;
    } finally {
      if (chat === state.chat && turn === chat.turn) {
        chat.requesting = false;
        paintChat("record");
      }
    }
    return;
  }
  stopAudio();
  chat.requesting = true;
  paintChat();
  try {
    const handle = await startRecording();
    if (chat !== state.chat || chat.turn !== turn) {
      handle.cancel();
      return;
    }
    chat.recording = handle;
    chat.message = "Đang thu âm. Bấm dừng khi bạn nói xong.";
    chat.error = false;
  } catch (error) {
    chat.message = error.message;
    chat.error = true;
  } finally {
    if (chat === state.chat && turn === chat.turn) {
      chat.requesting = false;
      paintChat("record");
    }
  }
}

let redrawCanvas;

function mountCanvas() {
  const canvas = document.querySelector("#draw-canvas");
  const context = canvas.getContext("2d");
  if (!context) return;
  const item = selectedLesson("write");
  const size = canvas.width;
  let currentStroke = null;
  let activePointer = null;

  redrawCanvas = () => {
    context.clearRect(0, 0, size, size);
    if (state.drawGuide) {
      context.fillStyle = "#c6a89755";
      context.font = '430px "Yu Gothic", "Hiragino Sans", "Noto Sans CJK JP", Meiryo, sans-serif';
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(item.char, size / 2, size / 2);
    }
    context.lineWidth = 10;
    context.lineCap = "round";
    context.lineJoin = "round";
    context.strokeStyle = "#3c2f2a";
    context.fillStyle = "#3c2f2a";
    for (const stroke of state.strokes) {
      const [first, ...others] = stroke;
      if (!first) continue;
      context.beginPath();
      if (!others.length) {
        context.arc(first.x, first.y, 5, 0, Math.PI * 2);
        context.fill();
        continue;
      }
      context.moveTo(first.x, first.y);
      others.forEach((point) => context.lineTo(point.x, point.y));
      context.stroke();
    }
  };

  function point(event) {
    const bounds = canvas.getBoundingClientRect();
    return { x: (event.clientX - bounds.left) * size / bounds.width, y: (event.clientY - bounds.top) * size / bounds.height };
  }

  canvas.addEventListener("pointerdown", (event) => {
    if (activePointer !== null || event.button !== 0) return;
    activePointer = event.pointerId;
    currentStroke = [point(event)];
    state.strokes.push(currentStroke);
    canvas.setPointerCapture(event.pointerId);
    redrawCanvas();
    updateDrawFeedback();
  });
  canvas.addEventListener("pointermove", (event) => {
    if (event.pointerId !== activePointer || !currentStroke) return;
    currentStroke.push(point(event));
    redrawCanvas();
  });
  function endStroke(event) {
    if (event.pointerId !== activePointer) return;
    currentStroke = null;
    activePointer = null;
  }
  canvas.addEventListener("pointerup", endStroke);
  canvas.addEventListener("pointercancel", endStroke);
  canvas.addEventListener("lostpointercapture", endStroke);
  redrawCanvas();
  if (state.strokes.length) updateDrawFeedback();
}

function updateDrawFeedback() {
  const item = selectedLesson("write");
  const message = document.querySelector("#draw-feedback");
  message.textContent = `Bạn đã vẽ ${state.strokes.length} nét. Chữ ${item.char} có ${item.strokes} nét.`;
}

app.addEventListener("click", (event) => {
  const control = event.target.closest("[data-action]");
  if (!control || control.disabled) return;
  const { action, id, route } = control.dataset;
  if (control.matches("a")) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
  }
  switch (action) {
    case "route": routeTo(route, id); break;
    case "menu": {
      const open = !app.classList.contains("nav-open");
      setMenu(open);
      if (!open) app.querySelector(".menu-toggle").focus();
      break;
    }
    case "speak": play(control.dataset.text, control); break;
    case "kana": {
      state.kana = id;
      stopAudio();
      renderPage();
      content.querySelector('.segment[aria-pressed="true"]')?.focus();
      break;
    }
    case "complete-kana":
      setDone("kana", id);
      control.querySelector("span").textContent = "Đã ôn bảng này";
      announce("Đã lưu vào tiến độ học.");
      break;
    case "star": {
      const starred = new Set(state.saved.starred);
      if (starred.has(id)) starred.delete(id);
      else starred.add(id);
      state.saved.starred = [...starred];
      storeProgress();
      refreshWords("star", id);
      if (state.starredOnly && !starred.has(id)) content.querySelector('[data-action="starred-only"]').focus();
      break;
    }
    case "starred-only":
      state.starredOnly = !state.starredOnly;
      control.setAttribute("aria-pressed", String(state.starredOnly));
      refreshWords();
      break;
    case "word-done":
      setDone("vocab", id, !isDone(state, "vocab", id));
      refreshWords("word-done", id);
      break;
    case "select-chapter":
      rememberChapter(id);
      history.replaceState(null, "", `#plan/${id}`);
      renderPage({ detail: true });
      if (drawerMode.matches) focusDetail();
      else content.querySelector('.lesson-select[aria-pressed="true"]')?.focus({ preventScroll: true });
      break;
    case "select-lesson": selectLesson(id); break;
    case "answer": answerQuiz(Number(control.dataset.index), control); break;
    case "start-chat": beginChat(); break;
    case "chat-hint":
      state.chat.hint = !state.chat.hint;
      paintChat("chat-hint");
      break;
    case "next-turn": nextTurn(); break;
    case "recognize": recognize(); break;
    case "record": void record(); break;
    case "draw-guide":
      state.drawGuide = !state.drawGuide;
      control.setAttribute("aria-pressed", String(state.drawGuide));
      redrawCanvas?.();
      break;
    case "draw-undo":
      state.strokes.pop();
      redrawCanvas?.();
      updateDrawFeedback();
      break;
    case "draw-clear":
      state.strokes = [];
      redrawCanvas?.();
      updateDrawFeedback();
      break;
    case "draw-complete": {
      const message = document.querySelector("#draw-feedback");
      if (!state.strokes.length) {
        message.textContent = "Hãy viết vào ô trước khi ghi đã luyện.";
        break;
      }
      setDone("write", selectedLesson("write").id);
      control.querySelector("span").textContent = "Đã luyện chữ này";
      message.textContent = "Đã lưu lượt tự luyện vào tiến độ.";
      break;
    }
  }
});

app.addEventListener("input", (event) => {
  if (event.target.id === "word-search") {
    state.wordSearch = event.target.value;
    refreshWords();
  }
  if (event.target.id === "chat-answer") state.chat.draft = event.target.value;
});

app.addEventListener("change", (event) => {
  const { id, value } = event.target;
  if (id === "speed") {
    state.saved.speed = Number(value);
    if (currentAudio) currentAudio.playbackRate = state.saved.speed;
    storeProgress();
  }
  if (id === "word-topic") {
    state.wordTopic = value;
    refreshWords();
  }
  if (id === "vocab-chapter") {
    routeTo("vocab", value);
    document.querySelector("#vocab-chapter")?.focus({ preventScroll: true });
  }
  if (id === "write-character") {
    stopAudio();
    state.selected.write = value;
    state.strokes = [];
    if (!state.chapterWriting) history.replaceState(null, "", `#write/${value}`);
    renderPage();
    document.querySelector("#write-character")?.focus({ preventScroll: true });
  }
});

app.addEventListener("submit", (event) => {
  if (event.target.id !== "chat-form") return;
  event.preventDefault();
  if (state.chat.correct || state.chat.recognizing) return;
  const input = state.chat.draft.trim();
  if (input) evaluateReply(input);
  else {
    state.chat.message = "Hãy nhập câu trả lời bằng tiếng Nhật.";
    state.chat.error = true;
    paintChat();
    document.querySelector("#chat-answer")?.focus();
  }
});

document.querySelector(".skip-link").addEventListener("click", (event) => {
  event.preventDefault();
  content.focus();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && app.classList.contains("nav-open")) {
    setMenu(false);
    app.querySelector(".menu-toggle").focus();
  }
});
drawerMode.addEventListener("change", () => setMenu(false));
window.addEventListener("hashchange", () => {
  const { route, id } = routeFromHash();
  routeTo(route, id, { fromHistory: true });
});
window.addEventListener("pagehide", () => {
  finishChatSession();
  stopAudio();
});
window.addEventListener("pageshow", (event) => {
  if (event.persisted) renderPage();
});

setMenu(false);
renderPage();
