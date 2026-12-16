import { useEffect, useState } from "react";
import { Ear, Eye, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Item } from "../data";
import type { UiLang } from "../i18n";
import { speak } from "../lib/speech";
import { meaning, pronOf, scriptClass } from "../lib/show";
import type { Ctx } from "../App";

interface Q { item: Item; answer: string; options: string[] }
const N = 10;

function makeQuiz(items: Item[], ui: UiLang): Q[] {
  const pick = [...items].sort(() => Math.random() - 0.5).slice(0, Math.min(N, items.length));
  return pick.map((item) => {
    const answer = meaning(item, ui);
    const pool = Array.from(new Set(items.map((i) => meaning(i, ui)).filter((m) => m && m !== answer)));
    const others = pool.sort(() => Math.random() - 0.5).slice(0, 3);
    return { item, answer, options: [answer, ...others].sort(() => Math.random() - 0.5) };
  });
}

export default function Quiz({ ctx }: { ctx: Ctx }) {
  const { t, ui, lang, items } = ctx;
  const [listen, setListen] = useState(false);
  const [qs, setQs] = useState<Q[]>(() => makeQuiz(items, ui));
  const [n, setN] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const restart = () => { setQs(makeQuiz(items, ui)); setN(0); setPicked(null); setScore(0); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(restart, [lang.code, ui, items.length]);

  if (items.length < 4) return <p className="text-center text-muted-foreground py-10">{t("needWords")}</p>;

  const q = qs[n];
  const say = () => q && speak(q.item.text, lang.speech, ctx.rate);
  const choose = (o: string) => {
    if (picked) return;
    setPicked(o);
    if (o === q.answer) setScore((s) => s + 1);
  };
  const next = () => { setPicked(null); setN(n + 1); };

  if (!q) {
    const good = score >= qs.length * 0.7;
    return (
      <div className="rounded-3xl bg-primary text-primary-foreground p-6 text-center space-y-3">
        <div className="text-lg">{t("result")}</div>
        <div className="font-head text-[52px] font-extrabold leading-none">{score} / {qs.length}</div>
        <p className="text-lg">{good ? t("great") : t("tryMore")}</p>
        <Button onClick={restart} className="h-12 w-full text-base bg-black text-white hover:bg-black/80">{t("retake")}</Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm text-muted-foreground">{t("qOf", { a: n + 1, b: qs.length, s: score })}</span>
        <Button variant="outline" size="sm" className="h-10" onClick={() => setListen((l) => !l)}>
          {listen ? <><Eye size={16} className="mr-1" /> {t("readMode")}</> : <><Ear size={16} className="mr-1" /> {t("listenMode")}</>}
        </Button>
      </div>

      <div className="rounded-3xl border-2 border-primary p-6 text-center space-y-3 bg-card">
        <div className="text-sm text-muted-foreground">{t("whatMeans")}</div>
        {listen ? (
          <button onClick={say} className="mx-auto w-24 h-24 rounded-full bg-primary text-primary-foreground grid place-items-center" aria-label={t("listen")}>
            <Volume2 size={40} />
          </button>
        ) : (
          <div dir={lang.rtl ? "rtl" : "ltr"} className={`${scriptClass(lang.code)} text-[34px] leading-tight font-bold`}>{q.item.text}</div>
        )}
        {!listen && (
          <Button variant="ghost" size="sm" onClick={say}><Volume2 size={16} className="mr-1" /> {t("listen")}</Button>
        )}
        {picked && (
          <div className="text-primary font-semibold">
            {listen && <span dir={lang.rtl ? "rtl" : "ltr"} className={scriptClass(lang.code)}>{q.item.text} · </span>}
            {pronOf(q.item, ui)}
          </div>
        )}
      </div>

      <div className="grid gap-2">
        {q.options.map((o) => {
          const right = o === q.answer;
          const state = !picked ? "" : right ? "bg-primary text-primary-foreground border-primary" : o === picked ? "bg-destructive text-destructive-foreground border-destructive" : "opacity-60";
          return (
            <button key={o} onClick={() => choose(o)} className={`min-h-[52px] rounded-xl border-2 px-4 text-left text-[17px] font-medium bg-card ${state}`}>
              {o}
            </button>
          );
        })}
      </div>

      {picked && <Button className="w-full h-12 text-base" onClick={next}>{n + 1 < qs.length ? t("nextQ") : t("seeResult")}</Button>}
    </div>
  );
}
