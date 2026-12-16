import { useState } from "react";
import { toast } from "sonner";
import { Check, Loader2, Sparkles, Trash2, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CATEGORIES, type Item } from "../data";
import { generateJSON, WORDS_SCHEMA, type GenWord } from "../lib/gemini";
import { speak } from "../lib/speech";
import { langName, meaning, pronOf, scriptClass } from "../lib/show";
import type { Ctx } from "../App";

export function useCats(ctx: Ctx) {
  const { t, items } = ctx;
  const present = new Set(items.map((i) => i.cat));
  return [
    { id: "all", name: t("catAll") },
    ...CATEGORIES.filter((c) => present.has(c)).map((c) => ({ id: c, name: t(`cat_${c}` as "cat_greet") })),
    ...(present.has("custom") ? [{ id: "custom", name: t("catMine") }] : []),
  ];
}

export async function makeWords(ctx: Ctx, topic: string, count: number): Promise<Item[]> {
  const { lang, items } = ctx;
  const have = items.map((i) => i.text).join(", ");
  const list = await generateJSON<GenWord[]>({
    key: ctx.apiKey,
    model: ctx.model || "gemini-2.5-flash",
    system:
      `You create vocabulary for learners of ${lang.en} (${lang.native}). Learners speak Bengali or English. ` +
      `Return exactly ${count} useful, common, correct words or short phrases. ` +
      `"text" is in ${lang.en} in its normal script` +
      (lang.code === "ar" ? " with harakat" : lang.code === "ko" ? " (polite 해요 style)" : lang.code === "ms" ? " (Malaysian Malay)" : "") +
      `. "pron" is how it sounds written in Bengali script, "rom" in simple Latin letters, "bn" the Bengali meaning, "en" the English meaning. ` +
      `"cat" is the best fitting category; use "custom" when none fits. Avoid these, the learner already has them: ${have || "nothing yet"}`,
    contents: [{ role: "user", parts: [{ text: `Topic: ${topic}` }] }],
    schema: WORDS_SCHEMA,
    temperature: 0.8,
  });
  const stamp = Date.now();
  return list
    .filter((w) => w.text && (w.bn || w.en))
    .map((w, n) => ({ id: `c${stamp}_${n}`, cat: w.cat || "custom", text: w.text, pron: w.pron, rom: w.rom, bn: w.bn, en: w.en }));
}

export default function Learn({ ctx }: { ctx: Ctx }) {
  const { t, ui, lang, items, known, setKnown, custom, setCustom } = ctx;
  const [cat, setCat] = useState("all");
  const [topic, setTopic] = useState("");
  const [busy, setBusy] = useState(false);
  const cats = useCats(ctx);
  const shown = cat === "all" ? items : items.filter((i) => i.cat === cat);

  const play = (i: Item) => {
    if (!speak(i.text, lang.speech, ctx.rate)) toast.error(t("noAudio"));
  };
  const toggleKnown = (id: string) => setKnown((k) => (k.includes(id) ? k.filter((x) => x !== id) : [...k, id]));

  async function generate(count: number, starter = false) {
    if (!ctx.apiKey) {
      toast.info(t("needKey"));
      ctx.goSettings();
      return;
    }
    setBusy(true);
    try {
      const subject = starter
        ? "a beginner starter pack: greetings, numbers 1-10, shopping, food, directions and everyday phrases (about 5 from each category)"
        : topic.trim() || t("defaultTopic");
      const fresh = await makeWords(ctx, subject, count);
      setCustom((c) => [...c, ...fresh]);
      setCat(starter ? "all" : "custom");
      setTopic("");
      toast.success(t("addedN", { n: fresh.length }));
    } catch (e: any) {
      toast.error(e?.message || t("errGeneric"));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-4">
      {!lang.builtIn && items.length === 0 ? (
        <section className="rounded-3xl bg-primary text-primary-foreground p-6 space-y-3">
          <h2 className="font-head text-2xl font-bold leading-tight">{t("starterTitle", { lang: langName(lang, ui) })}</h2>
          <p className="text-[16px] opacity-95">{t("starterDesc")}</p>
          <Button onClick={() => generate(30, true)} disabled={busy} className="h-12 w-full text-base bg-black text-white hover:bg-black/80">
            {busy ? <Loader2 className="animate-spin" size={18} /> : t("starterBtn")}
          </Button>
        </section>
      ) : (
        <>
          <div className="flex gap-2 overflow-x-auto no-bar -mx-4 px-4">
            {cats.map((c) => (
              <button
                key={c.id}
                onClick={() => setCat(c.id)}
                className={`flex-none h-10 px-4 rounded-full text-[15px] font-medium border ${
                  cat === c.id ? "bg-foreground text-background border-foreground" : "border-border bg-card"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          <ul className="space-y-2">
            {shown.map((i) => {
              const isKnown = known.includes(i.id);
              const p = pronOf(i, ui);
              return (
                <li key={i.id} className="rounded-xl border bg-card flex items-stretch overflow-hidden">
                  <button onClick={() => play(i)} className="flex-1 text-left px-4 py-3 active:bg-muted" aria-label={t("listenTo", { x: meaning(i, ui) })}>
                    <div dir={lang.rtl ? "rtl" : "ltr"} className={`${scriptClass(lang.code)} text-[22px] leading-tight font-bold ${lang.rtl ? "text-right" : ""}`}>
                      {i.text}
                    </div>
                    {p && <div className="text-[15px] text-primary font-semibold mt-0.5">{p}</div>}
                    <div className="text-[15px] text-muted-foreground">{meaning(i, ui)}</div>
                  </button>
                  <div className="flex flex-col border-l">
                    <button onClick={() => play(i)} className="flex-1 w-12 grid place-items-center text-primary" aria-label={t("listen")}>
                      <Volume2 size={20} />
                    </button>
                    <button
                      onClick={() => toggleKnown(i.id)}
                      className={`flex-1 w-12 grid place-items-center border-t ${isKnown ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
                      aria-label={isKnown ? t("unmarkKnown") : t("markKnown")}
                      aria-pressed={isKnown}
                    >
                      <Check size={20} />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          {cat === "custom" && custom.length > 0 && (
            <Button variant="outline" className="w-full h-11" onClick={() => { setCustom([]); setCat("all"); }}>
              <Trash2 size={16} className="mr-2" /> {t("deleteMine")}
            </Button>
          )}
        </>
      )}

      <section className="rounded-2xl bg-secondary text-secondary-foreground p-4 space-y-3">
        <div className="flex items-center gap-2 font-head font-bold text-lg">
          <Sparkles size={20} /> {t("aiWordsTitle")}
        </div>
        <p className="text-[15px]">{t("aiWordsDesc")}</p>
        <div className="flex gap-2">
          <Input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !busy && generate(10)}
            placeholder={t("topicPh")}
            className="h-11 text-base bg-background"
          />
          <Button onClick={() => generate(10)} disabled={busy} className="h-11 px-4">
            {busy ? <Loader2 className="animate-spin" size={18} /> : t("make")}
          </Button>
        </div>
      </section>
    </div>
  );
}
