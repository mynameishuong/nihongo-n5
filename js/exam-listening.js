import * as scenes from "./exam-listening-scenes.js";
import { pictureResponses, quickResponses } from "./exam-listening-responses.js";

const rows = (value) => value.trim().split("\n").map((line) => line.split("|").map((field) => field.trim()));
const script = (intro, question, ...turns) => [
  ["guide", intro + "。" + question],
  ...turns.map((line, index) => [index % 2 ? "low" : "high", line]),
  ["guide", question],
];

function printed(prompt, options, explanation, lines, images) {
  return { prompt, options, explanation, lines, images };
}

const taskFamilies = [
  rows(scenes.objects).map(([reason, name, image, ...other]) => {
    const explanation = other.pop();
    const options = [name, other[0], other[2], other[4]];
    const pictures = [image, other[1], other[3], other[5]].map(Number);
    const question = "女の人は どれを 持って 行きますか。";
    return printed(question, options, explanation, script(
      "家で 二人が 話しています", question,
      "出かけます。" + reason + "。",
      options[1] + "と " + options[2] + "は ここに ありますよ。どれを 持って 行きますか。",
      "きょうは " + options[0] + "だけで だいじょうぶです。それを 持って 行きます。",
    ), pictures);
  }),
  rows(scenes.meeting).map(([setting, correct, before, extra1, extra2, reason, explanation]) => {
    const question = "二人は どこで 会いますか。";
    return printed(question, [correct, before, extra1, extra2], explanation, script(
      setting + "が 待ち合わせの 話を しています", question,
      "さいしょの 話では、" + before + "で 会う ことに なって いましたね。",
      "はい。でも、" + reason + "。そこで 会うのは やめましょう。",
      "そうですか。では、" + correct + "で 会いましょう。わたしが 先に 行って 待ちます。",
    ));
  }),
  rows(scenes.first).map(([setting, correct, later, extra1, extra2, reason, explanation]) => {
    const question = "女の人は はじめに 何を しますか。";
    return printed(question, [correct, later, extra1, extra2], explanation, script(
      "女の人と 男の人が 予定に ついて 話しています", question,
      setting + "の ことですが、何から したら いいですか。",
      reason + "。だから、先に " + correct + "のが いいです。その あとは ほかの ことを しましょう。",
      "わかりました。では、今 すぐ はじめます。",
    ));
  }),
  rows(scenes.time).map(([setting, correct, before, extra1, extra2, reason, explanation]) => {
    const question = "二人の 予定は いつに なりましたか。";
    return printed(question, [correct, before, extra1, extra2], explanation, script(
      "二人が 時間を 決めています", question,
      setting + "について 話しましょう。" + before + "は どうですか。",
      reason + "。その 時間は むずかしいです。",
      "では、" + correct + "に しましょう。その 時間なら わたしも だいじょうぶです。",
      "はい、わかりました。",
    ));
  }),
  rows(scenes.order).map(([setting, correct, before, extra1, extra2, reason, explanation]) => {
    const question = "女の人は 何を たのみますか。";
    return printed(question, [correct, before, extra1, extra2], explanation, script(
      setting + "で 女の人と 店の人が 話しています", question,
      "すみません。はじめは ちがう ものを たのむ つもりでした。",
      "そうですか。では ほかの ものも 見て ください。",
      reason + "。じゃ、" + correct + "、おねがいします。",
      "はい、かしこまりました。",
    ));
  }),
  rows(scenes.jobs).map(([setting, correct, extra1, extra2, extra3, reason, explanation]) => {
    const question = "女の人は このあと 何を しますか。";
    return printed(question, [correct, extra1, extra2, extra3], explanation, script(
      "二人が 仕事に ついて 話しています", question,
      setting + "ですね。わたしは 何を すれば いいですか。",
      reason + "。だから、" + correct + "ように おねがいします。わたしは ほかの ことを して おきます。",
      "はい、わかりました。すぐ します。",
    ));
  }),
  rows(scenes.travel).map(([setting, correct, extra1, extra2, extra3, reason, explanation]) => {
    const question = "二人は どうやって 行くことに しましたか。";
    return printed(question, [correct, extra1, extra2, extra3], explanation, script(
      "友だち 二人が 話しています", question,
      setting + "ですが、どう やって 行けば いいですか。",
      reason + "。",
      "そうですか。それなら、" + correct + " 行きましょう。ここで いっしょに 待ち合わせましょう。",
      "はい、それで いいですよ。",
    ));
  }),
];

const pointFamilies = [
  rows(scenes.place).map(([what, correct, earlier, extra1, extra2, explanation]) => {
    const question = what + "は 今 どこに ありますか。";
    return printed(question, [correct, earlier, extra1, extra2], explanation, script(
      "二人が さがしものの 話を しています", question,
      what + "を さがして いるんですが、見ませんでしたか。",
      "さっきは " + earlier + "に ありました。でも、わたしが " + correct + "に おきましたよ。",
      "あ、そうですか。すぐ 見て みます。",
    ));
  }),
  rows(scenes.past).map(([when, correct, extra1, extra2, extra3, otherEvents, explanation]) => {
    const question = "女の人は " + when + "、何を しましたか。";
    return printed(question, [correct, extra1, extra2, extra3], explanation, script(
      "二人が 話しています", question,
      "いろいろな ことを しましたよ。" + otherEvents,
      "そうですか。" + when + "は どうでしたか。",
      correct + "。たのしかったです。",
    ));
  }),
  rows(scenes.reason).map(([action, correct, extra1, extra2, extra3, explanation]) => {
    const question = "女の人は どうして " + action + "んですか。";
    return printed(question, [correct, extra1, extra2, extra3], explanation, script(
      "女の人と 男の人が 話しています", question,
      action + "んです。ごめんなさい。",
      "何か あったんですか。教えて ください。",
      "ええ、" + correct + "。それが 理由です。",
    ));
  }),
  rows(scenes.numbers).map(([what, unit, quantity, correct, extra1, extra2, extra3, explanation]) => {
    const question = "ぜんぶで いくらに なりますか。";
    return printed(question, [correct, extra1, extra2, extra3], explanation, script(
      "店で お客さんが 話しています", question,
      "すみません、" + what + "は いくらですか。",
      what + "は " + unit + "です。",
      "では、" + quantity + " おねがいします。",
      "はい、わかりました。",
    ));
  }),
  rows(scenes.people).map(([action, correct, old, extra1, extra2, explanation]) => {
    const question = action + " 人は だれですか。";
    return printed(question, [correct, old, extra1, extra2], explanation, script(
      "二人が 係に ついて 話しています", question,
      "はじめは " + old + "でしたが、よていが かわりましたね。",
      "はい。" + old + "は 来られません。" + extra1 + "と " + extra2 + "は うけつけを します。",
      "そうですね。では、" + action + "のは " + correct + "です。",
    ));
  }),
  rows(scenes.detail).map(([topic, correct, extra1, extra2, extra3, lines, explanation]) => {
    const question = topic + "に ついて、ただしいのは どれですか。";
    return printed(question, [correct, extra1, extra2, extra3], explanation, script(
      "お知らせを 聞きます", question,
      topic + "の お知らせです。" + lines + "。まちがえないように おねがいします。",
    ));
  }),
];

const expressions = rows(pictureResponses).map(([image, scene, prompt, correct, first, second, explanation]) => ({
  prompt, scene, image: Number(image), options: [correct, first, second], explanation,
  lines: [["guide", "絵を 見て ください。" + prompt]], spoken: true,
}));

const responses = rows(quickResponses).map(([prompt, correct, first, second, explanation]) => ({
  prompt, options: [correct, first, second], explanation,
  lines: [["high", prompt]], spoken: true,
}));

// Rotate the order of situations while keeping the official weight of each question type.
function familiesFor(families, examIndex) {
  return families.map((_, position) => {
    const family = (position + examIndex) % families.length;
    return families[family][(examIndex * 3 + family + 1) % 10];
  });
}

export function listeningFor(examIndex) {
  return [
    familiesFor(taskFamilies, examIndex),
    familiesFor(pointFamilies, examIndex),
    expressions.slice(examIndex * 5, examIndex * 5 + 5),
    responses.slice(examIndex * 6, examIndex * 6 + 6),
  ];
}
