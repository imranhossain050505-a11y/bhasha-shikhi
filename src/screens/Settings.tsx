import { useState } from "react";
import { toast } from "sonner";
import { Eye, EyeOff, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { ALL_LANGS, LANGS, findLang } from "../data";
import { UI_LANGS } from "../i18n";
import { listModels, pickDefault } from "../lib/gemini";
import { hasVoice, isNative, openTtsInstall, speak } from "../lib/speech";
import { langName } from "../lib/show";
import { save } from "../lib/store";
import type { Ctx } from "../App";

const HELLO: Record<string, string> = { ms: "Selamat pagi", en: "Hello", ar: "مرحبا", ko: "안녕하세요", es: "Hola" };

export default function Settings({ ctx }: { ctx: Ctx }) {
  const { t, ui } = ctx;
  const [draft, setDraft] = useState(ctx.apiKey);
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);

  async function check() {
    const k = draft.trim();
    if (!k) { toast.error(t("pasteKey")); return; }
    setBusy(true);
    try {
      const ms = await listModels(k);
      if (!ms.length) throw new Error(t("noModels"));
      ctx.setApiKey(k);
      ctx.setModels(ms);
      if (!ms.some((m) => m.id === ctx.model)) ctx.setModel(pickDefault(ms));
      toast.success(t("keyOk"));
    } catch (e: any) {
      toast.error(e?.message || t("keyCheckFail"));
    } finally {
      setBusy(false);
    }
  }

  const levels = ["beginner", "mid", "adv"] as const;
  const voiceLangs = [...LANGS, ...ctx.extras.map((c) => findLang(c)).filter((l) => !!l)] as typeof LANGS;

  return (
    <div className="space-y-6">
      <section className="space-y-2">
        <h2 className="font-head text-xl font-bold">{t("appLangTitle")}</h2>
        <p className="text-[15px] text-muted-foreground">{t("appLangDesc")}</p>
        <div className="grid grid-cols-2 gap-2">
          {UI_LANGS.map((u) => (
            <button
              key={u.code}
              onClick={() => ctx.setUi(u.code)}
              aria-pressed={ui === u.code}
              className={`h-12 rounded-xl border-2 text-[16px] font-semibold ${ui === u.code ? "bg-primary text-primary-foreground border-primary" : "bg-card"}`}
            >
              {u.name}
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-head text-xl font-bold">{t("keyTitle")}</h2>
        <p className="text-[15px] text-muted-foreground">
          {t("keyDescA")}{" "}
          <a className="text-primary font-semibold underline" href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer">
            aistudio.google.com/apikey
          </a>
          . {t("keyDescB")}
        </p>
        <div className="flex gap-2">
          <Input
            type={show ? "text" : "password"}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="AIza…"
            className="h-12 text-base font-mono"
            autoComplete="off"
            spellCheck={false}
          />
          <Button variant="outline" className="h-12 w-12 p-0 flex-none" onClick={() => setShow(!show)} aria-label={show ? t("hide") : t("show")}>
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </Button>
        </div>
        <div className="flex gap-2">
          <Button className="h-12 flex-1 text-base" onClick={check} disabled={busy}>
            {busy ? <Loader2 className="animate-spin" size={18} /> : t("verifySave")}
          </Button>
          {ctx.apiKey && (
            <Button variant="outline" className="h-12" onClick={() => { ctx.setApiKey(""); setDraft(""); toast(t("keyRemoved")); }}>
              {t("remove")}
            </Button>
          )}
        </div>
        {ctx.apiKey && <p className="text-sm text-primary font-semibold">{t("keySaved")}</p>}
      </section>

      {ctx.models.length > 0 && (
        <section className="space-y-2">
          <h2 className="font-head text-xl font-bold">{t("modelTitle")}</h2>
          <select value={ctx.model} onChange={(e) => ctx.setModel(e.target.value)} className="w-full h-12 rounded-md border bg-background px-3 text-base">
            {ctx.models.map((m) => (
              <option key={m.id} value={m.id}>{m.label} ({m.id})</option>
            ))}
          </select>
          <p className="text-sm text-muted-foreground">{t("modelNote")}</p>
        </section>
      )}

      <section className="space-y-2">
        <h2 className="font-head text-xl font-bold">{t("levelTitle")}</h2>
        <div className="grid grid-cols-3 gap-2">
          {levels.map((l) => (
            <button
              key={l}
              onClick={() => ctx.setLevel(l)}
              className={`h-12 rounded-xl border-2 text-[15px] font-semibold ${ctx.level === l ? "bg-primary text-primary-foreground border-primary" : "bg-card"}`}
            >
              {t(`lvl_${l}`)}
            </button>
          ))}
        </div>
      </section>

      {ctx.extras.length > 0 && (
        <section className="space-y-2">
          <h2 className="font-head text-xl font-bold">{t("myLangsTitle")}</h2>
          <p className="text-sm text-muted-foreground">{t("myLangsDesc")}</p>
          <div className="flex flex-wrap gap-2">
            {ctx.extras.map((c) => {
              const l = ALL_LANGS.find((x) => x.code === c);
              if (!l) return null;
              return (
                <button
                  key={c}
                  onClick={() => {
                    ctx.setExtras((x) => x.filter((y) => y !== c));
                    if (ctx.lang.code === c) ctx.setLangCode(LANGS[0].code);
                  }}
                  className="h-11 pl-4 pr-3 rounded-full border-2 bg-card flex items-center gap-2 text-[15px]"
                  aria-label={`${t("remove")}: ${langName(l, ui)}`}
                >
                  {langName(l, ui)} <X size={16} />
                </button>
              );
            })}
          </div>
        </section>
      )}

      <section className="space-y-3">
        <h2 className="font-head text-xl font-bold">{t("speedTitle", { x: ctx.rate.toFixed(2) })}</h2>
        <Slider value={[ctx.rate]} min={0.5} max={1.2} step={0.05} onValueChange={(v) => ctx.setRate(v[0])} />
        <div className="rounded-xl border divide-y">
          {voiceLangs.map((l) => {
            const ok = hasVoice(l.speech);
            return (
              <div key={l.code} className="flex items-center justify-between px-4 h-12">
                <span>{langName(l, ui)}</span>
                <span className="flex items-center gap-3">
                  <span className={`text-sm ${ok ? "text-primary" : "text-destructive"}`}>{ok ? t("voiceYes") : t("voiceNo")}</span>
                  <Button variant="ghost" size="sm" onClick={() => speak(HELLO[l.code] || l.native, l.speech, ctx.rate)}>
                    {t("listen")}
                  </Button>
                </span>
              </div>
            );
          })}
        </div>
        <p className="text-sm text-muted-foreground">{t("voiceHelp")}</p>
        {isNative && (
          <Button variant="outline" className="h-12 w-full" onClick={openTtsInstall}>{t("downloadVoices")}</Button>
        )}
      </section>

      <section className="space-y-2">
        <h2 className="font-head text-xl font-bold">{t("progressTitle")}</h2>
        <Button
          variant="outline"
          className="h-12 w-full"
          onClick={() => { ALL_LANGS.forEach((l) => save(`known_${l.code}`, [])); ctx.setKnown([]); toast(t("progressCleared")); }}
        >
          {t("clearProgress")}
        </Button>
      </section>

      <section className="space-y-1 pb-2">
        <h2 className="font-head text-xl font-bold">{t("aboutTitle")}</h2>
        <p className="text-[15px] text-muted-foreground">{t("aboutText")}</p>
      </section>
    </div>
  );
}
