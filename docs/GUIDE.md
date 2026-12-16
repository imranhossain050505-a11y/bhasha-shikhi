# Bhasha Shikhi: Complete Guide

[বাংলায় পড়ুন → GUIDE.bn.md](GUIDE.bn.md)

This guide covers everything from installing the app to building and publishing your own version.

- [Part 1: Using the app](#part-1-using-the-app)
  - [1. Install](#1-install)
  - [2. Get a free Gemini API key](#2-get-a-free-gemini-api-key)
  - [3. First-time setup](#3-first-time-setup)
  - [4. Learn](#4-learn)
  - [5. Cards](#5-cards)
  - [6. Quiz](#6-quiz)
  - [7. AI Tutor](#7-ai-tutor)
  - [8. Learning other languages with AI](#8-learning-other-languages-with-ai)
  - [9. Settings](#9-settings)
  - [10. Troubleshooting](#10-troubleshooting)
  - [11. Privacy](#11-privacy)
  - [12. FAQ](#12-faq)
- [Part 2: For developers](#part-2-for-developers)
  - [13. Requirements](#13-requirements)
  - [14. Run and build](#14-run-and-build)
  - [15. Build the Android APK](#15-build-the-android-apk)
  - [16. Automatic builds and releases](#16-automatic-builds-and-releases)
  - [17. Signing a release for Google Play](#17-signing-a-release-for-google-play)
  - [18. Changing the app](#18-changing-the-app)
  - [19. Rebuilding under your own name](#19-rebuilding-under-your-own-name)

---

## Part 1: Using the app

### 1. Install

**Android (APK):**

1. Open the repository's **Releases** page and download `bhasha-shikhi.apk` from the latest release.
2. Open the file on your phone. If Android asks, allow **Install unknown apps** for your browser or file manager.
3. Tap **Install**, then **Open**.

The app works on **Android 8.0 and newer** (up to Android 17).

**Browser (any phone or computer):**

1. Open the web version link in the repository's About box (`https://<username>.github.io/bhasha-shikhi/`).
2. In Chrome, open **⋮ → Add to Home screen** (or **Install app**) to use it like an app. It also works offline after the first visit.

### 2. Get a free Gemini API key

The built-in lessons, flashcards and quizzes work without a key. The **AI Tutor**, **AI word packs** and **other languages** need a free Google Gemini key.

1. Open **https://aistudio.google.com/apikey** and sign in with your Google account.
2. Tap **Create API key** and copy the key (it starts with `AIza`).
3. Keep the key private: anyone who has it can use your free quota.

### 3. First-time setup

1. Open the app and go to **Settings** (the last tab).
2. Under **App language**, choose **বাংলা** or **English**. Menus, meanings, pronunciation and AI explanations follow this choice.
3. Paste your key under **Gemini API key** and tap **Verify and save**. The app checks the key, lists the models you can use and picks a fast one.
4. Choose your **level**: Beginner, Intermediate or Advanced. The AI tutor adjusts how it talks to you.
5. Under the speech speed slider, check that each language says **Voice available**. If not, see [Troubleshooting](#10-troubleshooting).

Pick the language you want to learn from the green bar at the top: Malay, English, Arabic, Korean or Spanish, or **+ More languages**.

### 4. Learn

- Each built-in language has **48 phrases** in six groups: greetings, numbers, shopping, food, directions and everyday talk. Tap a group to filter.
- Every phrase shows the text, its pronunciation (in Bengali letters, or Latin letters in the English interface) and its meaning.
- Tap a phrase or the 🔊 button to hear it. Tap ✓ when you've learned it; your percentage at the top goes up.
- **New words with AI:** type any topic, such as "phone repair", "market" or "hospital", and tap **Create**. Gemini adds 10 new phrases under **My words**. They stay on your phone and work offline.

### 5. Cards

- Flashcards show the phrases you haven't marked as learned first.
- Tap the card to flip it. Tap **I know it ✓** to mark it learned, or **Show again** to see it later.
- **Reverse** switches between "meaning → language" and "language → meaning".
- **Start over** clears the learned marks for the current group.

### 6. Quiz

- 10 questions; pick the right meaning from four choices.
- **Listening mode** hides the text and only plays the audio, which is good practice for real conversations.
- 70% or more means you're ready for the next step.

### 7. AI Tutor

1. Pick a situation: **Free talk, Phone shop, Restaurant, Airport & directions, At work** or **Introduce yourself**.
2. Tap **Start the conversation**. The tutor greets you in the language you're learning.
3. Reply by typing, or tap the 🎤 microphone, speak, and tap it again to stop.
4. Each tutor message shows the reply, its pronunciation and its meaning. Tap 🔊 to hear it again.
5. If you made a mistake, a pink **Correction** box shows the correct sentence and a short explanation.
6. **Read aloud** plays every reply automatically; **New conversation** starts fresh.

Tips:

- Short answers are fine. The tutor always asks a question back so you keep talking.
- You can answer in Bengali or English when you're stuck; the tutor shows you how to say it.
- If the free limit runs out, choose a **Flash-Lite** model in Settings, or try again later.

### 8. Learning other languages with AI

1. Tap **+ More languages** in the top bar.
2. Choose from Bengali, Hindi, Urdu, Japanese, Chinese, French, German, Italian, Portuguese, Russian, Turkish, Persian, Indonesian, Thai, Vietnamese, Filipino, Nepali or Tamil.
3. Tap **Create starter lessons**. Gemini builds 30 phrases across the six groups.
4. Everything else (cards, quiz, tutor, AI word packs) works the same way.
5. To remove a language, go to **Settings → My learning languages** and tap it.

### 9. Settings

| Setting | What it does |
| --- | --- |
| App language | বাংলা or English for menus, meanings and explanations |
| Gemini API key | Your key; **Remove** deletes it from the phone |
| AI model | Which Gemini model to use; Flash is fast, Flash-Lite has a higher free limit |
| My level | How simple or natural the tutor's language is |
| My learning languages | AI-taught languages you added |
| Speech speed | How fast phrases are read aloud |
| Voices | Whether your phone has a voice for each language |
| Progress | Clears the learned marks for every language |

### 10. Troubleshooting

| Problem | What to do |
| --- | --- |
| A green page says **"একটা ছোট আপডেট লাগবে"** | Your phone's Android System WebView is too old. Tap the button, or open Play Store, search **Android System WebView** and tap **Update**. Update **Chrome** too. |
| No sound, or "No voice" in Settings | Open your phone's **Settings → Text-to-speech → Google Speech Services** (or tap **Download voices** in the app) and download that language. |
| The microphone doesn't work | Allow microphone access when asked, or in **Phone Settings → Apps → Bhasha Shikhi → Permissions**. In the browser version, open the site over `https://`. |
| "The API key isn't valid" | Copy the key again from aistudio.google.com/apikey, with no spaces, and tap **Verify and save**. |
| "Today's free limit is used up" | Wait a while, or pick a **Flash-Lite** model in Settings. |
| "Model not found" | Tap **Verify and save** again so the app refreshes the model list, then pick one. |
| "No internet connection" | The AI features need internet; lessons, cards and quizzes work offline. |
| Text is hidden behind the status bar | Update the app; Android 15+ edge-to-edge is handled from version 1.0.0. |

### 11. Privacy

- No account, no tracking and no ads.
- Your API key, progress and AI-created words are stored **only on your device**.
- When you use AI features, your messages (and voice recordings, if you use the mic) are sent **directly to Google's Gemini API** with your key, and to no other server.

### 12. FAQ

**Is it free?** Yes. The app is free and open source. Google's Gemini key is free within Google's daily limits.

**Does it work without internet?** Built-in lessons, words you've already created, cards and quizzes work offline. The AI tutor and creating new words need internet.

**Why is the pronunciation in Bengali letters?** So Bengali speakers can read it easily. Switch the app language to English to see Latin letters instead.

**Can I suggest a correction?** Yes. Open an issue or pull request on GitHub (see Part 2).

---

## Part 2: For developers

### 13. Requirements

- **Node.js 24** or newer
- **Android Studio Quail 3 (2026.1.3)** or newer for the Android app (it includes JDK 21 and the Android SDK)
- Git

### 14. Run and build

```bash
git clone https://github.com/<username>/bhasha-shikhi.git
cd bhasha-shikhi
npm install
npm run dev        # http://localhost:5173
npm run build      # dist/index.html, a single self-contained file
```

Type-check before committing:

```bash
npx tsc -p tsconfig.app.json --noEmit
```

### 15. Build the Android APK

```bash
npm run build
npx cap sync android
npx cap open android
```

In Android Studio: **Build → Generate App Bundles or APKs → Generate APKs**. Output: `android/app/build/outputs/apk/debug/app-debug.apk`.

From the command line instead:

```bash
cd android
./gradlew assembleDebug        # Windows: gradlew.bat assembleDebug
```

Key Android settings:

| Setting | Value | Where |
| --- | --- | --- |
| minSdk | 26 (Android 8.0) | `android/variables.gradle` |
| targetSdk / compileSdk | 37 (Android 17) | `android/variables.gradle` |
| Android Gradle Plugin | 9.3.0 | `android/build.gradle` |
| Minimum WebView | 84 | `capacitor.config.json` |
| Old-WebView page | `public/webview-update.html` | `capacitor.config.json → server.errorPath` |

### 16. Automatic builds and releases

Two GitHub Actions workflows are included:

- **`.github/workflows/android.yml`** builds an APK on every push and pull request. Download it from the workflow run's **Artifacts**.
- **`.github/workflows/pages.yml`** publishes the web version to GitHub Pages. Turn it on once: **Settings → Pages → Source: GitHub Actions**.

To publish a new version:

1. Open the repository's **Releases** page and choose **Draft a new release**.
2. Under **Choose a tag**, type a new tag such as `v1.1.0` and choose **Create new tag on publish**.
3. Write the title and notes, then choose **Publish release**.

The Android workflow then builds the APK (with versionName `1.1.0`) and attaches `bhasha-shikhi.apk` to that release within a few minutes.

### 17. Signing a release for Google Play

1. Create a keystore once (keep it and its passwords safe; losing it means you can't update the app on Play):
   ```bash
   keytool -genkey -v -keystore release.jks -alias bhasha -keyalg RSA -keysize 2048 -validity 10000
   ```
2. Encode it: `base64 -w0 release.jks` (Windows PowerShell: `[Convert]::ToBase64String([IO.File]::ReadAllBytes("release.jks"))`).
3. In the GitHub repository, open **Settings → Secrets and variables → Actions** and add `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS` and `KEY_PASSWORD`.
4. Publish a release. The workflow now builds a signed **release** APK.

Never commit the keystore or its passwords to the repository.

### 18. Changing the app

| To change | Edit |
| --- | --- |
| Built-in phrases, meanings, pronunciation | `src/data.ts` (`R`, `EN`, `ROM`) |
| Languages offered (built-in and AI) | `src/data.ts` (`LANGS`, `EXTRA_LANGS`) |
| Interface text, or add an interface language | `src/i18n.ts` |
| Tutor behaviour and prompt | `src/screens/Tutor.tsx` |
| Gemini requests and error messages | `src/lib/gemini.ts` |
| Speech, microphone, WAV conversion | `src/lib/speech.ts` |
| Colours and fonts | `src/index.css`, `index.html` |
| App icon | `public/icon-*.png` and `android/app/src/main/res/mipmap-*` |
| App name on the phone | `android/app/src/main/res/values*/strings.xml` |

After any change: `npm run build && npx cap sync android`, then rebuild the APK.

### 19. Rebuilding under your own name

The MIT License lets anyone use, change, rebuild and redistribute this app, including commercially. The one condition is that **the copyright notice "© 2026 Imran Shehzad Imi" and the LICENSE text stay with every copy**. If you publish your own version:

1. Change the app ID in `capacitor.config.json` and `android/app/build.gradle` (for example `com.yourname.bhasha`).
2. Change the app name in `src/i18n.ts` and `strings.xml`.
3. Keep the `LICENSE` file with its copyright line (this is required).
4. Mentioning in your README or About screen that your app is based on Bhasha Shikhi by Imran Shehzad Imi is appreciated.
