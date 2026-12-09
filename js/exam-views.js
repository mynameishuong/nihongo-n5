import { exams, examSections, listeningExamples, scoreExam, scoreLimits } from "./exam-data.js";
import { formatRemaining } from "./exam-session.js";
import { icon } from "./icons.js";

function escape(value) {
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(value).replace(/[&<>"']/g, (character) => entities[character]);
}

function button(label, action, glyph, style = "secondary", attrs = "") {
  return `<button type="button" class="button ${style}" data-exam="${action}" ${attrs}>
    ${glyph ? icon(glyph) : ""}<span>${label}</span></button>`;
}

function rubric() {
  return `<details class="translation exam-rubric">
    <summary>Cách tính điểm và nguồn JLPT</summary>
    <p>Đạt mô phỏng cần đủ ba mốc: tổng điểm ${scoreLimits.total}/180, kiến thức ngôn ngữ và đọc hiểu ${scoreLimits.knowledge}/120, nghe hiểu ${scoreLimits.listening}/60.</p>
    <p>Web nhân tỷ lệ đúng của 43 câu kiến thức và đọc với 120, và tỷ lệ đúng của 24 câu nghe với 60. Hai điểm được làm tròn riêng rồi cộng lại. JLPT thật dùng điểm chuẩn hóa IRT. Kết quả trên web là điểm ước tính để luyện tập.</p>
    <p><a href="https://www.jlpt.jp/sp/e/topics/202009091599642827.html" target="_blank" rel="noopener">Số câu tham khảo và thời lượng</a> · <a href="https://www.jlpt.jp/sp/e/guideline/results.html" target="_blank" rel="noopener">Ngưỡng điểm</a> · <a href="https://www.jlpt.jp/sp/e/faq/index.html" target="_blank" rel="noopener">Điểm chuẩn hóa</a></p>
  </details>`;
}

function overview(history) {
  return `<section class="exam-intro">
    <h1>Thi thử JLPT N5</h1>
    <p>10 đề soạn mới theo cấu trúc N5. Mỗi phần có đồng hồ riêng, với tổng thời lượng tối đa 90 phút.</p>
    <div class="exam-section-facts">${examSections.map((part, index) => `
      <div><strong>${part.title}</strong><span>${exams[0].sections[index].length} câu · ${part.minutes} phút</span></div>`).join("")}
    </div>
    <div class="exam-actions">${button("Thử loa", "sound", "audio")}</div>
  </section>
  <section aria-labelledby="decks-heading">
    <div class="exam-title"><h2 id="decks-heading">Chọn đề</h2><span>67 câu mỗi đề</span></div>
    <div class="exam-deck-grid">${exams.map((exam) => {
      const previous = history[exam.number];
      const mark = previous ? scoreExam(exam, previous.answers) : null;
      return `<article class="panel exam-deck">
        <h3>Đề ${String(exam.number).padStart(2, "0")}</h3>
        ${mark ? `<p class="exam-mark ${mark.passed ? "good" : "incorrect"}">${mark.total}/180 · ${mark.passed ? "Đạt" : "Chưa đạt"}</p>` : ""}
        <div class="exam-actions">
          ${button(previous ? "Làm lại" : "Vào đề", "choose", "play", "primary", `data-deck="${exam.number}"`)}
          ${previous ? button("Kết quả", "previous-result", null, "quiet", `data-deck="${exam.number}"`) : ""}
        </div>
      </article>`;
    }).join("")}</div>
  </section>${rubric()}`;
}

function ready(active, exam) {
  const part = examSections[active.section];
  const listening = active.section === 2;
  const guidance = listening
    ? "Băng nghe dài 30 phút, có ví dụ trước mỗi dạng. Mỗi đoạn phát một lượt, câu hỏi tự chuyển khi hết thời gian trả lời."
    : "Bạn có thể đổi đáp án và quay lại các câu trong cùng phần. Khi nộp hoặc hết giờ, đáp án của phần này được khóa.";
  return `<div class="exam-title"><h1>Đề ${String(active.number).padStart(2, "0")}</h1>
    ${button(active.section ? "Bỏ lượt thi" : "Danh sách đề", active.section ? "abandon" : "list", null, "quiet")}
  </div><ol class="exam-steps" aria-label="Tiến trình bài thi">${examSections.map((item, index) => `
    <li class="exam-step" ${index === active.section ? 'aria-current="step"' : ""}>
      <span class="exam-step-index">${index < active.section ? icon("check") : index + 1}</span>
      <span><strong>${item.title}</strong><small>${item.minutes} phút</small></span>
    </li>`).join("")}</ol>
  <section class="panel exam-ready">
    <div class="exam-ready-icon">${icon(listening ? "headphones" : "book")}</div>
    <h2>${part.title}</h2><p class="jp" lang="ja">${part.japanese}</p>
    <p><strong>${exam.sections[active.section].length} câu · ${part.minutes} phút</strong></p>
    <p>${guidance}</p><div class="exam-actions">
      ${button("Bắt đầu phần " + (active.section + 1), "start", "play", "primary")}
      ${listening ? button("Thử loa", "sound", "audio") : ""}
    </div>
  </section>`;
}

const highlight = (prompt) => escape(prompt).replace(/\[([^\]]+)\]/g, "<u>$1</u>");

function figure(question) {
  if (question.image === undefined) return "";
  return `<figure class="exam-scene"><img src="assets/word-${question.image}.jpg" width="336" height="336" alt="" decoding="async"><figcaption lang="ja">${escape(question.scene)}</figcaption></figure>`;
}

function passage(question) {
  if (!question.passage) return "";
  return `<section class="exam-passage" lang="ja">
    <h3>${escape(question.title)}</h3><p>${escape(question.passage)}</p>
    ${question.table ? `<div class="exam-table-scroll"><table class="exam-data-table">
      <thead><tr>${question.headers.map((label) => `<th scope="col">${escape(label)}</th>`).join("")}</tr></thead>
      <tbody>${question.table.map((row) => `<tr>${row.map((cell, index) => index === 0 ? `<th scope="row">${escape(cell)}</th>` : `<td>${escape(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
    </table></div>` : ""}
  </section>`;
}

export function questionView(question, active) {
  const listening = active.section === 2;
  const [type, directions] = examSections[active.section].groups[question.group];
  const prompt = listening ? "答えを 一つ えらんでください。" : highlight(question.prompt);
  return `<article class="panel exam-question" data-question="${question.id}">
    <div class="exam-type" lang="ja"><strong>もんだい ${question.group + 1} · ${escape(type)}</strong><p>${escape(directions)}</p></div>
    ${passage(question)}${figure(question)}
    <fieldset class="exam-fieldset">
      <legend lang="ja"><strong class="exam-number">${question.number}</strong><span>${prompt}</span></legend>
      <div class="exam-options ${question.images ? "picture-options" : ""} ${listening && question.spoken ? "number-options" : ""}">
        ${question.options.map((option, index) => `
          <label class="exam-option">
            <input type="radio" name="answer-${question.id}" value="${index}" data-answer="${question.id}" ${active.answers[question.id] === index ? "checked" : ""}>
            <span class="exam-option-number">${index + 1}</span>
            ${question.images ? `<img src="assets/word-${question.images[index]}.jpg" width="336" height="336" alt="${escape(option)}">`
              : listening && question.spoken ? `<span class="visually-hidden">Lựa chọn ${index + 1}</span>` : `<span lang="ja">${escape(option)}</span>`}
          </label>`).join("")}
      </div>
    </fieldset>
  </article>`;
}

export function exampleView(group) {
  const example = listeningExamples[group];
  const [label, instructions] = examSections[2].groups[group];
  return `<article class="panel exam-question">
    <div class="exam-type" lang="ja"><strong>もんだい ${group + 1} · ${escape(label)}</strong><p>${escape(instructions)}</p></div>
    <p><strong>Ví dụ nghe</strong> · Không tính điểm</p>
    ${example.image === undefined ? `<p class="jp" lang="ja">${escape(example.caption)}</p>` : figure({ ...example, scene: example.caption })}
    ${example.options ? `<ol lang="ja" class="exam-review-options">${example.options.map((option) => `<li>${escape(option)}</li>`).join("")}</ol>` : ""}
  </article>`;
}

export function pickerView(list, active) {
  const answered = list.filter(({ id }) => Object.hasOwn(active.answers, id)).length;
  return `<aside class="panel exam-picker">
    <h2>Phiếu trả lời</h2>
    <p class="exam-answered" role="status">Đã chọn <strong>${answered}/${list.length}</strong></p>
    <div class="exam-question-grid">${list.map(({ number, id }) => `
      <button type="button" data-exam="jump" data-at="${number - 1}" aria-label="Câu ${number}${Object.hasOwn(active.answers, id) ? ", đã chọn" : ""}"
        ${active.cursor === number - 1 ? 'aria-current="true"' : ""} data-filled="${Object.hasOwn(active.answers, id)}">${number}</button>`).join("")}</div>
    ${button("Nộp phần này", "submit", "check", "primary")}
  </aside>`;
}

function running(active, exam) {
  const part = examSections[active.section];
  const title = `<div class="exam-session-bar">
    <div><p>Đề ${String(active.number).padStart(2, "0")} · Phần ${active.section + 1}/3</p><h1>${part.title}</h1></div>
    <time class="exam-clock" aria-label="Thời gian còn lại" role="timer">${formatRemaining(active.deadline - Date.now())}</time>
  </div>`;
  if (active.section === 2) return `${title}
    <div class="exam-listen-bar panel">
      <div>${icon("headphones")}<div><strong id="listen-progress">Nghe hiểu</strong><p id="listen-status">Đang chuẩn bị âm thanh.</p></div></div>
      ${button("Bật âm thanh", "enable-audio", "audio", "primary", 'id="listen-enable" hidden')}
    </div>
    <div id="listen-question"></div>
    <div class="exam-actions exam-session-tail">${button("Bỏ lượt thi", "abandon", null, "quiet")}</div>`;
  const list = exam.sections[active.section];
  const question = list[active.cursor] ?? list[0];
  return `${title}<div class="exam-workspace"><div>
    ${questionView(question, active)}
    <div class="exam-actions exam-session-tail">
      ${button("Câu trước", "jump", null, "secondary", `data-at="${question.number - 2}" ${question.number === 1 ? "disabled" : ""}`)}
      ${button("Câu sau", "jump", null, "secondary", `data-at="${question.number}" ${question.number === list.length ? "disabled" : ""}`)}
      ${button("Bỏ lượt thi", "abandon", null, "quiet")}
    </div>
  </div><div id="exam-picker">${pickerView(list, active)}</div></div>`;
}

function review(question, selected) {
  const correct = selected === question.answer;
  const order = question.arrangement ? question.prompt.replace("＿ ＿ ★ ＿", question.arrangement.join(" ")) : "";
  return `<article class="exam-review-item">
    <div class="exam-type"><strong>Câu ${question.number}</strong><span class="exam-mark ${correct ? "good" : "incorrect"}">${correct ? "Đúng" : selected === undefined ? "Bỏ trống" : "Sai"}</span></div>
    ${passage(question)}${figure(question)}
    <p class="jp" lang="ja">${highlight(question.prompt)}</p>
    <ol class="exam-review-options">${question.options.map((text, index) => `<li>
      ${question.images ? `<img class="exam-review-thumb" src="assets/word-${question.images[index]}.jpg" width="42" height="42" loading="lazy" alt="">` : ""}
      <span lang="ja">${escape(text)}</span>${index === question.answer ? "<strong>Đáp án</strong>" : ""}${index === selected ? "<small>Bạn chọn</small>" : ""}
    </li>`).join("")}</ol>
    ${order ? `<p class="jp" lang="ja">${escape(order)}</p>` : ""}<p>${escape(question.explanation)}</p>
    ${question.recording ? `<div class="exam-actions">${button("Nghe lại", "review-audio", "audio", "secondary", `data-key="${question.id}"`)}</div>
      <details class="translation"><summary>Bản chép phần nghe</summary><p class="exam-transcript jp" lang="ja">${escape(question.recording.map((line) => line[1]).join("\n"))}</p></details>` : ""}
  </article>`;
}

function metric(title, score, max, cut, met) {
  return `<article class="panel exam-metric"><h3>${title}</h3><strong>${score}<small>/${max}</small></strong>
    <p class="exam-mark ${met ? "good" : "incorrect"}">${met ? "Qua ngưỡng" : "Dưới ngưỡng"} · ${cut} điểm</p></article>`;
}

function result(active, exam, wrongOnly) {
  const score = scoreExam(exam, active.answers);
  return `<div class="exam-title"><div><p>Đề ${String(active.number).padStart(2, "0")}</p><h1>${score.passed ? "Đạt mô phỏng" : "Chưa đạt mô phỏng"}</h1></div></div>
    <div class="exam-score-grid">
      ${metric("Tổng điểm", score.total, 180, scoreLimits.total, score.totalMet)}
      ${metric("Kiến thức và đọc hiểu", score.knowledge, 120, scoreLimits.knowledge, score.knowledgeMet)}
      ${metric("Nghe hiểu", score.listening, 60, scoreLimits.listening, score.listeningMet)}
    </div>
    <section class="panel exam-summary"><h2>Số câu đúng</h2><ul class="progress-list">
      ${examSections.map((section, index) => `<li>${section.title}<strong>${score.correct[index]}/${exam.sections[index].length}</strong></li>`).join("")}
    </ul><div class="exam-actions">${button("Chọn đề khác", "list", "list", "primary")}${button("Làm lại đề này", "choose", "rotate", "secondary", `data-deck="${active.number}"`)}</div></section>
    ${rubric()}
    <section class="exam-review" aria-label="Chữa bài">
      <div class="exam-title"><h2>Chữa bài</h2>${button("Chỉ câu sai và bỏ trống", "filter", null, "secondary", `aria-pressed="${wrongOnly}"`)}</div>
      ${exam.sections.map((section, index) => {
        const reviewed = wrongOnly ? section.filter((question) => active.answers[question.id] !== question.answer) : section;
        return `<details class="panel exam-review-section">
          <summary>${examSections[index].title} · ${reviewed.length} câu</summary>
          ${reviewed.length ? reviewed.map((question) => review(question, active.answers[question.id])).join("") : "<p>Bạn đã trả lời đúng tất cả câu ở phần này.</p>"}
        </details>`;
      }).join("")}
    </section>`;
}

export function examView(active, history, wrongOnly) {
  if (!active) return overview(history);
  const exam = exams[active.number - 1];
  if (active.phase === "ready") return ready(active, exam);
  if (active.phase === "running") return running(active, exam);
  return result(active, exam, wrongOnly);
}
