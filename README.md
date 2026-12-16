# Bhasha Shikhi (ভাষা শিখি)

**A free, open-source language-learning app for Bengali speakers.** Learn Malay, English, Arabic, Korean and Spanish with built-in lessons, and 18 more languages with AI. Practice speaking with an AI tutor that explains your mistakes in Bengali or English.

[বাংলায় পড়ুন → README.bn.md](README.bn.md) · **[Complete guide](docs/GUIDE.md)** · **[Download the APK](../../releases/latest)**

| | |
| --- | --- |
| **Platforms** | Android 8.0 (API 26) to Android 17 (API 37), and any modern browser (installable PWA) |
| **App languages** | বাংলা, English |
| **Built-in lessons** | Malay, English, Arabic, Korean, Spanish |
| **Taught with AI** | Bengali, Hindi, Urdu, Japanese, Chinese, French, German, Italian, Portuguese, Russian, Turkish, Persian, Indonesian, Thai, Vietnamese, Filipino, Nepali, Tamil |
| **AI** | Google Gemini via your own free Google AI Studio key |
| **License** | MIT, © Imran Shehzad Imi |

## Features

- **Learn:** 48 everyday phrases per built-in language in 6 groups (greetings, numbers, shopping, food, directions, everyday talk), each with pronunciation, meaning and a listen button. Works offline.
- **AI word packs:** type any topic ("phone repair", "market") and Gemini adds 10 new phrases, saved on the device.
- **Any language:** pick from 18 more languages and the app builds a 30-phrase starter course with AI.
- **Flashcards and quiz:** cards you don't know yet come first; quizzes work in reading or listening mode.
- **AI tutor:** role-play a phone shop, restaurant, airport, workplace or introduction. Type or speak; the tutor replies in the language you're learning, shows the meaning and pronunciation, and corrects your mistakes.
- **Private:** no accounts, no server. Your API key and progress stay on your device; the key is only sent to Google.

## Quick start

You need **Node.js 24+**.

```bash
npm install
npm run dev        # run in the browser
npm run build      # single-file web app in dist/
```

### Android app

You need **Android Studio Quail 3 (2026.1.3) or newer** (it includes JDK 21).

```bash
npm install
npm run build
npx cap sync android
npx cap open android
```

In Android Studio choose **Build → Generate App Bundles or APKs → Generate APKs**. The APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`.

### Automatic builds (GitHub Actions)

- **Android APK** (`.github/workflows/android.yml`) builds an APK on every push; download it from the run's *Artifacts*. When you publish a release (for example `v1.0.0`) on the Releases page, the APK is attached to it automatically.
- **Web app** (`.github/workflows/pages.yml`) publishes the browser version to GitHub Pages. Enable it once in **Settings → Pages → Source: GitHub Actions**.
- **Signed release APKs:** add the repository secrets `KEYSTORE_BASE64` (your `.jks` file as base64), `KEYSTORE_PASSWORD`, `KEY_ALIAS` and `KEY_PASSWORD`. Without them the workflow builds a debug APK.

## Getting a Gemini API key

1. Open https://aistudio.google.com/apikey and choose **Create API key**.
2. In the app, open **Settings**, paste the key and tap **Verify and save**. The app lists the models your key can use and picks a fast one.

## Compatibility notes

- The app runs inside Android System WebView and needs **WebView 84 or newer**. Android 8 and 9 can update WebView up to version 138 from the Play Store; if a phone has an older WebView, the app shows a page (in Bengali) with an update button.
- On Android 15 and later the app is drawn edge-to-edge; Capacitor 9 keeps content clear of the status and navigation bars.
- Voice input records audio, converts it to WAV and lets Gemini transcribe it, so it works even where the WebView has no speech recognition. Speech output uses the phone's own text-to-speech voices.

## Project layout

| Path | What it holds |
| --- | --- |
| `src/data.ts` | Built-in phrases, meanings (Bengali and English), pronunciation, language list |
| `src/i18n.ts` | All interface text in Bengali and English |
| `src/screens/` | Learn, Cards, Quiz, AI Tutor and Settings screens |
| `src/lib/gemini.ts` | Gemini API calls |
| `src/lib/speech.ts` | Text-to-speech, speech input and WAV conversion |
| `android/` | Android Studio project (Capacitor 9) |
| `docs/` | Store listing and repository description text in English and Bengali |

## Contributing

Corrections to phrases or pronunciation, new built-in languages and new interface languages are all welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE) © 2026 Imran Shehzad Imi (ইমরান শেহজাদ ইমি). You may use, modify and redistribute this app, including rebuilt versions, as long as the copyright notice and license text stay with it.
