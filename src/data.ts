export type LangCode = string;

export interface Lang {
  code: LangCode;
  bn: string; // name in Bengali
  en: string; // name in English
  native: string;
  speech: string; // BCP-47 for speech
  rtl?: boolean;
  builtIn?: boolean; // has hand-written lessons; others are taught with AI
}

export const LANGS: Lang[] = [
  { code: "ms", bn: "মালয়", en: "Malay", native: "Bahasa Melayu", speech: "ms-MY", builtIn: true },
  { code: "en", bn: "ইংরেজি", en: "English", native: "English", speech: "en-US", builtIn: true },
  { code: "ar", bn: "আরবি", en: "Arabic", native: "العربية", speech: "ar-SA", rtl: true, builtIn: true },
  { code: "ko", bn: "কোরিয়ান", en: "Korean", native: "한국어", speech: "ko-KR", builtIn: true },
  { code: "es", bn: "স্প্যানিশ", en: "Spanish", native: "Español", speech: "es-ES", builtIn: true },
];

// Taught entirely with AI (starter lessons + tutor)
export const EXTRA_LANGS: Lang[] = [
  { code: "bn", bn: "বাংলা", en: "Bengali", native: "বাংলা", speech: "bn-BD" },
  { code: "hi", bn: "হিন্দি", en: "Hindi", native: "हिन्दी", speech: "hi-IN" },
  { code: "ur", bn: "উর্দু", en: "Urdu", native: "اردو", speech: "ur-PK", rtl: true },
  { code: "ja", bn: "জাপানি", en: "Japanese", native: "日本語", speech: "ja-JP" },
  { code: "zh", bn: "চীনা (ম্যান্ডারিন)", en: "Chinese (Mandarin)", native: "中文", speech: "zh-CN" },
  { code: "fr", bn: "ফরাসি", en: "French", native: "Français", speech: "fr-FR" },
  { code: "de", bn: "জার্মান", en: "German", native: "Deutsch", speech: "de-DE" },
  { code: "it", bn: "ইতালীয়", en: "Italian", native: "Italiano", speech: "it-IT" },
  { code: "pt", bn: "পর্তুগিজ", en: "Portuguese", native: "Português", speech: "pt-BR" },
  { code: "ru", bn: "রুশ", en: "Russian", native: "Русский", speech: "ru-RU" },
  { code: "tr", bn: "তুর্কি", en: "Turkish", native: "Türkçe", speech: "tr-TR" },
  { code: "fa", bn: "ফারসি", en: "Persian", native: "فارسی", speech: "fa-IR", rtl: true },
  { code: "id", bn: "ইন্দোনেশীয়", en: "Indonesian", native: "Bahasa Indonesia", speech: "id-ID" },
  { code: "th", bn: "থাই", en: "Thai", native: "ไทย", speech: "th-TH" },
  { code: "vi", bn: "ভিয়েতনামি", en: "Vietnamese", native: "Tiếng Việt", speech: "vi-VN" },
  { code: "tl", bn: "ফিলিপিনো", en: "Filipino", native: "Filipino", speech: "fil-PH" },
  { code: "ne", bn: "নেপালি", en: "Nepali", native: "नेपाली", speech: "ne-NP" },
  { code: "ta", bn: "তামিল", en: "Tamil", native: "தமிழ்", speech: "ta-IN" },
];

export const ALL_LANGS = [...LANGS, ...EXTRA_LANGS];
export const findLang = (code: string) => ALL_LANGS.find((l) => l.code === code);

export const CATEGORIES = ["greet", "num", "shop", "food", "travel", "daily"] as const;

// Each concept: [categoryId, Bengali meaning, { lang: [text, Bengali pronunciation] }]
type Row = [string, string, Record<"ms" | "en" | "ar" | "ko" | "es", [string, string]>];

const R: Row[] = [
  // শুভেচ্ছা
  ["greet", "হ্যালো", { ms: ["Helo", "হেলো"], en: ["Hello", "হ্যালো"], ar: ["مَرْحَبًا", "মারহাবান"], ko: ["안녕하세요", "আন্নিয়ং হাসেয়ো"], es: ["Hola", "ওলা"] }],
  ["greet", "শুভ সকাল", { ms: ["Selamat pagi", "সেলামাত পাগি"], en: ["Good morning", "গুড মর্নিং"], ar: ["صَبَاحُ الْخَيْر", "সাবাহুল খাইর"], ko: ["좋은 아침이에요", "চোউন আচিমিয়েয়ো"], es: ["Buenos días", "বুয়েনোস দিয়াস"] }],
  ["greet", "কেমন আছেন?", { ms: ["Apa khabar?", "আপা খাবার?"], en: ["How are you?", "হাউ আর ইউ?"], ar: ["كَيْفَ حَالُك؟", "কাইফা হালুক?"], ko: ["잘 지내세요?", "চাল জিনেসেয়ো?"], es: ["¿Cómo estás?", "কোমো এস্তাস?"] }],
  ["greet", "আমি ভালো আছি", { ms: ["Khabar baik", "খাবার বাইক"], en: ["I'm fine", "আইম ফাইন"], ar: ["أَنَا بِخَيْر", "আনা বিখাইর"], ko: ["잘 지내요", "চাল জিনেয়ো"], es: ["Estoy bien", "এস্তোই বিয়েন"] }],
  ["greet", "ধন্যবাদ", { ms: ["Terima kasih", "তেরিমা কাসিহ"], en: ["Thank you", "থ্যাংক ইউ"], ar: ["شُكْرًا", "শুকরান"], ko: ["감사합니다", "কামসাহামনিদা"], es: ["Gracias", "গ্রাসিয়াস"] }],
  ["greet", "দুঃখিত", { ms: ["Maaf", "মা-আফ"], en: ["Sorry", "সরি"], ar: ["آسِف", "আসিফ"], ko: ["죄송합니다", "চোয়েসোংহামনিদা"], es: ["Lo siento", "লো সিয়েন্তো"] }],
  ["greet", "আপনার নাম কী?", { ms: ["Siapa nama awak?", "সিয়াপা নামা আওয়াক?"], en: ["What's your name?", "হোয়াটস ইয়োর নেইম?"], ar: ["مَا اسْمُك؟", "মাসমুক?"], ko: ["이름이 뭐예요?", "ইরুমি মোয়েয়ো?"], es: ["¿Cómo te llamas?", "কোমো তে ইয়ামাস?"] }],
  ["greet", "আবার দেখা হবে", { ms: ["Jumpa lagi", "জুম্পা লাগি"], en: ["See you again", "সি ইউ অ্যাগেইন"], ar: ["إِلَى اللِّقَاء", "ইলাল লিকা"], ko: ["또 만나요", "তো মান্নায়ো"], es: ["Hasta luego", "আস্তা লুয়েগো"] }],
  // সংখ্যা
  ["num", "এক (১)", { ms: ["Satu", "সাতু"], en: ["One", "ওয়ান"], ar: ["وَاحِد", "ওয়াহিদ"], ko: ["일", "ইল"], es: ["Uno", "উনো"] }],
  ["num", "দুই (২)", { ms: ["Dua", "দুয়া"], en: ["Two", "টু"], ar: ["اِثْنَان", "ইসনান"], ko: ["이", "ই"], es: ["Dos", "দোস"] }],
  ["num", "তিন (৩)", { ms: ["Tiga", "তিগা"], en: ["Three", "থ্রি"], ar: ["ثَلَاثَة", "সালাসা"], ko: ["삼", "সাম"], es: ["Tres", "ত্রেস"] }],
  ["num", "চার (৪)", { ms: ["Empat", "এম্পাত"], en: ["Four", "ফোর"], ar: ["أَرْبَعَة", "আরবা'আ"], ko: ["사", "সা"], es: ["Cuatro", "কুয়াত্রো"] }],
  ["num", "পাঁচ (৫)", { ms: ["Lima", "লিমা"], en: ["Five", "ফাইভ"], ar: ["خَمْسَة", "খামসা"], ko: ["오", "ও"], es: ["Cinco", "সিনকো"] }],
  ["num", "দশ (১০)", { ms: ["Sepuluh", "সেপুলুহ"], en: ["Ten", "টেন"], ar: ["عَشَرَة", "আশারা"], ko: ["십", "শিপ"], es: ["Diez", "দিয়েস"] }],
  ["num", "একশো (১০০)", { ms: ["Seratus", "সেরাতুস"], en: ["One hundred", "ওয়ান হান্ড্রেড"], ar: ["مِئَة", "মিআ"], ko: ["백", "পেক"], es: ["Cien", "সিয়েন"] }],
  ["num", "এক হাজার (১০০০)", { ms: ["Seribu", "সেরিবু"], en: ["One thousand", "ওয়ান থাউজ্যান্ড"], ar: ["أَلْف", "আলফ"], ko: ["천", "ছন"], es: ["Mil", "মিল"] }],
  // দোকান
  ["shop", "এটার দাম কত?", { ms: ["Berapa harga ini?", "বেরাপা হারগা ইনি?"], en: ["How much is this?", "হাউ মাচ ইজ দিস?"], ar: ["بِكَمْ هٰذَا؟", "বিকাম হাযা?"], ko: ["이거 얼마예요?", "ইগো অলমায়েয়ো?"], es: ["¿Cuánto cuesta esto?", "কুয়ান্তো কুয়েস্তা এস্তো?"] }],
  ["shop", "খুব দামি", { ms: ["Mahal sangat", "মাহাল সাংগাত"], en: ["It's too expensive", "ইটস টু এক্সপেনসিভ"], ar: ["غَالٍ جِدًّا", "গালিন জিদ্দান"], ko: ["너무 비싸요", "নোমু বিস্সায়ো"], es: ["Es muy caro", "এস মুই কারো"] }],
  ["shop", "একটু কম করুন", { ms: ["Boleh kurang sikit?", "বোলেহ কুরাং সিকিত?"], en: ["Can you lower the price?", "ক্যান ইউ লোয়ার দ্য প্রাইস?"], ar: ["مُمْكِن تُخَفِّض السِّعْر؟", "মুমকিন তুখাফফিদ আস-সি'র?"], ko: ["좀 깎아 주세요", "চোম কাক্কা জুসেয়ো"], es: ["¿Me hace un descuento?", "মে আসে উন দেসকুয়েন্তো?"] }],
  ["shop", "আমি এটা কিনব", { ms: ["Saya nak beli ini", "সায়া নাক বেলি ইনি"], en: ["I'll buy this", "আইল বাই দিস"], ar: ["سَأَشْتَرِي هٰذَا", "সাআশতারি হাযা"], ko: ["이거 살게요", "ইগো সালগেয়ো"], es: ["Voy a comprar esto", "বোই আ কমপ্রার এস্তো"] }],
  ["shop", "আপনার কাছে চার্জার আছে?", { ms: ["Ada pengecas?", "আদা পেংগেচাস?"], en: ["Do you have a charger?", "ডু ইউ হ্যাভ আ চার্জার?"], ar: ["هَلْ عِنْدَكَ شَاحِن؟", "হাল ইনদাকা শাহিন?"], ko: ["충전기 있어요?", "ছুংজনগি ইস্সয়ো?"], es: ["¿Tiene un cargador?", "তিয়েনে উন কারগাদোর?"] }],
  ["shop", "মোবাইল ফোন", { ms: ["Telefon bimbit", "তেলেফোন বিমবিত"], en: ["Mobile phone", "মোবাইল ফোন"], ar: ["هَاتِف مَحْمُول", "হাতিফ মাহমুল"], ko: ["휴대폰", "হ্যুদেফোন"], es: ["Teléfono móvil", "তেলেফোনো মোবিল"] }],
  ["shop", "টাকা", { ms: ["Duit", "দুইত"], en: ["Money", "মানি"], ar: ["مَال", "মাল"], ko: ["돈", "তোন"], es: ["Dinero", "দিনেরো"] }],
  ["shop", "রসিদ দিন", { ms: ["Minta resit", "মিন্তা রেসিত"], en: ["Receipt, please", "রিসিট, প্লিজ"], ar: ["الإِيصَال مِنْ فَضْلِك", "আল-ঈসাল মিন ফাদলিক"], ko: ["영수증 주세요", "ইয়ংসুজুং জুসেয়ো"], es: ["El recibo, por favor", "এল রেসিবো, পোর ফাবোর"] }],
  // খাবার
  ["food", "পানি", { ms: ["Air", "আইর"], en: ["Water", "ওয়াটার"], ar: ["مَاء", "মা"], ko: ["물", "মুল"], es: ["Agua", "আগুয়া"] }],
  ["food", "ভাত", { ms: ["Nasi", "নাসি"], en: ["Rice", "রাইস"], ar: ["أَرُزّ", "আরুজ"], ko: ["밥", "পাপ"], es: ["Arroz", "আররোস"] }],
  ["food", "আমার ক্ষুধা লেগেছে", { ms: ["Saya lapar", "সায়া লাপার"], en: ["I'm hungry", "আইম হাংগ্রি"], ar: ["أَنَا جَائِع", "আনা জাইয়"], ko: ["배고파요", "পেগোপায়ো"], es: ["Tengo hambre", "তেংগো আমব্রে"] }],
  ["food", "খুব মজা", { ms: ["Sedap", "সেদাপ"], en: ["Delicious", "ডেলিশাস"], ar: ["لَذِيذ", "লাযীয"], ko: ["맛있어요", "মাশিস্সয়ো"], es: ["Delicioso", "দেলিসিওসো"] }],
  ["food", "মেন্যু দিন", { ms: ["Minta menu", "মিন্তা মেনু"], en: ["Menu, please", "মেনু, প্লিজ"], ar: ["الْقَائِمَة مِنْ فَضْلِك", "আল-কাইমা মিন ফাদলিক"], ko: ["메뉴 주세요", "মেন্যু জুসেয়ো"], es: ["El menú, por favor", "এল মেনু, পোর ফাবোর"] }],
  ["food", "বিল দিন", { ms: ["Minta bil", "মিন্তা বিল"], en: ["The bill, please", "দ্য বিল, প্লিজ"], ar: ["الْحِسَاب مِنْ فَضْلِك", "আল-হিসাব মিন ফাদলিক"], ko: ["계산서 주세요", "কেসানসো জুসেয়ো"], es: ["La cuenta, por favor", "লা কুয়েন্তা, পোর ফাবোর"] }],
  ["food", "ঝাল ছাড়া দিন", { ms: ["Tak nak pedas", "তাক নাক পেদাস"], en: ["Not spicy, please", "নট স্পাইসি, প্লিজ"], ar: ["بِدُون فِلْفِل حَارّ", "বিদুন ফিলফিল হার"], ko: ["안 맵게 해 주세요", "আন মেপকে হে জুসেয়ো"], es: ["Sin picante, por favor", "সিন পিকান্তে, পোর ফাবোর"] }],
  ["food", "মুরগি", { ms: ["Ayam", "আয়াম"], en: ["Chicken", "চিকেন"], ar: ["دَجَاج", "দাজাজ"], ko: ["닭고기", "তাকগোগি"], es: ["Pollo", "পোইয়ো"] }],
  // পথ ও ভ্রমণ
  ["travel", "…কোথায়?", { ms: ["Di mana…?", "দি মানা…?"], en: ["Where is…?", "হোয়্যার ইজ…?"], ar: ["أَيْنَ…؟", "আইনা…?"], ko: ["…어디예요?", "…অদিয়েয়ো?"], es: ["¿Dónde está…?", "দোন্দে এস্তা…?"] }],
  ["travel", "টয়লেট", { ms: ["Tandas", "তান্দাস"], en: ["Toilet", "টয়লেট"], ar: ["الْحَمَّام", "আল-হাম্মাম"], ko: ["화장실", "হোয়াজাংশিল"], es: ["El baño", "এল বানিয়ো"] }],
  ["travel", "বিমানবন্দর", { ms: ["Lapangan terbang", "লাপাংগান তেরবাং"], en: ["Airport", "এয়ারপোর্ট"], ar: ["الْمَطَار", "আল-মাতার"], ko: ["공항", "কোংহাং"], es: ["El aeropuerto", "এল আএরোপুয়ের্তো"] }],
  ["travel", "হোটেল", { ms: ["Hotel", "হোতেল"], en: ["Hotel", "হোটেল"], ar: ["فُنْدُق", "ফুনদুক"], ko: ["호텔", "হোতেল"], es: ["Hotel", "ওতেল"] }],
  ["travel", "বাম দিকে", { ms: ["Kiri", "কিরি"], en: ["Left", "লেফট"], ar: ["يَسَار", "ইয়াসার"], ko: ["왼쪽", "ওয়েনচোক"], es: ["Izquierda", "ইসকিয়ের্দা"] }],
  ["travel", "ডান দিকে", { ms: ["Kanan", "কানান"], en: ["Right", "রাইট"], ar: ["يَمِين", "ইয়ামীন"], ko: ["오른쪽", "ওরুনচোক"], es: ["Derecha", "দেরেচা"] }],
  ["travel", "সোজা", { ms: ["Terus", "তেরুস"], en: ["Straight ahead", "স্ট্রেইট আহেড"], ar: ["إِلَى الْأَمَام", "ইলাল আমাম"], ko: ["직진", "চিকজিন"], es: ["Todo recto", "তোদো রেক্তো"] }],
  ["travel", "এখানে থামুন", { ms: ["Berhenti di sini", "বেরহেন্তি দি সিনি"], en: ["Stop here", "স্টপ হিয়ার"], ar: ["قِفْ هُنَا", "কিফ হুনা"], ko: ["여기서 세워 주세요", "ইয়োগিসো সেওয়ো জুসেয়ো"], es: ["Pare aquí", "পারে আকি"] }],
  // প্রতিদিনের কথা
  ["daily", "হ্যাঁ", { ms: ["Ya", "ইয়া"], en: ["Yes", "ইয়েস"], ar: ["نَعَم", "না'আম"], ko: ["네", "নে"], es: ["Sí", "সি"] }],
  ["daily", "না", { ms: ["Tidak", "তিদাক"], en: ["No", "নো"], ar: ["لَا", "লা"], ko: ["아니요", "আনিয়ো"], es: ["No", "নো"] }],
  ["daily", "আমি বুঝতে পারছি না", { ms: ["Saya tak faham", "সায়া তাক ফাহাম"], en: ["I don't understand", "আই ডোন্ট আন্ডারস্ট্যান্ড"], ar: ["لَا أَفْهَم", "লা আফহাম"], ko: ["이해가 안 돼요", "ইহেগা আন দোয়েয়ো"], es: ["No entiendo", "নো এন্তিয়েন্দো"] }],
  ["daily", "আস্তে বলুন", { ms: ["Tolong cakap perlahan", "তোলং চাকাপ পেরলাহান"], en: ["Please speak slowly", "প্লিজ স্পিক স্লোলি"], ar: ["تَكَلَّمْ بِبُطْء مِنْ فَضْلِك", "তাকাল্লাম বিবুত' মিন ফাদলিক"], ko: ["천천히 말해 주세요", "ছনছনহি মালহে জুসেয়ো"], es: ["Más despacio, por favor", "মাস দেসপাসিও, পোর ফাবোর"] }],
  ["daily", "সাহায্য করুন!", { ms: ["Tolong!", "তোলং!"], en: ["Help!", "হেল্প!"], ar: ["سَاعِدْنِي!", "সাইদনী!"], ko: ["도와주세요!", "তোওয়াজুসেয়ো!"], es: ["¡Ayuda!", "আইউদা!"] }],
  ["daily", "আমি এখানে কাজ করি", { ms: ["Saya kerja di sini", "সায়া কেরজা দি সিনি"], en: ["I work here", "আই ওয়ার্ক হিয়ার"], ar: ["أَنَا أَعْمَلُ هُنَا", "আনা আ'মালু হুনা"], ko: ["저는 여기서 일해요", "চোনুন ইয়োগিসো ইলহেয়ো"], es: ["Trabajo aquí", "ত্রাবাহো আকি"] }],
  ["daily", "আজ", { ms: ["Hari ini", "হারি ইনি"], en: ["Today", "টুডে"], ar: ["الْيَوْم", "আল-ইয়াওম"], ko: ["오늘", "ওনুল"], es: ["Hoy", "ওই"] }],
  ["daily", "আগামীকাল", { ms: ["Esok", "এসোক"], en: ["Tomorrow", "টুমরো"], ar: ["غَدًا", "গাদান"], ko: ["내일", "নেইল"], es: ["Mañana", "মানিয়ানা"] }],
];

export interface Item {
  id: string;
  cat: string;
  text: string; // in the language being learned
  bn: string; // meaning in Bengali
  en?: string; // meaning in English
  pron: string; // pronunciation written in Bengali script
  rom?: string; // pronunciation in Latin letters (for non-Latin scripts)
}

// English meanings of the built-in phrases (same order as R)
const EN = [
  "Hello", "Good morning", "How are you?", "I'm fine", "Thank you", "Sorry", "What's your name?", "See you again",
  "One (1)", "Two (2)", "Three (3)", "Four (4)", "Five (5)", "Ten (10)", "One hundred (100)", "One thousand (1000)",
  "How much is this?", "It's too expensive", "Please lower the price", "I'll buy this", "Do you have a charger?", "Mobile phone", "Money", "Receipt, please",
  "Water", "Rice", "I'm hungry", "Delicious", "Menu, please", "The bill, please", "Not spicy, please", "Chicken",
  "Where is…?", "Toilet", "Airport", "Hotel", "Left", "Right", "Straight ahead", "Stop here",
  "Yes", "No", "I don't understand", "Please speak slowly", "Help!", "I work here", "Today", "Tomorrow",
];

// Latin-letter pronunciation for Arabic and Korean (same order as R)
const ROM: Record<string, string[]> = {
  ar: [
    "marhaban", "sabah al-khayr", "kayfa haluk?", "ana bikhayr", "shukran", "asif", "ma ismuk?", "ila al-liqa'",
    "wahid", "ithnan", "thalatha", "arba'a", "khamsa", "'ashara", "mi'a", "alf",
    "bikam hadha?", "ghalin jiddan", "mumkin tukhaffid as-si'r?", "sa'ashtari hadha", "hal 'indaka shahin?", "hatif mahmul", "mal", "al-isal min fadlik",
    "ma'", "aruzz", "ana ja'i'", "ladhidh", "al-qa'ima min fadlik", "al-hisab min fadlik", "bidun filfil harr", "dajaj",
    "ayna…?", "al-hammam", "al-matar", "funduq", "yasar", "yamin", "ila al-amam", "qif huna",
    "na'am", "la", "la afham", "takallam bibut' min fadlik", "sa'idni!", "ana a'malu huna", "al-yawm", "ghadan",
  ],
  ko: [
    "annyeonghaseyo", "joeun achimieyo", "jal jinaeseyo?", "jal jinaeyo", "gamsahamnida", "joesonghamnida", "ireumi mwoyeyo?", "tto mannayo",
    "il", "i", "sam", "sa", "o", "sip", "baek", "cheon",
    "igeo eolmayeyo?", "neomu bissayo", "jom kkakka juseyo", "igeo salgeyo", "chungjeongi isseoyo?", "hyudaepon", "don", "yeongsujeung juseyo",
    "mul", "bap", "baegopayo", "masisseoyo", "menyu juseyo", "gyesanseo juseyo", "an maepge hae juseyo", "dakgogi",
    "…eodiyeyo?", "hwajangsil", "gonghang", "hotel", "oenjjok", "oreunjjok", "jikjin", "yeogiseo sewo juseyo",
    "ne", "aniyo", "ihaega an dwaeyo", "cheoncheonhi malhae juseyo", "dowajuseyo!", "jeoneun yeogiseo ilhaeyo", "oneul", "naeil",
  ],
};

export function builtInItems(lang: LangCode): Item[] {
  const l = findLang(lang);
  if (!l?.builtIn) return [];
  const code = lang as "ms" | "en" | "ar" | "ko" | "es";
  return R.map(([cat, bn, t], i) => ({
    id: `b${i}`,
    cat,
    bn,
    en: EN[i],
    text: t[code][0],
    pron: t[code][1],
    rom: ROM[code]?.[i],
  }));
}

export const SCENARIOS = ["free", "shop", "food", "travel", "work", "intro"] as const;
