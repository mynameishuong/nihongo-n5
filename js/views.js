
import * as course from "./curriculum.js";
import { dialogues } from "./dialogues.js";
import { chapterPractice, chapterDialogues } from "./chapter-practice.js";
import { icon } from "./icons.js";

const { kanaGroups, kanaNotes, courseReferences, vocabulary, illustratedVocabulary, vocabularyByChapter, grammar, readings, listening, writing } = course;
export const outline = course.courseOutline;
const chapters = outline.filter(({ chapter }) => chapter);
const chapterVocabularyCount = Object.values(vocabularyByChapter).reduce((count, words) => count + words.length, 0);
export const banks = {
  grammar,
  listen: [...listening, ...Object.values(chapterPractice).map((item) => item.listen).filter(Boolean)],
  read: [...readings, ...Object.values(chapterPractice).map((item) => item.read).filter(Boolean)],
  speak: dialogues,
  write: writing,
};

export const modules = [
  { id: "kana", title: "Bảng chữ cái", description: "Nhận mặt chữ và nghe cách đọc từng âm.", icon: "kana", tone: "coral", count: "2 bảng Kana", units: kanaGroups },
  { id: "vocab", title: "Từ vựng", description: "Tra từ theo chương hoặc ôn tập với thẻ minh họa.", icon: "cards", tone: "mint", count: `${chapterVocabularyCount.toLocaleString("vi-VN")} mục theo chương`, units: vocabulary },
  { id: "grammar", title: "Ngữ pháp", description: "Hiểu mẫu câu qua giải thích và bài tập ngắn.", icon: "grammar", tone: "lavender", count: `${grammar.length} mẫu câu`, units: grammar },
  { id: "listen", title: "Luyện nghe", description: "Nghe tiếng Nhật ở tốc độ phù hợp với bạn.", icon: "headphones", tone: "gold", count: `${banks.listen.length} bài nghe`, units: banks.listen },
  { id: "speak", title: "Luyện nói", description: "Nhập vai, thu giọng và đối đáp bằng tiếng Nhật.", icon: "mic", tone: "rose", count: `${dialogues.length} hội thoại`, units: dialogues },
  { id: "read", title: "Luyện đọc", description: "Đọc tình huống ngắn và trả lời câu hỏi.", icon: "book", tone: "blue", count: `${banks.read.length} bài đọc`, units: banks.read },
  { id: "write", title: "Luyện viết", description: "Tập viết Kanji theo mẫu ngay trên màn hình.", icon: "pen", tone: "sand", count: `${writing.length} chữ Kanji`, units: writing },
];

const home = { id: "home", title: "Tổng quan", icon: "home" };
const plan = { id: "plan", title: "Lộ trình theo chương", icon: "list", tone: "coral" };
export const pages = Object.fromEntries([home, plan, ...modules].map((page) => [page.id, page]));
export const speedOptions = [[0.65, "0,65×"], [0.8, "0,8×"], [1, "1×"], [1.2, "1,2×"], [1.4, "1,4×"]];
const total = modules.reduce((sum, module) => sum + module.units.length, 0);

export function e(text = "") {
  return String(text).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

export const isDone = (state, route, id) => state.saved.done[route]?.includes(id) ?? false;
const action = (label, type, glyph, style = "secondary", attrs = "") =>
  `<button type="button" class="button ${style}" data-action="${type}" ${attrs}>${glyph ? icon(glyph) : ""}<span>${label}</span></button>`;
const routeButton = (label, route, glyph, style, id) =>
  action(label, "route", glyph, style, `data-route="${route}" ${id === undefined ? "" : `data-id="${e(id)}"`}`);
const speakButton = (text, label = "Nghe phát âm", compact = false) =>
  `<button type="button" class="${compact ? "icon-button" : "button secondary"}" data-action="speak" data-text="${e(text)}" aria-label="${e(label)}" title="${e(label)}">${icon("audio")}${compact ? "" : `<span>${e(label)}</span>`}</button>`;

function nav(item) {
  return `<li><a href="#${item.id}" class="nav-button" data-action="route" data-route="${item.id}">${icon(item.icon)}<span>${item.title}</span></a></li>`;
}

export function renderShell(state) {
  return `
    <aside class="sidebar" id="main-navigation">
      <a class="brand" href="#home" data-action="route" data-route="home">
        <span class="brand-mark"><img src="assets/favicon.svg" width="42" height="42" alt=""></span>
        <span class="brand-copy"><strong>Nihongo<span class="brand-level"> N5</span></strong><small>Học tiếng Nhật</small></span>
      </a>
      <div class="sidebar-content">
        <nav aria-label="Điều hướng học tập">
          <div class="nav-label">Khóa học</div>
          <ul class="nav-list">${[home, plan].map(nav).join("")}<li><a href="exam.html" class="nav-button">${icon("list")}<span>Thi thử JLPT N5</span></a></li></ul>
          <div class="nav-label nav-label-spaced">Nội dung tự luyện</div>
          <ul class="nav-list">${modules.map(nav).join("")}</ul>
        </nav>
      </div>
      <div class="sidebar-bottom">
        <div class="sidebar-note">${icon("light")}<div><strong>Học từ bài đang theo</strong><span>Chọn chương của bạn trong lộ trình Dũng Mori N5.</span></div></div>
      </div>
    </aside>
    <button class="nav-scrim" type="button" data-action="menu" aria-label="Đóng menu" tabindex="-1"></button>
    <div class="main-shell">
      <header class="topbar">
        <div class="topbar-left">
          <button type="button" class="menu-toggle" data-action="menu" aria-controls="main-navigation" aria-expanded="false" aria-label="Mở menu">${icon("menu")}</button>
          <div class="breadcrumb"><span>Khóa học N5</span><span class="crumb-divider" aria-hidden="true">${icon("chevron")}</span><strong id="current-page"></strong></div>
        </div>
        <div class="topbar-actions">
          <label class="speed-control" title="Tốc độ phát giọng tiếng Nhật">
            ${icon("audio")}<span class="speed-label">Tốc độ nghe</span>
            <select id="speed" aria-label="Tốc độ nghe">${speedOptions.map(([value, label]) => `<option value="${value}" ${value === state.saved.speed ? "selected" : ""}>${label}</option>`).join("")}</select>
            <span class="select-chevron">${icon("down")}</span>
          </label>
          <span class="profile-badge" title="JLPT N5" aria-label="Cấp độ N5">N5</span>
        </div>
      </header>
      <main class="main-content" id="content" tabindex="-1"></main>
    </div>`;
}

function heading(page, description) {
  return `<div class="view-heading"><div class="view-icon" data-tone="${page.tone}">${icon(page.icon)}</div><div><h1>${page.title}</h1><p>${description}</p></div></div>`;
}

function section(title, description = "", extra = "") {
  return `<div class="section-heading"><div><h2>${title}</h2>${description ? `<p>${description}</p>` : ""}</div>${extra}</div>`;
}

function dailyWord() {
  const today = new Date();
  const day = Math.floor(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000);
  return illustratedVocabulary[day % illustratedVocabulary.length];
}

function wordImage(word, className = "word-image") {
  return word.image
    ? `<img class="${className}" src="${e(word.image)}" width="336" height="336" loading="lazy" alt="${e(word.vi)}">`
    : "";
}

function homeView(state) {
  const word = dailyWord();
  const completed = modules.reduce((sum, module) => sum + module.units.filter((unit) => isDone(state, module.id, unit.id)).length, 0);
  const progress = Math.round(100 * completed / total);
  const savedChapter = outline.find((chapter) => String(chapter.id) === state.saved.chapter);
  return `
    <div class="welcome"><div class="welcome-kicker">${icon("sun")}<span>Chào bạn, <span lang="ja">こんにちは</span>!</span></div><h1>Học tiếng Nhật N5</h1><p>Ôn theo 14 chương bạn đang học và luyện tiếng Nhật mỗi ngày.</p></div>
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-copy">
        <div class="hero-tag">${icon("spark")} Lộ trình Dũng Mori N5</div>
        <h2 id="hero-title">Học từng chương.<br>Luyện từng kỹ năng.</h2>
        <p>Từ bảng chữ cái đến những câu hội thoại đầu tiên. Mở đúng chương bạn đang học để ôn bài và làm câu hỏi luyện thi.</p>
        <div class="hero-actions">
          ${routeButton(savedChapter ? "Tiếp tục học" : "Mở lộ trình", "plan", "play", "primary", savedChapter?.id)}
          ${routeButton("Luyện hội thoại", "speak", "mic", "hero-secondary")}
          <a href="exam.html" class="button hero-secondary">${icon("list")}<span>Thi thử N5</span></a>
        </div>
      </div>
      <div class="hero-image"><img src="assets/hero.jpg" alt="Người học đeo tai nghe và ghi chép bên cửa sổ nhìn ra núi Phú Sĩ" width="1152" height="768" fetchpriority="high"></div>
    </section>
    <section class="module-section" aria-label="Nội dung tự luyện">
      ${section("Bạn muốn luyện gì?", "Chọn nội dung để ôn lại hoặc học trước.")}
      <div class="module-grid">
        ${modules.map((module) => `<button type="button" class="module-card" data-tone="${module.tone}" data-action="route" data-route="${module.id}"><span class="module-icon">${icon(module.icon)}</span><span class="module-title">${module.title}</span><span class="module-description">${module.description}</span><span class="module-meta"><span class="module-count">${module.count}</span></span></button>`).join("")}
      </div>
    </section>
    <div class="dashboard-bottom">
      <section class="panel"><h2>Từ vựng hôm nay</h2><div class="daily-word">${wordImage(word, "daily-image")}<div><p class="jp" lang="ja">${e(word.jp)}</p><p>${e(word.vi)}</p></div>${speakButton(word.jp, "Nghe từ hôm nay", true)}</div></section>
      <section class="panel"><h2>Tiến độ học</h2><div class="progress-track" role="progressbar" aria-label="Tổng tiến độ tự luyện" aria-valuenow="${progress}"><div class="progress-fill" style="width:${progress}%"></div></div><ul class="progress-list"><li>Đã hoàn thành <strong>${completed}/${total} mục</strong></li><li>Đang học <strong>${savedChapter ? e(savedChapter.title) : "Chưa chọn chương"}</strong></li></ul></section>
    </div>`;
}

function kanaView(state) {
  const group = kanaGroups.find((item) => item.id === state.kana) ?? kanaGroups[0];
  const labels = [...new Set(group.rows.map((row) => row.section))];
  return `
    ${heading(pages.kana, "Chọn một chữ để nghe phát âm và xem cách đọc bằng romaji.")}
    <div class="toolbar">
      <div class="segmented" aria-label="Loại bảng chữ">
        ${kanaGroups.map((item) => `<button type="button" class="segment" aria-pressed="${item === group}" data-action="kana" data-id="${item.id}">${item.title}</button>`).join("")}
      </div>
      ${action(isDone(state, "kana", group.id) ? "Đã ôn bảng này" : "Đánh dấu đã ôn", "complete-kana", "check", "secondary", `data-id="${group.id}"`)}
    </div>
    <div class="section-stack">${labels.map((title) => `
      <section class="panel">
        ${section(title)}
        <div class="kana-table">
          ${group.rows.filter((row) => row.section === title).map((row) => `<div class="kana-row"><span>${e(row.label)}</span>${row.chars.map((item) => `<button type="button" class="kana-tile" data-action="speak" data-text="${e(item.char)}" aria-label="Nghe ${e(item.romaji)}"><strong lang="ja">${item.char}</strong><small>${item.romaji}</small></button>`).join("")}</div>`).join("")}
        </div>
      </section>`).join("")}
      <section class="panel"><h2>Các cách đọc đặc biệt</h2><div class="lesson-grid kana-notes">${kanaNotes.map((note) => `<article><h3>${e(note.title)}</h3><p>${e(note.detail)}</p>${example(note.jp, `${note.reading} · ${note.vi}`)}</article>`).join("")}</div></section>
    </div>`;
}

function compareKey(value) {
  return value.normalize("NFKC").normalize("NFD")
    .replace(/(\p{Script=Latin})\p{M}+/gu, "$1").normalize("NFC").replace(/đ/gi, "d").toLowerCase();
}

function wordMatches(word, finder, state) {
  return (!state.starredOnly || state.saved.starred.includes(word.id)) &&
    (!finder || compareKey(`${word.jp} ${word.reading} ${word.vi}`).includes(finder));
}

function wordToggle(word, label, type, glyph, pressed) {
  return `<button type="button" class="icon-button ${type === "star" ? "bookmark" : ""}" data-action="${type}"
    data-id="${e(word.id)}" aria-label="${label} ${e(word.jp)}" title="${label}" aria-pressed="${pressed}">${icon(glyph)}</button>`;
}

function chapterWordTable(words, finder, state) {
  const showing = words.filter((word) => wordMatches(word, finder, state));
  const status = `<p class="chapter-word-count" role="status">${showing.length === words.length ? `${words.length} mục` : `${showing.length}/${words.length} mục`}</p>`;
  if (!showing.length) return `${status}<div class="empty-state">Không có từ nào khớp bộ lọc trong chương này.</div>`;
  const parts = new Map();
  for (const word of showing) {
    if (!parts.has(word.part)) parts.set(word.part, []);
    parts.get(word.part).push(word);
  }
  return `${status}<div class="section-stack">${Array.from(parts, ([part, entries]) => `
    <section class="panel chapter-word-section">
      <h3>Phần ${e(part)}</h3>
      <table class="chapter-word-table" aria-label="Từ vựng phần ${e(part)}">
        <colgroup><col class="chapter-word-jp"><col><col class="chapter-word-actions"></colgroup>
        <thead><tr><th scope="col">Từ và cách đọc</th><th scope="col">Nghĩa</th><th scope="col"><span class="visually-hidden">Thao tác</span></th></tr></thead>
        <tbody>${entries.map((word) => `<tr data-source-page="${word.sourcePage}">
          <th scope="row"><div class="chapter-word-term">
            ${word.image ? `<img class="chapter-word-thumb" src="${e(word.image)}" width="40" height="40" loading="lazy" alt="">` : ""}
            <div><div class="jp" lang="ja">${e(word.jp)}</div><div class="ruby-text" lang="ja">${e(word.reading)}</div></div>
          </div></th>
          <td>${e(word.vi)}<small class="chapter-word-page">tr. ${word.sourcePage}${word.type ? ` · ${e(word.type)}` : ""}</small></td>
          <td><div class="chapter-word-controls">
            ${word.audioText ? speakButton(word.audioText, `Nghe ${word.jp}`, true) : ""}
            ${wordToggle(word, "Lưu từ", "star", "bookmark", state.saved.starred.includes(word.id))}
            ${wordToggle(word, "Đánh dấu đã nhớ", "word-done", "check", isDone(state, "vocab", word.id))}
          </div></td>
        </tr>`).join("")}</tbody>
      </table>
    </section>`).join("")}</div>`;
}

export function wordGrid(state) {
  const finder = compareKey(state.wordSearch.trim());
  if (state.vocabChapter) return chapterWordTable(vocabularyByChapter[state.vocabChapter], finder, state);
  const words = illustratedVocabulary.filter((word) =>
    (state.wordTopic === "" || word.category === state.wordTopic) &&
    wordMatches(word, finder, state));
  if (!words.length) return '<div class="empty-state">Không có từ nào khớp bộ lọc.</div>';
  return `<div class="word-grid">${words.map((word) => {
    const starred = state.saved.starred.includes(word.id);
    const done = isDone(state, "vocab", word.id);
    return `<article class="word-card">${wordImage(word)}<div class="word-content">
      <div class="word-title-row"><div><h2 lang="ja" class="jp">${e(word.jp)}</h2>${word.jp !== word.reading ? `<p class="ruby-text" lang="ja">${e(word.reading)}</p>` : ""}</div>
      <div class="voice-actions">${speakButton(word.jp, `Nghe ${word.vi}`, true)}<button type="button" class="icon-button bookmark" data-action="star" data-id="${word.id}" aria-label="Lưu từ ${e(word.vi)}" aria-pressed="${starred}">${icon("bookmark")}</button></div></div>
      <p class="meaning">${e(word.vi)}</p>
      <div class="example"><div class="example-title"><p class="jp" lang="ja">${e(word.example)}</p>${speakButton(word.example, "Nghe câu ví dụ", true)}</div><p>${e(word.exampleVi)}</p></div>
      ${action(done ? "Đã nhớ" : "Đánh dấu đã nhớ", "word-done", "check", "quiet", `data-id="${word.id}" aria-pressed="${done}"`)}
    </div></article>`;
  }).join("")}</div>`;
}

function vocabView(state) {
  const topics = Array.from(new Set(illustratedVocabulary.map((word) => word.category)));
  const chapter = chapters.find((item) => item.chapter === state.vocabChapter);
  return `${heading(pages.vocab, "Chọn chương Dũng Mori để tra đầy đủ từ, hoặc mở bộ thẻ minh họa để ôn.")}
    <div class="toolbar">
      <label><span class="visually-hidden">Chọn chương từ vựng</span><select id="vocab-chapter">
        <option value="">Thẻ minh họa</option>${chapters.map((item) => `<option value="${e(item.id)}" ${item === chapter ? "selected" : ""}>Chương ${item.chapter} · ${item.wordIds.length} mục</option>`).join("")}
      </select></label>
      <label class="search-control">${icon("search")}<span class="visually-hidden">Tìm từ vựng</span><input id="word-search" type="search" placeholder="Tìm từ tiếng Nhật hoặc nghĩa tiếng Việt" value="${e(state.wordSearch)}"></label>
      ${chapter ? "" : `<label><span class="visually-hidden">Chủ đề</span><select id="word-topic"><option value="">Mọi chủ đề</option>${topics.map((topic) => `<option value="${e(topic)}" ${topic === state.wordTopic ? "selected" : ""}>${e(topic)}</option>`).join("")}</select></label>`}
      ${action("Từ đã lưu", "starred-only", "bookmark", "secondary", `aria-pressed="${state.starredOnly}"`)}
    </div>
    ${chapter ? `<div class="chapter-word-heading"><h2>${e(chapter.title)}</h2><p>Số trang tính từ bìa PDF của chương.</p></div>` : ""}
    <div id="word-grid">${wordGrid(state)}</div>`;
}

export function quizMessage(item, correct) {
  if (!correct) return "Chưa đúng. Hãy xem lại nội dung và thử thêm một lần.";
  return item.question.explanation ? `Đúng rồi. ${item.question.explanation}` : "Đúng rồi! Bài này đã được ghi vào tiến độ.";
}

function quiz(item, state) {
  const selected = state.answers.get(`${state.route}/${item.id}`);
  const { options, answer, prompt } = item.question;
  return `<section class="quiz"><h3>${e(prompt)}</h3>
    <ul class="quiz-options">${options.map((option, index) =>
      `<li><button type="button" class="quiz-option" ${selected === index ? `data-state="${index === answer ? "correct" : "incorrect"}"` : ""} data-action="answer" data-index="${index}" aria-pressed="${selected === index}"><span>${String.fromCharCode(65 + index)}.</span><span>${e(option)}</span></button></li>`).join("")}</ul>
    <p id="quiz-feedback" class="feedback ${selected === undefined ? "" : selected === answer ? "success" : "error"}" role="status">${selected === undefined ? "" : e(quizMessage(item, selected === answer))}</p>
  </section>`;
}

function listView(route, state, detail) {
  const items = banks[route];
  const selected = items.find((item) => item.id === state.selected[route]) ?? items[0];
  return `<div class="reading-panels"><section class="panel lesson-picker"><h2>${route === "speak" ? "Tình huống" : "Chọn bài"}</h2><ul class="lesson-list">
    ${items.map((item) => `<li><button type="button" class="lesson-select" data-action="select-lesson" data-id="${e(item.id)}" aria-pressed="${item.id === selected.id}"><span>${e(item.title)}</span>${isDone(state, route, item.id) ? icon("check") : ""}</button></li>`).join("")}
    </ul></section><section class="panel lesson-detail" id="lesson-detail">${detail(selected, state)}</section></div>`;
}

const example = (jp, vi) => `<div class="example"><div class="example-title"><p class="jp" lang="ja">${e(jp)}</p>${speakButton(jp, "Nghe câu ví dụ", true)}</div><p>${e(vi)}</p></div>`;

function grammarDetail(item, state) {
  return `<h2>${e(item.title)}</h2><div class="pattern jp">${e(item.pattern)}</div><p>${e(item.explanation)}</p>
    <h3>Ví dụ</h3>${item.examples.map((item) => example(item.jp, item.vi)).join("")}${quiz(item, state)}`;
}

function passageDetail(item, state) {
  const isListening = state.route === "listen";
  return `<h2>${e(item.title)}</h2>${isListening ? `<div class="listen-card"><span class="view-icon" data-tone="gold">${icon("headphones")}</span><div><strong>Nghe bài</strong><p>Chỉnh tốc độ nghe ở thanh trên cùng.</p></div>${speakButton(item.jp, "Phát bài nghe")}</div>
    <details class="translation"><summary>Mở bản chép tiếng Nhật</summary><p class="jp" lang="ja">${e(item.jp)}</p></details>`
    : `<p class="jp" lang="ja">${e(item.jp)}</p><div>${speakButton(item.jp, "Nghe đoạn văn")}</div>`}
    ${quiz(item, state)}
    <details class="translation"><summary>Mở bản dịch tiếng Việt</summary><p>${e(item.vi)}</p></details>`;
}

function chatBubble(response, learner, partner) {
  return `<div class="chat-entry ${learner ? "learner" : "partner"}"><div class="chat-avatar">${icon(learner ? "user" : "chat")}</div><div class="chat-bubble"><div class="example-title"><strong>${learner ? "Bạn" : e(partner)}</strong>${learner ? "" : speakButton(response.jp, "Nghe câu này", true)}</div><p class="jp" lang="ja">${e(response.jp)}</p>${response.vi ? `<p class="translation">${e(response.vi)}</p>` : ""}</div></div>`;
}

function recordingControls(state) {
  const chat = state.chat;
  return `<div class="voice-actions">
    ${action(chat.recording ? "Dừng thu" : chat.requesting ? "Đang mở mic" : "Thu âm để nghe lại", "record", chat.recording ? "stop" : "mic", chat.recording ? "danger" : "secondary", chat.requesting || chat.recognizing ? "disabled" : "")}
    ${chat.url ? `<audio controls preload="metadata" src="${e(chat.url)}" aria-label="Nghe bản thu của bạn"></audio>` : ""}
  </div>`;
}

function dialogueDetail(item, state) {
  const chat = state.chat;
  const header = `<h2>${e(item.title)}</h2><p>${e(item.description)}</p><p class="translation"><strong>Vai của bạn</strong> · ${e(item.role)}<br><strong>Bạn trò chuyện với</strong> · ${e(item.partner)}</p>`;
  if (!chat.started) return `${header}<div>${action("Bắt đầu hội thoại", "start-chat", "play", "primary")}</div>
    <details class="translation"><summary>Cách luyện nói</summary><p>Nói để gửi câu trả lời, hoặc gõ tiếng Nhật nếu nhận diện giọng nói chưa khả dụng. Bạn cũng có thể thu âm riêng để tự nghe lại.</p></details>`;
  const turn = item.turns[chat.turn];
  const finished = !turn;
  const history = chat.history.map((entry, index) => chatBubble(item.turns[index], false, item.partner) + chatBubble(entry, true, item.partner)).join("");
  return `${header}
    <div class="chat-log" role="log" aria-label="Đoạn hội thoại">${history}${turn ? chatBubble(turn, false, item.partner) : chatBubble(item.ending, false, item.partner)}</div>
    ${finished ? `<p class="feedback success" role="status">Đã luyện xong. Bạn trả lời khớp ${chat.history.filter((entry) => entry.correct).length}/${item.turns.length} lượt.</p>
      ${chat.url ? `<audio controls preload="metadata" src="${e(chat.url)}" aria-label="Nghe bản thu của bạn"></audio>` : ""}
      <div>${action("Luyện lại tình huống", "start-chat", "rotate", "secondary")}</div>`
      : `
      <div class="chat-prompt"><strong>Lượt ${chat.turn + 1}/${item.turns.length}</strong><p>${e(turn.prompt)}</p></div>
      <div class="voice-actions">
        ${action(chat.recognizing ? "Dừng và nhận diện" : "Nói câu trả lời", "recognize", chat.recognizing ? "stop" : "mic", "primary", chat.requesting || chat.recording || chat.correct ? "disabled" : "")}
        ${action(chat.hint ? "Ẩn câu mẫu" : "Xem câu mẫu", "chat-hint", "light", "quiet")}
      </div>
      ${chat.hint ? example(turn.answer, turn.answerVi) : ""}
      <form id="chat-form" class="chat-form">
        <label for="chat-answer" class="visually-hidden">Câu trả lời bằng tiếng Nhật</label>
        <input id="chat-answer" name="answer" lang="ja" type="text" placeholder="Hoặc gõ câu trả lời bằng tiếng Nhật" value="${e(chat.draft)}" maxlength="200" autocomplete="off" ${chat.correct ? "readonly" : ""}>
        <button class="button secondary" type="submit" ${chat.correct || chat.recognizing ? "disabled" : ""}>Gửi</button>
      </form>
      <p class="feedback ${chat.correct ? "success" : chat.error ? "error" : ""}" role="status">${e(chat.message)}</p>
      <div class="voice-actions">${chat.correct ? action("Tiếp tục hội thoại", "next-turn", "play", "primary") : action("Xem mẫu và qua lượt", "next-turn", null, "quiet", chat.recognizing ? "disabled" : "")}</div>
      ${recordingControls(state)}
      <details class="translation"><summary>Về quyền sử dụng mic</summary><p>Bản thu để nghe lại được giữ trong phiên này. Khi chọn nói câu trả lời, trình duyệt có thể dùng dịch vụ nhận diện của nhà cung cấp.</p></details>`}
  `;
}

function writingView(state) {
  const characters = state.chapterWriting ? writing.filter((entry) => state.chapterWriting.includes(entry.id)) : writing;
  const item = characters.find((entry) => entry.id === state.selected.write) ?? characters[0];
  return `${heading(pages.write, "Dùng chuột hoặc ngón tay để đồ theo mẫu Kanji.")}
    <div class="write-grid">
      <section class="panel lesson-detail">
        <div class="toolbar"><label>Chọn chữ <select id="write-character">${characters.map((entry) => `<option value="${e(entry.id)}" ${entry === item ? "selected" : ""}>${e(entry.char)} · ${e(entry.vi)}</option>`).join("")}</select></label>${state.chapterWriting ? routeButton("Xem mọi chữ", "write", "x", "quiet") : ""}</div>
        <div class="character-sample jp" lang="ja">${item.char}</div>
        <h2>${e(item.vi)}</h2><p>${e(item.reading)} · ${item.strokes} nét</p>
        ${example(item.example, item.exampleVi ?? "")}
      </section>
      <section class="panel lesson-detail">
        <h2>Ô tập viết</h2>
        <div class="write-pad"><canvas width="600" height="600" id="draw-canvas" aria-label="Ô tập viết chữ ${e(item.char)}">Trình duyệt chưa hỗ trợ bảng viết.</canvas></div>
        <div class="draw-tools">
          ${action("Mẫu mờ", "draw-guide", "eye", "secondary", `aria-pressed="${state.drawGuide}"`)}
          ${action("Hoàn tác", "draw-undo", "rotate", "secondary")}
          ${action("Xóa", "draw-clear", "eraser", "quiet")}
          ${action(isDone(state, "write", item.id) ? "Đã luyện chữ này" : "Ghi đã luyện", "draw-complete", "check", "primary")}
        </div>
        <p class="feedback" id="draw-feedback" role="status">Viết bằng chuột hoặc cảm ứng rồi đối chiếu với mẫu.</p>
      </section>
    </div>`;
}

function planView(state) {
  const activeIndex = Math.max(0, outline.findIndex((item) => String(item.id) === state.selected.plan));
  const chapter = outline[activeIndex];
  if (!chapter) return `${heading(plan, "Ôn theo chương bạn đang học.")}<p class="empty-state">Chưa có dữ liệu lộ trình.</p>`;
  const number = chapter.chapter;
  const practice = chapterPractice[number] ?? {};
  const grammarItems = (chapter.grammarIds ?? []).map((id) => grammar.find((item) => item.id === id)).filter(Boolean);
  const wordCount = chapter.wordIds?.length ?? 0;
  const relatedDialogues = (chapterDialogues[number] ?? []).map((id) => dialogues.find((item) => item.id === id)).filter(Boolean);
  const writingItems = (chapter.writingIds ?? []).map((id) => writing.find((item) => item.id === id)).filter(Boolean);
  return `
    ${heading(plan, "Mở chương bạn đang học trong bộ N5 Dũng Mori để xem chủ điểm và bài luyện tương ứng.")}
    <div class="reading-panels">
      <section class="panel lesson-picker">
        <h2>Chọn chương</h2><ul class="lesson-list">
          ${outline.map((item) => `<li><button class="lesson-select" data-action="select-chapter" data-id="${e(item.id)}" type="button" aria-pressed="${item === chapter}">${e(item.title)}</button></li>`).join("")}
        </ul>
      </section>
      <section class="panel lesson-detail" id="lesson-detail">
        <h2>${e(chapter.title)}</h2>
        <ul class="chapter-topics">${chapter.topics.map((topic) => `<li>${e(topic)}</li>`).join("")}</ul>
        ${chapter.scope ? `<p>${e(chapter.scope)}</p>` : ""}
        ${grammarItems.length ? `<h3>Ngữ pháp</h3><div class="chapter-links">${grammarItems.map((item) => routeButton(e(item.title), "grammar", "grammar", "secondary", item.id)).join("")}</div>` : ""}
        ${wordCount ? `<h3>Từ vựng</h3><div>${routeButton(`Mở danh sách ${wordCount} mục`, "vocab", "cards", "secondary", chapter.id)}</div>` : ""}
        ${writingItems.length ? `<h3>Chữ Hán</h3><p lang="ja" class="jp">${writingItems.map((item) => item.char).join(" ・ ")}</p><div>${routeButton("Luyện viết chữ của chương", "write", "pen", "secondary", chapter.id)}</div>` : ""}
        ${practice.read || practice.listen || relatedDialogues.length ? `<h3>Luyện theo chương</h3><div class="chapter-links">
          ${practice.listen ? routeButton(e(practice.listen.title), "listen", "headphones", "secondary", practice.listen.id) : ""}
          ${practice.read ? routeButton(e(practice.read.title), "read", "book", "secondary", practice.read.id) : ""}
          ${relatedDialogues.map((item) => routeButton(e(item.title), "speak", "mic", "secondary", item.id)).join("")}
        </div>` : ""}
        ${chapter.id === "kana-intro" ? `<div>${routeButton("Mở bảng chữ cái", "kana", "kana", "secondary")}</div>` : ""}
        ${chapter.id === "kanji-intro" ? `<div>${routeButton("Tập viết Kanji", "write", "pen", "secondary")}</div>` : ""}
        <details class="translation"><summary>Tài liệu tham chiếu</summary><p>${e(chapter.source)}</p><p>Bộ N5 Dũng Mori trong thư mục D:\\Japanese.</p></details>
      </section>
    </div>
    <section class="panel plan-intro"><h2>Ôn thi JLPT N5</h2><p>Khi ôn thi, ưu tiên từ vựng, ngữ pháp, đọc hiểu và nghe hiểu. Hội thoại và viết tay giúp củng cố bài học. <a href="https://www.jlpt.jp/e/guideline/pdf/n5_e_revised.pdf" target="_blank" rel="noopener">Cấu trúc câu hỏi N5 của JLPT</a></p>
      <details class="translation"><summary>Tên các tài liệu tổng hợp Dũng Mori</summary><ul class="chapter-topics">${courseReferences.slice(2).map((item) => `<li>${e(item.source)}</li>`).join("")}</ul></details></section>`;
}

export function pageView(state) {
  switch (state.route) {
    case "home": return homeView(state);
    case "plan": return planView(state);
    case "kana": return kanaView(state);
    case "vocab": return vocabView(state);
    case "write": return writingView(state);
    case "grammar": return heading(pages.grammar, "Đọc cách dùng, nghe ví dụ rồi làm một câu kiểm tra.") + listView("grammar", state, grammarDetail);
    case "listen": return heading(pages.listen, "Nghe trước, chọn đáp án rồi đối chiếu bản chép và bản dịch.") + listView("listen", state, passageDetail);
    case "read": return heading(pages.read, "Đọc nội dung tiếng Nhật và tìm chi tiết để trả lời câu hỏi.") + listView("read", state, passageDetail);
    case "speak": return heading(pages.speak, "Nhập vai, nghe câu hỏi và tự trả lời bằng tiếng Nhật.") + listView("speak", state, dialogueDetail);
    default: return homeView(state);
  }
}
