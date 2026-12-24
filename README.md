# Rikyū

> **Try it live in your browser (also works on iPhone via Add to Home Screen):** [**collin482.github.io/rikyu →**](https://collin482.github.io/rikyu/)
>
> **Download for Android:** [**Get the Latest Signed APK →**](https://github.com/collin482/rikyu/releases/latest)

<p>
  <a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22app.rikyu.tea%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fcollin482%2Frikyu%22%2C%22author%22%3A%22collin482%22%2C%22name%22%3A%22Riky%C5%AB%22%7D">
    <img src="docs/obtainium-badge.svg" alt="Get it on Obtainium" height="48">
  </a>
</p>

**Rikyū** is a clean, 100% offline, zero-permission, ad-free companion for brewing traditional Japanese (and Chinese jasmine) tea using orthodox tea-house ratios, temperatures, and timed steeps.

> **Note — Personal Project Shared As-Is:** I built **Rikyū** for my own everyday kitchen use as a vibe-coded, AI-assisted project (built with Antigravity / Gemini). I'm sharing it publicly under the 0BSD license in case other tea drinkers find it handy, strictly **as-is**—I'm not a full-time app maintainer and generally won't be responding to bug reports or feature requests. Feel free to fork it and make it your own!

---

## Screenshots

<p align="center">
  <img src="docs/screen-grid-washi.png" alt="Rikyū Tea Grid in Light Warm Washi Paper theme" width="240" />
  &nbsp;
  <img src="docs/screen-brew-oled.png" alt="Rikyū Sencha Brew Sheet in OLED Black Tokoname Clay theme" width="240" />
  &nbsp;
  <img src="docs/screen-timer-washi.png" alt="Rikyū live steep countdown timer with Screen awake indicator" width="240" />
</p>

---

## Installing on Android, iPhone, or Desktop

### Android (Signed APK or Obtainium)
Because **Rikyū** is distributed directly from GitHub Releases rather than the Play Store:

1. Tap [**Get the Latest Signed APK →**](https://github.com/collin482/rikyu/releases/latest) on your Android phone (or tap the **Obtainium** button above for automatic updates).
2. Under **Assets**, tap the `Rikyu-v….apk` file to download it.
3. Open the downloaded file to install. If Android asks, allow your browser to **"Install unknown apps"** (a standard one-time Android prompt for apps outside the Play Store).
   - Future updates signed with the same release key install smoothly right on top without losing your saved vessels or settings.

### iPhone / iPad / Desktop (Offline Web App)
1. Open [**collin482.github.io/rikyu**](https://collin482.github.io/rikyu/) in Safari (or any modern browser).
2. On iPhone/iPad, tap **Share → Add to Home Screen** to install **Rikyū** with its red Tokoname kyusu icon and offline support.

---

## What It Does

- **Hot Tea:** Sencha (Standard Asamushi/Fukamushi & High-Grade Jokyu), Gyokuro (Lighter Hibiki-an, Classic Japanese, and Kyoto Syrupy Shot), Genmaicha (Bancha & Sencha/Matcha-iri), Hojicha (Standard/Dark/Kaga Bocha & Light Roast), Matcha (Usucha & Koicha in a chawan), and Chinese Jasmine (Everyday Pot & Gongfu).
- **Cold Brew (Mizudashi):** Fridge-steeped ratios and steep windows for Sencha, Genmaicha, Hojicha, and Chinese Jasmine, automatically scaled to any bottle or vessel size.
- **Flash-Iced (Kyūrei):** Strong hot concentrates poured straight over a glass packed full of ice for crisp iced tea in 2 minutes.
- **Live Leaf Math & Temporary Overrides:** Ships with three standard Japanese starter vessels (`Small kyusu · 150 mL`, `Everyday kyusu · 250 mL`, `Cold-brew bottle · 500 mL`) that you can freely rename, resize, add, or remove in **Settings**—plus temporary water-volume (`mL`) steppers during any brew without overwriting your saved defaults.
- **Built-In Steep Timers & Visual Alert:** Tap-to-start wall-clock countdown timers on every steep step with a gentle completion chime, haptic tick, automatic keep-screen-on while steeping, and a configurable **Visual Pulse** (5 calm steep-card glows that keep text fully readable even if your phone volume is muted).
- **Switchable Themes:** Toggle anytime between **OLED Black · Tokoname Clay** (`#000000`) and **Light · Warm Washi Paper** (`#f6f1e7`).
- **Kyusu & Kettle Guide:** Built-in reference covering Universal Kyusu Habits, the 10–15 °F cooling-transfer rule, editable kettle presets, and Everyday vs. Kyoto Strong explanations.

---

## Privacy, Security & Verification

- **Zero Android permissions:** `AndroidManifest.xml` declares **no permissions at all**—not even `INTERNET`. Android itself enforces offline-only operation, verified automatically on every build with `aapt2 dump permissions`.
- **No ads, no analytics, no trackers, no third-party libraries.**
- **Verify downloads:** Every GitHub Release includes a matching `.sha256` checksum file, and all official APKs are signed with the same release certificate:
  - **Signing certificate SHA-256 fingerprint:**
    `df095b368b22759bdc37843749138721d8aaabfdb2644629e7fe235a390cf176`

## Building From Source

Requires **JDK 17**, **Gradle 8.9**, and **Android SDK (API 35)**:

```bash
npm install
npx playwright install chromium
npm test
gradle :app:assembleDebug
```

## License

Released under the [0BSD (Zero-Clause BSD) License](LICENSE)—free to use, modify, and share with no attribution required.
