import { kanjiQuestions, spellingQuestions, wordContextQuestions, paraphraseQuestions } from "./exam-vocab.js";
import { formQuestions, orderQuestions } from "./exam-grammar.js";
import { clozeStories, shortPassages, mediumPassages, noticeQuestions } from "./exam-reading.js";
import { listeningFor } from "./exam-listening.js";

export const examSections = [
  {
    title: "Chữ và từ vựng",
    japanese: "言語知識（文字・語彙）",
    minutes: 20,
    groups: [
      ["漢字の読み方", "線のある ことばの 読み方を えらんでください。", 7],
      ["表記", "線のある ことばの 書き方を えらんでください。", 5],
      ["文の中のことば", "文に 合う ことばを えらんでください。", 6],
      ["言いかえ", "線のある 文と だいたい 同じ いみの 文を えらんでください。", 3],
    ],
  },
  {
    title: "Ngữ pháp và đọc hiểu",
    japanese: "言語知識（文法）・読解",
    minutes: 40,
    groups: [
      ["文の文法", "文の（　）に 入る いちばん いい ことばを えらんでください。", 9],
      ["文の組み立て", "四つの ことばを ならべます。★に 入る ことばを えらんでください。", 4],
      ["文章の文法", "文章を 読んで、番号の ところに 入る ことばを えらんでください。", 4],
      ["短い文章", "文章を 読んで、質問の 答えを えらんでください。", 2],
      ["少し長い文章", "文章を 読んで、質問の 答えを えらんでください。", 2],
      ["お知らせ", "お知らせを 見て、条件に 合う 答えを えらんでください。", 1],
    ],
  },
  {
    title: "Nghe hiểu",
    japanese: "聴解",
    minutes: 30,
    groups: [
      ["課題理解", "質問と 会話を 聞いて、次に する ことなどを 考えてください。", 7],
      ["ポイント理解", "質問を 聞いて、大切な ところを 聞いてください。", 6],
      ["発話表現", "絵を 見て、場面に 合う 言い方を 一つ えらんでください。", 5],
      ["即時応答", "文を 聞いて、いちばん いい 返事を えらんでください。", 6],
    ],
  },
];

export const scoreLimits = { total: 80, knowledge: 38, listening: 19 };
export const deckIds = Array.from({ length: 10 }, (_, index) => index + 1);
export const soundCheck = [
  ["guide", "これは 音の テストです。よく 聞こえますか。"],
  ["high", "こんにちは。日本語の もんだいを はじめます。"],
];
export const listeningExamples = [
  {
    caption: "女の人は 何を 先に しますか。",
    options: ["パンを 買う", "くだものを 買う", "ケーキを 食べる", "うちへ 帰る"],
    recording: [
      ["guide", "もんだい一の 例です。まず、質問を 聞きます。それから 会話を 聞きます。女の人は 何を 先に しますか。"],
      ["high", "帰る 前に 何を 買えば いいですか。いつもの 店で いいですか。"],
      ["low", "パンを 先に 買って ください。パンの 店は 五時に 閉まりますから。その あとで、となりの 店で くだものも 買って ください。"],
      ["high", "わかりました。パンを 買ってから、となりの 店に 行きます。"],
      ["guide", "女の人は 何を 先に しますか。"],
      ["guide", "この 例の 答えは 一番です。パンの 店が 先に 閉まりますから、パンを 先に 買います。"],
    ],
  },
  {
    caption: "男の人は 何時に 会社へ 着きましたか。",
    options: ["八時半", "九時", "九時半", "十時"],
    recording: [
      ["guide", "もんだい二の 例です。聞く 前に、質問で 何を 聞くか たしかめます。男の人は 何時に 会社へ 着きましたか。"],
      ["high", "けさは 電車が とまりましたね。いつもの 電車は 八時半でしたか。"],
      ["low", "ええ。八時半の 電車は 来ませんでした。九時の バスに のって、九時半に 会社へ 着きました。会議は 十時からでした。"],
      ["guide", "男の人は 何時に 会社へ 着きましたか。"],
      ["guide", "この 例の 答えは 三番です。九時は バスに のった 時間で、会社に 着いたのは 九時半です。"],
    ],
  },
  {
    caption: "食堂の スプーン",
    image: 55,
    recording: [
      ["guide", "もんだい三の 例です。絵を 見て ください。食堂で スプーンが いります。店の 人に なんと 言いますか。"],
      ["low", "一番。スプーンで 食べましたか。"],
      ["low", "二番。スプーンを 一つ ください。"],
      ["low", "三番。スプーンを 洗って もいいですか。"],
      ["guide", "この 例の 答えは 二番です。ものが ほしい ときは、ものの 名前に、くださいを つけて いいます。"],
    ],
  },
  {
    caption: "返事を 一つ えらんでください。",
    recording: [
      ["guide", "もんだい四の 例です。一つの 文に つづいて、三つの 返事を 聞きます。"],
      ["high", "今週は いつ 学校へ 来ますか。"],
      ["low", "一番。電車で 来ます。"],
      ["low", "二番。月曜日に 来ます。"],
      ["low", "三番。兄と 来ます。"],
      ["guide", "この 例の 答えは 二番です。いつ、という 質問ですから、曜日や 日にちを 答えます。"],
    ],
  },
];
const choiceLabels = ["一番", "二番", "三番", "四番"];

const rows = (value) => value.trim().split("\n").map((line) => line.split("|").map((field) => field.trim()));
const stories = (value) => value.trim().split("\n~\n").map((block) => block.split("\n"));

function choice([prompt, correct, ...others]) {
  const explanation = others.pop();
  return { prompt, options: [correct, ...others], explanation };
}

function order([prompt, first, second, third, fourth, explanation]) {
  return {
    prompt,
    options: [third, first, second, fourth],
    arrangement: [first, second, third, fourth],
    explanation,
  };
}

const words = [kanjiQuestions, spellingQuestions, wordContextQuestions, paraphraseQuestions].map((bank) => rows(bank).map(choice));
const grammar = [rows(formQuestions).map(choice), rows(orderQuestions).map(order)];
const cloze = stories(clozeStories).map(([title, passage, ...items]) =>
  items.map((line, index) => ({
    ...choice([String(index + 14) + " に 何を 入れますか。", ...line.split("|")]),
    title,
    passage,
  })),
);
const read = (bank) => stories(bank).map(([title, passage, ...items]) =>
  items.map((line) => ({ ...choice(line.split("|")), title, passage })),
);
const short = read(shortPassages);
const medium = read(mediumPassages);
const notices = noticeQuestions.map(([title, passage, headers, table, item]) => ({
  ...choice(item), title, passage, headers, table,
}));

const listeningGuide = [
  "もんだい 一。質問を 聞いてから、会話を 聞きます。いちばん いい 答えを 一つ 選んで ください。",
  "もんだい 二。質問を 聞いて、必要な ところを 聞きます。答えは 一つです。",
  "もんだい 三。絵を 見てください。三つの 言い方の 中から 一つ 選びます。",
  "もんだい 四。最初の 文を 聞いて、三つの 返事の 中から 一つ 選びます。",
];

function optionOrder(count, key) {
  let seed = 2166136261;
  for (const character of key) seed = Math.imul(seed ^ character.charCodeAt(0), 16777619);
  const indexes = Array.from({ length: count }, (_, index) => index);
  for (let index = count - 1; index > 0; index--) {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    const at = (seed >>> 0) % (index + 1);
    [indexes[index], indexes[at]] = [indexes[at], indexes[index]];
  }
  return indexes;
}

function assignQuestions(groups, section, deck) {
  let number = 0;
  return groups.flatMap((questions, group) => questions.map((question, index) => {
    number++;
    const id = [deck, section + 1, number].join("-");
    const order = optionOrder(question.options.length, id);
    const options = order.map((at) => question.options[at]);
    const assigned = {
      ...question, id, number, group,
      options,
      answer: order.indexOf(0),
      images: question.images ? order.map((at) => question.images[at]) : undefined,
    };

    if (section === 2) {
      const narration = [["guide", (index + 1) + "番。"]];
      if (index === 0) narration.unshift(["guide", listeningGuide[group]]);
      assigned.recording = [
        ...narration, ...question.lines,
        ...(question.spoken ? options.map((option, index) => ["low", choiceLabels[index] + "。" + option]) : []),
      ];
    }
    return assigned;
  }));
}

function takeRows(bank, deck, count) {
  const start = deck * count;
  return bank.slice(start, start + count);
}

export const exams = deckIds.map((number) => {
  const index = number - 1;
  const vocabulary = words.map((bank, group) => takeRows(bank, index, examSections[0].groups[group][2]));
  const forms = grammar.map((bank, group) => takeRows(bank, index, examSections[1].groups[group][2]));
  const reading = [cloze[index], short.slice(index * 2, index * 2 + 2).flat(), medium[index], [notices[index]]];
  return {
    number,
    sections: [vocabulary, [...forms, ...reading], listeningFor(index)]
      .map((groups, section) => assignQuestions(groups, section, number)),
  };
});

export function scoreExam(exam, answers) {
  const correct = exam.sections.map((section) => section.filter(({ id, answer }) => answers[id] === answer).length);
  const knowledgeMax = exam.sections[0].length + exam.sections[1].length;
  const listeningMax = exam.sections[2].length;
  const knowledge = Math.round((correct[0] + correct[1]) * 120 / knowledgeMax);
  const listening = Math.round(correct[2] * 60 / listeningMax);
  const total = knowledge + listening;
  return {
    correct, knowledge, listening, total,
    knowledgeMet: knowledge >= scoreLimits.knowledge,
    listeningMet: listening >= scoreLimits.listening,
    totalMet: total >= scoreLimits.total,
    passed: total >= scoreLimits.total && knowledge >= scoreLimits.knowledge && listening >= scoreLimits.listening,
  };
}
