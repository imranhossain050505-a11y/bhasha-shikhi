import { useEffect, useMemo, useState } from "react";
import { RotateCcw, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { speak } from "../lib/speech";
import { langName, meaning, pronOf, scriptClass } from "../lib/show";
import { UI_LANGS } from "../i18n";
import { useCats } from "./Learn";
import type { Ctx } from "../App";

export default function Cards({ ctx }: { ctx: Ctx }) {
  const { t, ui, lang, items, known, setKnown } = ctx;
  const [cat, setCat] = useState("all");
  const [uiFirst, setUiFirst] = useState(true);
  const [flipped, setFlipped] = useState(false);
  const [pos, setPos] = useState(0);
  const [round, setRound] = useState(0);
  const cats = useCats(ctx);

  const pool = useMemo(() => (cat === "all" ? items : items.filter((i) => i.cat === cat)), [items, cat]);
  // Unknown cards first, shuffled once per round
  const deck = useMemo(() => {
    const unk = pool.filter((i) => !known.includes(i.id));
    const src = unk.length ? unk : pool;
    return [...src].sort(() => Math.random() - 0.5);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pool, round, lang.code]);

  useEffect(() => { setPos(0); setFlipped(false); }, [deck]);

  const card = deck[pos];
  const done = pool.filter((i) => known.includes(i.id)).length;
  const say = () => card && speak(card.text, lang.speech, ctx.rate);
  const uiName = UI_LANGS.find((u) => u.code === ui)?.name || "";
  const showMeaning = (!flipped && uiFirst) || (flipped && !uiFirst);

  const flip = () => {
    if (!flipped && uiFirst) say();
    setFlipped((f) => !f);
  };
  const next = (gotIt: boolean) => {
    if (!card) return;
    if (gotIt && !known.includes(card.id)) setKnown((k) => [...k, card.id]);
    setFlipped(false);
    if (pos + 1 >= deck.length) setRound((r) => r + 1);
    else setPos(pos + 1);
  };

  return (
    <div className="space-y-4">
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

      <div>
        <div className="flex justify-between text-sm text-muted-foreground mb-1">
          <span>{t("cardOf", { a: Math.min(pos + 1, deck.length), b: deck.length })}</span>
          <span>{t("knownOf", { a: done, b: pool.length })}</span>
        </div>
        <Progress value={pool.length ? (done / pool.length) * 100 : 0} className="h-2" />
      </div>

      {card ? (
        <>
          <button
            onClick={flip}
            className={`w-full min-h-[300px] rounded-3xl p-6 flex flex-col items-center justify-center text-center gap-3 border-2 transition-colors ${
              flipped ? "bg-secondary text-secondary-foreground border-secondary" : "bg-primary text-primary-foreground border-primary"
            }`}
            aria-label={t("flipCard")}
          >
            {showMeaning ? (
              <>
                <div className="text-xs opacity-80">{uiName}</div>
                <div className="text-[30px] leading-tight font-bold">{meaning(card, ui)}</div>
              </>
            ) : (
              <>
                <div className="text-xs opacity-80">{langName(lang, ui)}</div>
                <div dir={lang.rtl ? "rtl" : "ltr"} className={`${scriptClass(lang.code)} text-[36px] leading-tight font-bold`}>
                  {card.text}
                </div>
                {pronOf(card, ui) && <div className="text-lg font-semibold opacity-90">{pronOf(card, ui)}</div>}
              </>
            )}
            {!flipped && <div className="text-sm opacity-75 mt-2">{t("tapReveal")}</div>}
          </button>

          <div className="grid grid-cols-[auto_1fr_1fr] gap-2">
            <Button variant="outline" className="h-12 w-12 p-0" onClick={say} aria-label={t("listen")}>
              <Volume2 size={20} />
            </Button>
            <Button variant="outline" className="h-12 text-base" onClick={() => next(false)}>{t("again")}</Button>
            <Button className="h-12 text-base" onClick={() => next(true)}>{t("gotIt")}</Button>
          </div>
        </>
      ) : (
        <p className="text-center text-muted-foreground py-10">{t("emptyCat")}</p>
      )}

      <div className="flex gap-2">
        <Button variant="ghost" className="flex-1 h-11" onClick={() => { setUiFirst((b) => !b); setFlipped(false); }}>
          {uiFirst ? t("dirToUi", { lang: langName(lang, ui) }) : t("dirFromUi", { lang: langName(lang, ui) })}
        </Button>
        <Button
          variant="ghost"
          className="h-11"
          onClick={() => { setKnown((k) => k.filter((id) => !pool.some((i) => i.id === id))); setRound((r) => r + 1); }}
        >
          <RotateCcw size={16} className="mr-1" /> {t("startOver")}
        </Button>
      </div>
    </div>
  );
}
