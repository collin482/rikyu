# Rikyū

**[Download the Latest Signed Android APK](https://github.com/collin482/rikyu/releases/latest)**

**Rikyū** is a clean, 100% offline, zero-permission Android companion for brewing traditional Japanese (and Chinese jasmine) tea using orthodox tea-house ratios, temperatures, and timed steeps.

## Features

- **Hot Tea:** Sencha (Standard Asamushi/Fukamushi & High-Grade Jokyu), Gyokuro (Lighter Hibiki-an, Classic Japanese, and Kyoto Syrupy Shot), Genmaicha (Bancha & Sencha/Matcha-iri), Hojicha (Standard/Dark/Kaga Bocha & Light Roast), Matcha (Usucha & Koicha in a chawan), and Chinese Jasmine (Everyday Pot & Gongfu).
- **Cold Brew (Mizudashi):** Fridge-steeped ratios and steep windows for Sencha, Genmaicha, Hojicha, and Chinese Jasmine.
- **Flash-Iced (Kyūrei):** Strong hot concentrates poured straight over full ice for crisp iced tea in 2 minutes.
- **Live Leaf Math & Temporary Overrides:** Ships with three standard Japanese starter vessels (`Small kyusu · 150 mL`, `Everyday kyusu · 250 mL`, `Cold-brew bottle · 500 mL`) that you can freely rename, resize, add, or remove in **Settings**—plus temporary water-volume (`mL`) adjustments during any brew without overwriting your saved defaults.
- **Built-In Steep Timers & Visual Alert:** Tap-to-start wall-clock countdown timers on every steep step with a gentle completion chime, haptic tick, automatic keep-screen-on while steeping, and a configurable **Visual Pulse** (5 calm border & screen-rim glows that keep text fully readable even if your phone volume is muted).
- **Switchable Themes:** Toggle anytime between **OLED Black · Tokoname Clay** (`#000000`) and **Light · Warm Washi Paper**.
- **100% Offline & Zero Permissions:** Declares zero Android permissions (not even `INTERNET`), with no ads, no analytics, and no third-party dependencies.

## Installing on Android

1. Open the [**Latest Release**](https://github.com/collin482/rikyu/releases/latest) page on your Android phone and tap the `.apk` file to download it.
2. Tap the downloaded file and allow your browser/Files app to install unknown apps if prompted.
3. Launch **Rikyū**—customize your teapots and kettle presets anytime in **Settings**.

## Building from Source

```bash
# Run automated recipe and phone layout tests
npm install
npm test

# Build release APK (set KEYSTORE_FILE / KEYSTORE_PASSWORD / KEY_ALIAS / KEY_PASSWORD to sign)
gradle :app:assembleRelease
```

## License

Released under the [BSD Zero Clause License (0BSD)](LICENSE).
