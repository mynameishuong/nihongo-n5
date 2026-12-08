const JAPANESE = "ja-JP";

const recognitionErrors = {
  "aborted": "Phiên nhận diện đã dừng. Bấm mic để thử lại.",
  "audio-capture": "Không thể lấy âm thanh từ mic. Hãy kiểm tra thiết bị hoặc nhập câu trả lời.",
  "bad-grammar": "Trình duyệt chưa thể nhận diện câu này. Bạn có thể nhập câu trả lời.",
  "language-not-supported": "Trình duyệt chưa hỗ trợ nhận diện tiếng Nhật. Bạn có thể nhập câu trả lời.",
  "network": "Dịch vụ nhận diện giọng nói chưa kết nối được. Bạn có thể nhập câu trả lời.",
  "no-speech": "Chưa nghe thấy lời nói. Hãy nói gần mic hơn hoặc nhập câu trả lời.",
  "not-allowed": "Hãy cấp quyền mic cho trang hoặc nhập câu trả lời.",
  "service-not-allowed": "Trình duyệt đang chặn dịch vụ nhận diện. Bạn có thể nhập câu trả lời.",
};

const synthesisErrors = {
  "audio-busy": "Thiết bị phát âm thanh đang bận. Hãy thử nghe lại.",
  "audio-hardware": "Không thể phát âm thanh. Hãy kiểm tra loa hoặc tai nghe.",
  "language-unavailable": "Thiết bị chưa có giọng tiếng Nhật. Hãy thêm giọng tiếng Nhật trong cài đặt.",
  "network": "Giọng đọc chưa kết nối được. Hãy thử nghe lại.",
  "not-allowed": "Trình duyệt đang chặn phát âm thanh. Hãy bấm nút nghe để thử lại.",
  "voice-unavailable": "Giọng tiếng Nhật chưa có sẵn trên thiết bị. Hãy kiểm tra cài đặt giọng đọc.",
};

let activeUtterance;

export function voiceCapabilities() {
  return {
    tts: Boolean(globalThis.speechSynthesis && globalThis.SpeechSynthesisUtterance),
    recording: Boolean(globalThis.navigator?.mediaDevices?.getUserMedia && globalThis.MediaRecorder),
    recognition: Boolean(globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition),
  };
}

export function stopSpeaking() {
  activeUtterance = undefined;
  globalThis.speechSynthesis?.cancel();
}

export function speakJapanese(text, { rate = 1, onStart, onEnd, onError } = {}) {
  if (!voiceCapabilities().tts) {
    throw new Error("Trình duyệt này chưa hỗ trợ phát giọng đọc.");
  }

  stopSpeaking();
  const synthesis = globalThis.speechSynthesis;
  const utterance = new globalThis.SpeechSynthesisUtterance(text);
  const japaneseVoices = synthesis.getVoices().filter((voice) => /^ja(?:[-_]|$)/i.test(voice.lang));
  const voice = japaneseVoices.find((item) => item.localService) ?? japaneseVoices[0];
  utterance.lang = JAPANESE;
  utterance.rate = Number.isFinite(rate) ? Math.max(0.1, Math.min(rate, 2)) : 1;
  if (voice) utterance.voice = voice;

  utterance.onstart = () => {
    if (activeUtterance === utterance) onStart?.();
  };
  utterance.onend = () => {
    if (activeUtterance !== utterance) return;
    activeUtterance = undefined;
    onEnd?.();
  };
  utterance.onerror = (event) => {
    if (activeUtterance !== utterance) return;
    activeUtterance = undefined;
    const message = synthesisErrors[event.error] ?? "Chưa phát được giọng tiếng Nhật. Hãy thử nghe lại.";
    onError?.(new Error(message));
  };

  activeUtterance = utterance;
  try {
    synthesis.speak(utterance);
  } catch (cause) {
    activeUtterance = undefined;
    throw new Error("Chưa phát được giọng tiếng Nhật. Hãy thử nghe lại.", { cause });
  }
}

export async function startRecording() {
  if (globalThis.isSecureContext === false) {
    throw new Error("Mic cần một địa chỉ HTTPS hoặc localhost. Hãy mở trang bằng một trong hai địa chỉ này.");
  }
  if (!voiceCapabilities().recording) {
    throw new Error("Trình duyệt này chưa hỗ trợ thu âm từ mic.");
  }

  let stream;
  try {
    stream = await globalThis.navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (cause) {
    const messages = {
      NotAllowedError: "Hãy cấp quyền mic cho trang để thu âm.",
      NotFoundError: "Không tìm thấy mic. Hãy kết nối thiết bị thu âm rồi thử lại.",
      NotReadableError: "Không mở được mic. Hãy kiểm tra xem ứng dụng khác có đang dùng mic không.",
      SecurityError: "Trình duyệt đang chặn mic. Hãy kiểm tra quyền thu âm của trang.",
    };
    throw new Error(messages[cause?.name] ?? "Không thể mở mic. Hãy kiểm tra thiết bị rồi thử lại.", { cause });
  }

  let micReleased = false;
  const releaseMic = () => {
    if (micReleased) return;
    micReleased = true;
    stream.getTracks().forEach((track) => track.stop());
  };
  try {
    const recorder = new globalThis.MediaRecorder(stream);
    const chunks = [];
    let complete;
    let canceled = false;
    const result = new Promise((resolve) => { complete = resolve; });

    recorder.ondataavailable = (event) => {
      if (!canceled && event.data.size) chunks.push(event.data);
    };
    recorder.onstop = () => {
      releaseMic();
      const type = recorder.mimeType || chunks[0]?.type;
      complete({ blob: new Blob(chunks, { type }) });
    };
    recorder.onerror = (event) => {
      releaseMic();
      complete({ error: new Error("Thu âm bị gián đoạn. Hãy kiểm tra mic rồi thu lại.", { cause: event.error }) });
    };
    recorder.start();

    return {
      mimeType: recorder.mimeType,
      async stop() {
        if (recorder.state !== "inactive") recorder.stop();
        const { blob, error } = await result;
        if (error) throw error;
        if (!blob?.size) throw new Error("Bản thu chưa có âm thanh. Hãy bấm thu và nói trước khi dừng.");
        return blob;
      },
      cancel() {
        canceled = true;
        if (recorder.state !== "inactive") recorder.stop();
        releaseMic();
        complete({ error: new Error("Đã hủy thu âm.") });
      },
    };
  } catch (cause) {
    releaseMic();
    throw new Error("Không thể bắt đầu thu âm. Hãy kiểm tra mic rồi thử lại.", { cause });
  }
}

export function recognizeJapanese({ onResult, onError, onEnd } = {}) {
  const Recognition = globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition;
  if (!Recognition) {
    throw new Error("Trình duyệt này chưa hỗ trợ nhận diện giọng nói. Bạn có thể nhập câu trả lời.");
  }
  if (globalThis.isSecureContext === false) {
    throw new Error("Nhận diện từ mic cần HTTPS hoặc localhost. Bạn cũng có thể nhập câu trả lời.");
  }

  const recognition = new Recognition();
  recognition.lang = JAPANESE;
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.maxAlternatives = 3;

  let canceled = false;
  let ended = false;
  let stopping = false;

  recognition.onresult = (event) => {
    if (canceled) return;
    const result = event.results[event.resultIndex];
    if (!result?.length) return;
    const alternatives = Array.from(result, (item) => item.transcript?.trim()).filter(Boolean);
    if (alternatives.length) onResult?.({ transcript: alternatives[0], alternatives });
  };
  recognition.onnomatch = () => {
    if (canceled) return;
    onError?.(new Error("Chưa nhận diện được câu tiếng Nhật. Hãy nói lại hoặc nhập câu trả lời."));
  };
  recognition.onerror = (event) => {
    if (canceled) return;
    const message = recognitionErrors[event.error] ?? "Nhận diện chưa thành công. Hãy thử lại hoặc nhập câu trả lời.";
    onError?.(new Error(message));
  };
  recognition.onend = () => {
    ended = true;
    onEnd?.();
  };

  try {
    stopSpeaking();
    recognition.start();
  } catch (cause) {
    throw new Error("Chưa mở được nhận diện giọng nói. Hãy kiểm tra quyền mic hoặc nhập câu trả lời.", { cause });
  }

  return {
    stop() {
      if (ended || stopping || canceled) return;
      stopping = true;
      recognition.stop();
    },
    cancel() {
      if (ended || canceled) return;
      canceled = true;
      recognition.abort();
    },
  };
}

export function normalizeJapanese(value) {
  return value.normalize("NFKC").toLowerCase()
    .replace(/[ァ-ヶヽヾ]/gu, (kana) => String.fromCodePoint(kana.codePointAt(0) - 0x60))
    .replace(/[\p{P}\p{Z}\s]/gu, "");
}

function similarity(first, second) {
  if (first === second) return 1;
  if (!first.length || !second.length) return 0;

  const expected = Array.from(first);
  const spoken = Array.from(second);
  let previous = Array.from({ length: spoken.length + 1 }, (_, index) => index);
  for (const [row, expectedChar] of expected.entries()) {
    const current = [row + 1];
    for (const [column, spokenChar] of spoken.entries()) {
      current.push(Math.min(
        previous[column + 1] + 1,
        current[column] + 1,
        previous[column] + Number(expectedChar !== spokenChar),
      ));
    }
    previous = current;
  }
  return 1 - previous[spoken.length] / Math.max(expected.length, spoken.length);
}

export function evaluateSpeech(input, accepted) {
  const transcript = (typeof input === "string" ? input : input?.transcript ?? "").trim();
  const alternatives = typeof input === "object" ? input?.alternatives ?? [] : [];
  const matches = typeof accepted === "string" ? [accepted] : accepted ?? [];
  let best = { correct: false, score: 0, expected: matches[0] ?? "", transcript };
  let bestSimilarity = 0;

  for (const spoken of new Set([transcript, ...alternatives])) {
    const normalizedSpoken = normalizeJapanese(spoken);
    if (!normalizedSpoken) continue;
    for (const expected of matches) {
      const normalizedExpected = normalizeJapanese(expected);
      const score = similarity(normalizedExpected, normalizedSpoken);
      if (score === 1) return { correct: true, score: 100, expected, transcript: spoken };
      if (score > bestSimilarity) {
        bestSimilarity = score;
        best = { correct: false, score: Math.min(99, Math.round(score * 100)), expected, transcript: spoken };
      }
    }
  }
  return best;
}
