// Text-to-speech and speech-to-text helpers.
// In the browser they use the browser's own engines; inside the Android app (Capacitor)
// speaking goes through the phone's native text-to-speech engine.
import { Capacitor } from "@capacitor/core";
import { TextToSpeech } from "@capacitor-community/text-to-speech";

export const isNative = Capacitor.isNativePlatform();
let nativeLangs: string[] = [];
if (isNative) {
  TextToSpeech.getSupportedLanguages()
    .then((r) => { nativeLangs = (r.languages || []).map((l) => l.toLowerCase().replace("_", "-")); })
    .catch(() => {});
}
export function openTtsInstall() {
  if (isNative) TextToSpeech.openInstall().catch(() => {});
}

let voicesCache: SpeechSynthesisVoice[] = [];
function loadVoices() {
  try {
    voicesCache = window.speechSynthesis?.getVoices() || [];
  } catch {
    voicesCache = [];
  }
}
if (typeof window !== "undefined" && "speechSynthesis" in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

export function hasVoice(lang: string): boolean {
  if (isNative) return nativeLangs.some((l) => l.startsWith(lang.slice(0, 2).toLowerCase()));
  if (!voicesCache.length) loadVoices();
  const p = lang.slice(0, 2).toLowerCase();
  return voicesCache.some((v) => v.lang.toLowerCase().replace("_", "-").startsWith(p));
}

export function speak(text: string, lang: string, rate = 0.9): boolean {
  if (isNative) {
    TextToSpeech.stop().catch(() => {}).finally(() =>
      TextToSpeech.speak({ text: text.replace(/…/g, ""), lang, rate, pitch: 1, volume: 1 }).catch(() => {})
    );
    return true;
  }
  if (!("speechSynthesis" in window)) return false;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/…/g, ""));
    u.lang = lang;
    u.rate = rate;
    const p = lang.slice(0, 2).toLowerCase();
    const v =
      voicesCache.find((x) => x.lang.replace("_", "-").toLowerCase() === lang.toLowerCase()) ||
      voicesCache.find((x) => x.lang.toLowerCase().startsWith(p));
    if (v) u.voice = v;
    window.speechSynthesis.speak(u);
    return true;
  } catch {
    return false;
  }
}

export function canRecognize(): boolean {
  if (isNative) return false; // Android WebView has no speech recognition: record audio and let Gemini transcribe
  return !!((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);
}

// Listen once; resolves with the transcript.
export function recognizeOnce(lang: string): { promise: Promise<string>; stop: () => void } {
  const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  const rec = new SR();
  rec.lang = lang;
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  const promise = new Promise<string>((ok, bad) => {
    let got = "";
    rec.onresult = (e: any) => {
      got = Array.from(e.results).map((r: any) => r[0].transcript).join(" ");
    };
    rec.onerror = (e: any) => bad(new Error(e.error || "mic"));
    rec.onend = () => ok(got.trim());
  });
  try {
    rec.start();
  } catch (e) {
    return { promise: Promise.reject(e), stop: () => {} };
  }
  return { promise, stop: () => rec.stop() };
}

// Fallback: record raw audio, to be sent to Gemini for transcription.
export async function startRecorder(): Promise<{ stop: () => Promise<Blob> }> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const mime = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"].find(
    (m) => (window as any).MediaRecorder?.isTypeSupported?.(m)
  );
  const mr = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
  const chunks: Blob[] = [];
  mr.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  mr.start();
  return {
    stop: () =>
      new Promise<Blob>((ok) => {
        mr.onstop = () => {
          stream.getTracks().forEach((t) => t.stop());
          ok(new Blob(chunks, { type: (mr.mimeType || "audio/webm").split(";")[0] }));
        };
        mr.stop();
      }),
  };
}

// Gemini reliably understands WAV, so convert the recording (webm/mp4 from MediaRecorder)
// to 16 kHz mono 16-bit WAV before sending it.
export async function toWav(blob: Blob): Promise<Blob> {
  const AC: typeof AudioContext = (window as any).AudioContext || (window as any).webkitAudioContext;
  const ctx = new AC();
  try {
    const decoded = await new Promise<AudioBuffer>((ok, bad) => {
      blob.arrayBuffer().then((buf) => {
        const p = ctx.decodeAudioData(buf, ok, bad);
        if (p && typeof (p as Promise<AudioBuffer>).then === "function") (p as Promise<AudioBuffer>).then(ok, bad);
      }, bad);
    });
    const rate = 16000;
    const off = new OfflineAudioContext(1, Math.max(1, Math.ceil(decoded.duration * rate)), rate);
    const src = off.createBufferSource();
    src.buffer = decoded;
    src.connect(off.destination);
    src.start(0);
    const out = await off.startRendering();
    const pcm = out.getChannelData(0);
    const buf = new ArrayBuffer(44 + pcm.length * 2);
    const v = new DataView(buf);
    const w = (o: number, s: string) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    w(0, "RIFF"); v.setUint32(4, 36 + pcm.length * 2, true); w(8, "WAVE");
    w(12, "fmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
    w(36, "data"); v.setUint32(40, pcm.length * 2, true);
    for (let i = 0; i < pcm.length; i++) {
      const s = Math.max(-1, Math.min(1, pcm[i]));
      v.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    }
    return new Blob([buf], { type: "audio/wav" });
  } finally {
    ctx.close?.().catch(() => {});
  }
}
