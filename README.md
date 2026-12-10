# Pocket Darija (`com.devfoxmy.pocketdarija`)

Offline Moroccan Darija phrasebook for tourists. UI in English, Español, Français, Português, Deutsch.

- `content/darija.json` — all phrases. Only `reviewed: true` goes into the Play release; drafts appear (with a badge) in the test APK.
- `tools/build-content.mjs` — builds `www/js/content.js` (`--prod` = reviewed only). Also lists audio files found in `www/audio/`.
- `www/audio/<phrase id>.m4a` — native recordings. A phrase without a file has no 🔊 button.
- `www/js/ads-config.js` — AdMob ids (TEST ids during development). The build copies APP_ID into Android.

## Pro content (plan B)
- `content/pro/phrases.json` (100 phrases, `pro: true`) and `content/pro/dialogues.json` (5 dialogues) are merged by `build-content.mjs`.
- Each topic's Pro phrases, and each dialogue, unlock with an **opt-in rewarded ad** (button "Unlock for free (short video)"). The unlock is saved on the phone (`unlocked` in localStorage), no account, no payment.
- Dialogue audio: `www/audio/<dialogue id>_<NN>.m4a` (Yassine or Loubna = tourist, Jawad = local).

## Build
`.github/workflows/android.yml` builds on every push. Branch `builds`: `app-debug.apk` (test, with drafts),
`app-unsigned.aab` and `app-release-signed.aab` (reviewed only; signed when secrets `PD_KEYSTORE_BASE64`, `PD_KEYSTORE_PASSWORD`, `PD_KEY_ALIAS` exist).

## V2 plan
- In-app purchase "Remove ads" at USD 1.99 (one-time, non-consumable), decided by Youssef. Needs Play Billing + Restore purchase.
- Word-of-the-day widget.
