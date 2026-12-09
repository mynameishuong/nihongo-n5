import { examSections } from "./exam-data.js";

const responseTime = [16000, 14000, 10000, 9000];
const previewTime = [13000, 12000, 8000, 3000];
const responseWeight = [1.2, 1.1, 0.85, 0.75];

export function newAttempt(number) {
  return { number, section: 0, phase: "ready", cursor: 0, answers: {}, startedAt: 0, deadline: 0 };
}

export function beginSection(attempt, now) {
  if (attempt.phase !== "ready") return;
  attempt.phase = "running";
  attempt.startedAt = now;
  attempt.deadline = now + examSections[attempt.section].minutes * 60000;
}

export function finishSection(attempt) {
  if (attempt.phase !== "running") return;
  attempt.cursor = 0;
  attempt.startedAt = 0;
  attempt.deadline = 0;
  if (attempt.section < examSections.length - 1) {
    attempt.section++;
    attempt.phase = "ready";
  } else {
    attempt.phase = "result";
  }
}

export function listeningSchedule(questions, audio) {
  const parts = [];
  for (const question of questions) {
    if (parts.at(-1)?.group !== question.group) {
      parts.push({ key: "example-" + (question.group + 1), group: question.group, preview: 0, response: 50000, weight: 0 });
    }
    const { id: key, group } = question;
    parts.push({ key, group, question, preview: previewTime[group], response: responseTime[group], weight: responseWeight[group] });
  }
  const nominalTime = parts.reduce((sum, part) => sum + part.preview + audio[part.key].ms + part.response, 0);
  const remaining = Math.max(0, examSections[2].minutes * 60000 - nominalTime);
  const totalWeight = parts.reduce((sum, part) => sum + part.weight, 0);
  let weightSoFar = 0;
  let start = 0;
  return parts.map((part) => {
    const file = audio[part.key];
    const previousExtra = Math.round(remaining * weightSoFar / totalWeight);
    weightSoFar += part.weight;
    const extra = Math.round(remaining * weightSoFar / totalWeight) - previousExtra;
    const speakingAt = start + part.preview;
    const speakingUntil = speakingAt + file.ms;
    const end = speakingUntil + part.response + extra;
    const slot = { key: part.key, group: part.group, start, speakingAt, speakingUntil, end, question: part.question, src: file.src };
    start = end;
    return slot;
  });
}

export function formatRemaining(milliseconds) {
  const seconds = Math.ceil(Math.max(0, milliseconds) / 1000);
  return [Math.floor(seconds / 60), seconds % 60].map((value) => String(value).padStart(2, "0")).join(":");
}
