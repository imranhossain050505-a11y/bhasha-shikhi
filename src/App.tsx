import { useEffect, useMemo, useState } from "react";
import { Toaster } from "sonner";
import { BookOpen, Layers, ListChecks, MessageCircle, Plus, Settings as Cog, X } from "lucide-react";
import { EXTRA_LANGS, LANGS, builtInItems, findLang, type Item, type Lang } from "./data";
import { makeT, type TFn, type UiLang } from "./i18n";
import { useStored } from "./lib/store";
import { setApiLang, type ModelInfo } from "./lib/gemini";
import { langName } from "./lib/show";
import Learn from "./screens/Learn";
import Cards from "./screens/Cards";
import Quiz from "./screens/Quiz";
import Tutor from "./screens/Tutor";
import Settings from "./screens/Settings";

export interface Ctx {
  ui: UiLang;
  setUi: (v: UiLang) => void;
  t: TFn;
  lang: Lang;
  items: Item[];
  custom: Item[];
  setCustom: (v: Item[] | ((p: Item[]) => Item[])) => void;
  known: string[];
  setKnown: (v: string[] | ((p: string[]) => string[])) => void;
  apiKey: string;
  setApiKey: (v: string) => void;
  model: string;
  setModel: (v: string) => void;
  models: ModelInfo[];
  setModels: (v: ModelInfo[]) => void;
  level: string;
  setLevel: (v: string) => void;
  rate: number;
  setRate: (v: number) => void;
  extras: string[];
  setExtras: (v: string[] | ((p: string[]) => string[])) => void;
  setLangCode: (v: string) => void;
  goSettings: () => void;
}

type TabId = "learn" | "cards" | "quiz" | "tutor" | "settings";

export default function App() {
  const [ui, setUi] = useStored<UiLang>("ui", "bn");
  const t = useMemo(() => makeT(ui), [ui]);
  const [langCode, setLangCode] = useStored<string>("lang", "ms");
  const [extras, setExtras] = useStored<string[]>("extras", []);
  const [tab, setTab] = useStored<TabId>("tab", "learn");
  const lang = findLang(langCode) || LANGS[0];
  const [custom, setCustom] = useStored<Item[]>(`custom_${lang.code}`, []);
  const [known, setKnown] = useStored<string[]>(`known_${lang.code}`, []);
  const [apiKey, setApiKey] = useStored("key", "");
  const [model, setModel] = useStored("model", "");
  const [models, setModels] = useStored<ModelInfo[]>("models", []);
  const [level, setLevel] = useStored("level", "beginner");
  const [rate, setRate] = useStored("rate", 0.85);
  const [tutorOpen, setTutorOpen] = useState(0);
  const [picker, setPicker] = useState(false);

  useEffect(() => {
    setApiLang(ui);
    document.documentElement.lang = ui;
    document.title = t("appName");
  }, [ui, t]);

  const items = useMemo(() => [...builtInItems(lang.code), ...custom], [lang.code, custom]);
  const ctx: Ctx = {
    ui, setUi, t, lang, items, custom, setCustom, known, setKnown, apiKey, setApiKey, model, setModel,
    models, setModels, level, setLevel, rate, setRate, extras, setExtras, setLangCode,
    goSettings: () => setTab("settings"),
  };
  const done = known.filter((id) => items.some((i) => i.id === id)).length;
  const pct = items.length ? Math.round((done / items.length) * 100) : 0;
  const shownLangs = [...LANGS, ...extras.map((c) => findLang(c)).filter((l): l is Lang => !!l)];
  const pickable = EXTRA_LANGS.filter((l) => !extras.includes(l.code) && !(ui === "bn" && l.code === "bn"));

  const tabs: { id: TabId; name: string; icon: typeof BookOpen }[] = [
    { id: "learn", name: t("tabLearn"), icon: BookOpen },
    { id: "cards", name: t("tabCards"), icon: Layers },
    { id: "quiz", name: t("tabQuiz"), icon: ListChecks },
    { id: "tutor", name: t("tabTutor"), icon: MessageCircle },
    { id: "settings", name: t("tabSettings"), icon: Cog },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="bg-primary text-primary-foreground pt-[max(env(safe-area-inset-top),12px)]">
        <div className="max-w-2xl mx-auto px-4 pb-3">
          <div className="flex items-end justify-between gap-3">
            <div>
              <h1 className="font-head text-[30px] leading-[1.05] font-extrabold tracking-tight">{t("appName")}</h1>
              <p className="text-sm opacity-90">{langName(lang, ui)} · {lang.native}</p>
            </div>
            <div className="text-right">
              <div className="font-head text-2xl font-extrabold leading-none">{pct}%</div>
              <div className="text-xs opacity-90">{t("learned")}</div>
            </div>
          </div>
          <nav className="mt-3 flex gap-2 overflow-x-auto no-bar -mx-4 px-4" aria-label={t("chooseLang")}>
            {shownLangs.map((l) => (
              <button
                key={l.code}
                onClick={() => setLangCode(l.code)}
                className={`flex-none rounded-full px-4 h-10 text-[15px] font-semibold border-2 transition-colors ${
                  l.code === lang.code
                    ? "bg-[#ffd6e0] text-black border-[#ffd6e0]"
                    : "border-white/50 text-primary-foreground hover:bg-white/10"
                }`}
              >
                {langName(l, ui)}
              </button>
            ))}
            <button
              onClick={() => setPicker(true)}
              className="flex-none rounded-full px-4 h-10 text-[15px] font-semibold border-2 border-dashed border-white/60 text-primary-foreground"
            >
              {t("moreLangs")}
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1 w-full max-w-2xl mx-auto px-4 pt-4 pb-28">
        {tab === "learn" && <Learn ctx={ctx} />}
        {tab === "cards" && <Cards ctx={ctx} />}
        {tab === "quiz" && <Quiz ctx={ctx} />}
        {tab === "tutor" && <Tutor key={lang.code + ui + tutorOpen} ctx={ctx} onReset={() => setTutorOpen((n) => n + 1)} />}
        {tab === "settings" && <Settings ctx={ctx} />}
      </main>

      <nav className="fixed bottom-0 inset-x-0 bg-black text-white pb-[env(safe-area-inset-bottom)] z-20" aria-label={t("menu")}>
        <div className="max-w-2xl mx-auto grid grid-cols-5">
          {tabs.map((tb) => {
            const Icon = tb.icon;
            const on = tb.id === tab;
            return (
              <button
                key={tb.id}
                onClick={() => setTab(tb.id)}
                className={`h-16 flex flex-col items-center justify-center gap-0.5 text-[12px] ${on ? "text-[#00d488]" : "text-white/70"}`}
                aria-current={on ? "page" : undefined}
              >
                <Icon size={22} strokeWidth={on ? 2.6 : 2} />
                {tb.name}
              </button>
            );
          })}
        </div>
      </nav>

      {picker && (
        <div className="fixed inset-0 z-30 bg-black/50 flex items-end sm:items-center justify-center" onClick={() => setPicker(false)}>
          <div
            role="dialog"
            aria-label={t("pickerTitle")}
            className="w-full max-w-lg max-h-[80vh] overflow-y-auto bg-background rounded-t-3xl sm:rounded-3xl p-5 pb-[max(env(safe-area-inset-bottom),20px)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 mb-1">
              <h2 className="font-head text-2xl font-bold leading-tight">{t("pickerTitle")}</h2>
              <button onClick={() => setPicker(false)} className="w-11 h-11 -mr-2 -mt-1 grid place-items-center" aria-label={t("close")}>
                <X size={22} />
              </button>
            </div>
            <p className="text-[15px] text-muted-foreground mb-4">{t("pickerDesc")}</p>
            <div className="grid grid-cols-2 gap-2">
              {pickable.map((l) => (
                <button
                  key={l.code}
                  onClick={() => {
                    setExtras((x) => [...x, l.code]);
                    setLangCode(l.code);
                    setTab("learn");
                    setPicker(false);
                  }}
                  className="min-h-[56px] rounded-xl border-2 bg-card px-3 py-2 text-left"
                >
                  <div className="font-semibold text-[16px] flex items-center gap-1"><Plus size={16} />{langName(l, ui)}</div>
                  <div className="text-sm text-muted-foreground">{l.native}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      <Toaster position="top-center" richColors />
    </div>
  );
}

