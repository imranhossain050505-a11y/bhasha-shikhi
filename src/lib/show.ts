import type { Item, Lang } from "../data";
import type { UiLang } from "../i18n";

export const langName = (l: Lang, ui: UiLang) => (ui === "bn" ? l.bn : l.en);

export const meaning = (i: Item, ui: UiLang) => (ui === "en" ? i.en || i.bn : i.bn || i.en || "");

// Pronunciation in the reader's script: Bengali letters for the Bengali UI,
// Latin letters for English (hidden when it would just repeat the text).
export function pronOf(i: Item, ui: UiLang): string {
  if (ui === "bn") return i.pron || i.rom || "";
  const r = i.rom || "";
  return r && r.toLowerCase() !== i.text.toLowerCase() ? r : "";
}

export const scriptClass = (code: string) =>
  ["ar", "ur", "fa"].includes(code) ? "t-ar" : ["ko", "ja", "zh"].includes(code) ? "t-ko" : "font-head";
