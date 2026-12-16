import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { KeyRound, Loader2, Mic, RotateCcw, Send, Square, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { SCENARIOS } from "../data";
import { blobToBase64, generateJSON, tutorSchema, type TutorReply, type Turn } from "../lib/gemini";
import { canRecognize, recognizeOnce, speak, startRecorder, toWav } from "../lib/speech";
import { useStored } from "../lib/store";
import { langName, scriptClass } from "../lib/show";
import type { Ctx } from "../App";

const STYLE: Record<string, string> = {
  ms: "Malaysian Bahasa Melayu",
  ar: "Modern Standard Arabic, always with harakat",
  ko: "polite 해요 style",
  ja: "polite です/ます style",
  zh: "Simplified Chinese characters",
};
const LEVELS: Record<string, string> = {
  beginner: "absolute beginner: very short, very simple sentences and common words",
  mid: "intermediate: natural everyday sentences",
  adv: "advanced: natural, fluent speech with idioms",
};

interface Msg { who: "me" | "ai"; text?: string; r?: TutorReply }

export default function Tutor({ ctx, onReset }: { ctx: Ctx; onReset: () => void }) {
  const { t, ui, lang } = ctx;
  const [scene, setScene] = useStored("scene", "free");
  const [autoSpeak, setAutoSpeak] = useStored("autospeak", true);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [hist, setHist] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [mic, setMic] = useState<"idle" | "listen" | "rec">("idle");
  const stopRef = useRef<() => void>(() => {});
  const recRef = useRef<{ stop: () => Promise<Blob> } | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [msgs, busy]);

  const scId = (SCENARIOS as readonly string[]).includes(scene) ? scene : "free";
  const scName = t(`sc_${scId}` as "sc_free");
  const scDesc = t(`sc_${scId}_d` as "sc_free_d");
  const explain = ui === "bn" ? "Bengali" : "English";
  const script = ui === "bn" ? "Bengali script" : "simple Latin letters (romanization)";
  const target = lang.en + (STYLE[lang.code] ? ` (${STYLE[lang.code]})` : "");
  const system =
    `You are a warm, patient ${target} tutor for a learner who speaks ${explain}` + (ui === "bn" ? " (from Bangladesh). " : ". ") +
    `Learner level: ${LEVELS[ctx.level] || LEVELS.beginner}. ` +
    `Role-play scenario: ${scName} — ${scDesc}. Stay in the scenario and play the other person. ` +
    `Rules: "reply" is ONLY in the target language, 1–2 short sentences, and ends with a question or prompt so the learner keeps talking. ` +
    `"pron" is how "reply" sounds, written in ${script}. "meaning" is a natural ${explain} translation of "reply". ` +
    `If the learner wrote or spoke in another language instead of ${lang.en}, put the ${lang.en} way to say it in "better" and explain briefly in ${explain} in "fix". ` +
    `If the learner made mistakes (grammar, word choice, spelling), explain them kindly in simple ${explain} in "fix" (max 2 sentences) and give the corrected sentence in "better". ` +
    `If the learner was correct, "fix" and "better" are empty strings. "heard" is exactly what the learner said.`;

  async function ask(userParts: Turn["parts"], shownText?: string) {
    if (!ctx.apiKey) {
      toast.info(t("needKey"));
      ctx.goSettings();
      return;
    }
    setBusy(true);
    const turn: Turn = { role: "user", parts: userParts };
    const meIdx = shownText !== undefined ? msgs.length : -1;
    if (shownText !== undefined) setMsgs((m) => [...m, { who: "me", text: shownText }]);
    try {
      const r = await generateJSON<TutorReply>({
        key: ctx.apiKey,
        model: ctx.model || "gemini-2.5-flash",
        system,
        contents: [...hist, turn],
        schema: tutorSchema(explain, script),
      });
      // keep history light: store the heard text instead of the audio
      const userTurn: Turn = userParts.some((p) => "inlineData" in p) ? { role: "user", parts: [{ text: r.heard || "(audio)" }] } : turn;
      setHist((h) => [...h, userTurn, { role: "model", parts: [{ text: JSON.stringify(r) }] }]);
      setMsgs((m) => {
        const copy = [...m];
        if (meIdx >= 0 && copy[meIdx] && r.heard && copy[meIdx].text === "🎤 …") copy[meIdx] = { who: "me", text: r.heard };
        return [...copy, { who: "ai", r }];
      });
      if (autoSpeak) speak(r.reply, lang.speech, ctx.rate);
    } catch (e: any) {
      toast.error(e?.message || t("errGeneric"));
      if (meIdx >= 0) setMsgs((m) => m.slice(0, meIdx));
    } finally {
      setBusy(false);
    }
  }

  const start = () => ask([{ text: `(Start the conversation now with a short greeting for the scenario. The learner has not said anything yet, so "heard", "fix" and "better" are empty.)` }]);
  const send = () => {
    const t = input.trim();
    if (!t || busy) return;
    setInput("");
    ask([{ text: t }], t);
  };

  async function micTap() {
    if (busy) return;
    if (mic === "listen") { stopRef.current(); return; }
    if (mic === "rec") {
      setMic("idle");
      const blob = await recRef.current!.stop();
      recRef.current = null;
      if (blob.size < 1500) { toast.info(t("heardNothing")); return; }
      let audio: Blob = blob;
      try { audio = await toWav(blob); } catch { /* send the original recording */ }
      const data = await blobToBase64(audio);
      ask([{ inlineData: { mimeType: audio.type || "audio/webm", data } }, { text: "(The learner's message is this audio. Transcribe it into \"heard\".)" }], "🎤 …");
      return;
    }
    if (canRecognize()) {
      try {
        setMic("listen");
        const r = recognizeOnce(lang.speech);
        stopRef.current = r.stop;
        const text = await r.promise;
        setMic("idle");
        if (text) ask([{ text }], text);
        else toast.info(t("heardNothing"));
        return;
      } catch (e: any) {
        setMic("idle");
        if (e?.message === "not-allowed") { toast.error(t("allowMic")); return; }
        // fall through to recording
      }
    }
    try {
      recRef.current = await startRecorder();
      setMic("rec");
      toast(t("speakNow"));
    } catch {
      toast.error(t("micFail"));
    }
  }

  if (!ctx.apiKey) {
    return (
      <div className="rounded-3xl bg-secondary text-secondary-foreground p-6 space-y-3">
        <KeyRound size={32} />
        <h2 className="font-head text-2xl font-bold leading-tight">{t("keyNeededTitle")}</h2>
        <ol className="list-decimal pl-5 space-y-1 text-[16px]">
          <li>{t("keyStep1")}</li>
          <li>{t("keyStep2")}</li>
          <li>{t("keyStep3")}</li>
        </ol>
        <Button className="h-12 w-full text-base" onClick={ctx.goSettings}>{t("goSettings")}</Button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-2 overflow-x-auto no-bar -mx-4 px-4">
        {SCENARIOS.map((s) => (
          <button
            key={s}
            onClick={() => { setScene(s); onReset(); }}
            className={`flex-none h-10 px-4 rounded-full text-[15px] font-medium border ${
              scId === s ? "bg-foreground text-background border-foreground" : "border-border bg-card"
            }`}
          >
            {t(`sc_${s}` as "sc_free")}
          </button>
        ))}
      </div>

      {msgs.length === 0 && !busy && (
        <div className="rounded-3xl bg-primary text-primary-foreground p-6 space-y-2">
          <div className="font-head text-2xl font-bold leading-tight">{scName}</div>
          <p className="text-[16px] opacity-95">{t("tutorIntro", { desc: scDesc, lang: langName(lang, ui) })}</p>
          <Button onClick={start} className="h-12 w-full text-base bg-black text-white hover:bg-black/80 mt-2">{t("startChat")}</Button>
        </div>
      )}

      <div className="space-y-3">
        {msgs.map((m, k) =>
          m.who === "me" ? (
            <div key={k} className="flex justify-end">
              <div dir="auto" className="max-w-[85%] rounded-2xl rounded-br-sm bg-foreground text-background px-4 py-2 text-[17px]">{m.text}</div>
            </div>
          ) : (
            <div key={k} className="max-w-[92%] space-y-2">
              <div className="rounded-2xl rounded-bl-sm border-2 border-primary bg-card px-4 py-3">
                <div className="flex items-start gap-2">
                  <div dir={lang.rtl ? "rtl" : "ltr"} className={`${scriptClass(lang.code)} flex-1 text-[21px] leading-snug font-bold`}>{m.r!.reply}</div>
                  <button onClick={() => speak(m.r!.reply, lang.speech, ctx.rate)} className="w-10 h-10 -mr-2 grid place-items-center text-primary flex-none" aria-label={t("listen")}>
                    <Volume2 size={20} />
                  </button>
                </div>
                <div className="text-primary font-semibold text-[15px] mt-1">{m.r!.pron}</div>
                <div className="text-muted-foreground text-[15px]">{m.r!.meaning}</div>
              </div>
              {(m.r!.fix || m.r!.better) && (
                <div className="rounded-2xl bg-secondary text-secondary-foreground px-4 py-3 text-[15px] space-y-1">
                  <div className="font-bold">{t("correction")}</div>
                  {m.r!.better && (
                    <button onClick={() => speak(m.r!.better, lang.speech, ctx.rate)} className="flex items-center gap-2 text-left">
                      <span dir={lang.rtl ? "rtl" : "ltr"} className={`${scriptClass(lang.code)} text-[18px] font-bold`}>{m.r!.better}</span>
                      <Volume2 size={16} className="flex-none" />
                    </button>
                  )}
                  {m.r!.fix && <p>{m.r!.fix}</p>}
                </div>
              )}
            </div>
          )
        )}
        {busy && (
          <div className="flex items-center gap-2 text-muted-foreground"><Loader2 className="animate-spin" size={18} /> {t("thinking")}</div>
        )}
        <div ref={endRef} />
      </div>

      {msgs.length > 0 && (
        <div className="fixed bottom-16 inset-x-0 z-10 bg-background/95 backdrop-blur border-t pb-[env(safe-area-inset-bottom)]">
          <div className="max-w-2xl mx-auto px-3 py-2 flex items-end gap-2">
            <Button
              variant={mic === "idle" ? "outline" : "destructive"}
              className="h-12 w-12 p-0 flex-none"
              onClick={micTap}
              disabled={busy}
              aria-label={mic === "idle" ? t("speak") : t("stop")}
            >
              {mic === "idle" ? <Mic size={22} /> : mic === "listen" ? <Mic size={22} className="animate-pulse" /> : <Square size={20} />}
            </Button>
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
              placeholder={t("typePh", { lang: langName(lang, ui) })}
              rows={1}
              dir="auto"
              className="min-h-12 max-h-32 text-base resize-none"
            />
            <Button className="h-12 w-12 p-0 flex-none" onClick={send} disabled={busy || !input.trim()} aria-label={t("send")}>
              <Send size={20} />
            </Button>
          </div>
        </div>
      )}

      <div className="flex gap-2 pt-1">
        <Button variant="ghost" className="h-11" onClick={onReset}><RotateCcw size={16} className="mr-1" /> {t("newChat")}</Button>
        <Button variant="ghost" className="h-11" onClick={() => setAutoSpeak(!autoSpeak)} aria-pressed={autoSpeak}>
          <Volume2 size={16} className="mr-1" /> {t("autoRead", { v: autoSpeak ? t("on") : t("off") })}
        </Button>
      </div>
      {msgs.length > 0 && <div className="h-20" />}
    </div>
  );
}
