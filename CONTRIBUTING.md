# Contributing / অবদান রাখা

Thank you for helping Bengali speakers learn languages!
বাংলাভাষীদের ভাষা শেখাতে সাহায্য করার জন্য ধন্যবাদ!

## Ways to help / যেভাবে সাহায্য করতে পারেন

- **Fix a phrase or pronunciation:** edit `src/data.ts` (Bengali-script pronunciation, English meaning in `EN`, Latin romanization in `ROM`).
  **বাক্য বা উচ্চারণ ঠিক করা:** `src/data.ts` ফাইলটা বদলান।
- **Add an interface language:** copy the `en` block in `src/i18n.ts`, translate it, and add the code to `UI_LANGS`.
  **অ্যাপে নতুন ভাষা যোগ করা:** `src/i18n.ts`-এর `en` অংশটা কপি করে অনুবাদ করুন, তারপর `UI_LANGS`-এ যোগ করুন।
- **Add a built-in language:** add it to `LANGS` in `src/data.ts` with `builtIn: true`, and add a translation and pronunciation to every row in `R`.
  **তৈরি লেসনসহ নতুন ভাষা:** `LANGS`-এ যোগ করুন, আর `R`-এর প্রতিটা সারিতে অনুবাদ আর উচ্চারণ দিন।
- **Report a bug:** open an issue with your phone model and Android version.
  **ভুল জানাতে:** issue খুলুন, সাথে ফোনের মডেল আর Android ভার্সন লিখুন।

## Before you open a pull request / pull request দেওয়ার আগে

```bash
npm install
npx tsc -p tsconfig.app.json --noEmit   # type check
npm run build                           # must succeed
```

By contributing you agree that your work is released under the project's MIT License.
অবদান রাখলে আপনার কাজও এই প্রজেক্টের MIT লাইসেন্সের অধীনে প্রকাশিত হবে।
