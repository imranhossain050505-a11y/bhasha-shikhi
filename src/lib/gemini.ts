// Calls the Gemini API (Google AI Studio key) straight from the browser.
import { makeT, type TFn, type UiLang } from "../i18n";

const BASE = "https://generativelanguage.googleapis.com/v1beta";
let t: TFn = makeT("bn");
export function setApiLang(ui: UiLang) {
  t = makeT(ui);
}

async function call(url: string, init?: RequestInit): Promise<Response> {
  try {
    return await fetch(url, init);
  } catch {
    throw new Error(t("e_net"));
  }
}

export interface ModelInfo {
  id: string; // e.g. gemini-2.5-flash
  label: string;
}

export async function listModels(key: string): Promise<ModelInfo[]> {
  const res = await call(`${BASE}/models?pageSize=200&key=${encodeURIComponent(key)}`);
  if (!res.ok) throw new Error(await errText(res));
  const data = await res.json();
  const skip = /(embedding|tts|image|imagen|live|native-audio|aqa|veo|robotics|computer-use|thinking-exp)/i;
  const models: ModelInfo[] = (data.models || [])
    .filter((m: any) => (m.supportedGenerationMethods || []).includes("generateContent"))
    .map((m: any) => ({ id: String(m.name).replace(/^models\//, ""), label: m.displayName || m.name }))
    .filter((m: ModelInfo) => m.id.startsWith("gemini") && !skip.test(m.id));
  return models;
}

// Pick a sensible default: the newest stable "flash" model.
export function pickDefault(models: ModelInfo[]): string {
  const ver = (id: string) => parseFloat((id.match(/gemini-(\d+(?:\.\d+)?)/) || [])[1] || "0");
  const stable = models.filter((m) => !/(preview|exp|latest)/.test(m.id));
  const pool = stable.length ? stable : models;
  const flash = pool.filter((m) => /flash/.test(m.id) && !/lite/.test(m.id));
  const list = (flash.length ? flash : pool).slice().sort((a, b) => ver(b.id) - ver(a.id));
  return list[0]?.id || "gemini-2.5-flash";
}

async function errText(res: Response) {
  try {
    const j = await res.json();
    const msg: string = j?.error?.message || res.statusText;
    if (res.status === 400 && /API key/i.test(msg)) return t("e_badKey");
    if (res.status === 429) return t("e_limit");
    if (res.status === 403) return t("e_denied") + msg;
    if (res.status === 404) return t("e_model");
    return msg;
  } catch {
    return `HTTP ${res.status}`;
  }
}

export type Part = { text: string } | { inlineData: { mimeType: string; data: string } };
export interface Turn {
  role: "user" | "model";
  parts: Part[];
}

export async function generateJSON<T>(opts: {
  key: string;
  model: string;
  system: string;
  contents: Turn[];
  schema: object;
  temperature?: number;
}): Promise<T> {
  const res = await call(`${BASE}/models/${opts.model}:generateContent?key=${encodeURIComponent(opts.key)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: opts.system }] },
      contents: opts.contents,
      generationConfig: {
        temperature: opts.temperature ?? 0.7,
        responseMimeType: "application/json",
        responseSchema: opts.schema,
      },
    }),
  });
  if (!res.ok) throw new Error(await errText(res));
  const data = await res.json();
  const text: string = data?.candidates?.[0]?.content?.parts?.map((p: any) => p.text || "").join("") || "";
  if (!text) {
    const reason = data?.promptFeedback?.blockReason || data?.candidates?.[0]?.finishReason || "empty";
    throw new Error(t("e_empty", { x: reason }));
  }
  try {
    return JSON.parse(text) as T;
  } catch {
    throw new Error(t("e_parse"));
  }
}

export interface TutorReply {
  heard: string;
  reply: string;
  pron: string;
  meaning: string;
  fix: string;
  better: string;
}

export function tutorSchema(explain: string, script: string) {
  return {
    type: "OBJECT",
    properties: {
      heard: { type: "STRING", description: "What the learner said (transcribe the audio if audio was sent, otherwise copy their text)" },
      reply: { type: "STRING", description: "Tutor's reply in the target language only" },
      pron: { type: "STRING", description: `How the reply sounds, written in ${script}` },
      meaning: { type: "STRING", description: `Natural ${explain} translation of the reply` },
      fix: { type: "STRING", description: `${explain} explanation of the learner's mistakes, empty string if none` },
      better: { type: "STRING", description: "Correct, natural version of the learner's sentence in the target language, empty if it was already correct" },
    },
    required: ["heard", "reply", "pron", "meaning", "fix", "better"],
  };
}

export interface GenWord {
  cat: string;
  text: string;
  bn: string;
  en: string;
  pron: string;
  rom: string;
}

export const WORDS_SCHEMA = {
  type: "ARRAY",
  items: {
    type: "OBJECT",
    properties: {
      cat: { type: "STRING", enum: ["greet", "num", "shop", "food", "travel", "daily", "custom"] },
      text: { type: "STRING", description: "Word or phrase in the target language, in its normal script" },
      bn: { type: "STRING", description: "Meaning in Bengali" },
      en: { type: "STRING", description: "Meaning in English" },
      pron: { type: "STRING", description: "Pronunciation written in Bengali script" },
      rom: { type: "STRING", description: "Pronunciation in simple Latin letters" },
    },
    required: ["cat", "text", "bn", "en", "pron", "rom"],
  },
};

export function blobToBase64(b: Blob): Promise<string> {
  return new Promise((ok, bad) => {
    const r = new FileReader();
    r.onload = () => ok(String(r.result).split(",")[1] || "");
    r.onerror = () => bad(r.error);
    r.readAsDataURL(b);
  });
}
