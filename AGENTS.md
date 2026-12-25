# Rikyū — Project Guide for Coding Agents

**Rikyū** is a 100% offline, zero-permission, ad-free Android app for orthodox Japanese (and Chinese jasmine) tea brewing.

## Core Requirements

Do not break these without explicit confirmation:

1. **Orthodox Recipe Fidelity:** Never alter, "optimize," or invent shortcuts for the tea recipes. Keep exact Japanese tea-house (Ippodo), Japanese Tea Instructor (Nihoncha), Hibiki-an, and orthodox Chinese standards (`°F`, `g` rounded to 1 decimal place, `mL`, and exact `1 g per X mL` ratio math).
2. **Self-Explanatory Context & Explicit Labels:** Preserve plain-English explanations of what each method and strength tier tastes like and when to use it. Favor explicit text labels over cryptic icon-only controls.
3. **Zero Android Permissions & 100% Offline:** `AndroidManifest.xml` must never declare `INTERNET` or any other permission. No analytics, no ads, no remote fonts, no third-party libraries.
4. **Switchable Themes:** Support **OLED Black · Tokoname Clay** (`#000000`) and **Light · Warm Washi Paper** (`#f6f1e7`), keeping Android system bars synced via `RikyuNative.setThemeMode`.
5. **Kitchen-Friendly Steep Timers:** Built-in wall-clock countdown timers with gentle Web Audio chime, zero-permission haptic tick (`HapticFeedbackConstants`), zero-permission `FLAG_KEEP_SCREEN_ON` while a timer is active, and a configurable 5-breath **Visual Timer Alert** (steep-card border/background glow, never reducing text contrast/opacity, respecting `prefers-reduced-motion`).
6. **Volume-Based Vessel Guardrails:** Starter vessels use generic Japanese standards (`Small kyusu · 150 mL`, `Everyday kyusu · 250 mL`, `Cold-brew bottle · 500 mL`), and all recipe guardrails evaluate vessel capacity (`mL`) rather than hardcoded vessel IDs so custom user vessels work seamlessly while existing users' saved `localStorage` vessels are preserved.

## Architecture

- `app/src/main/assets/index.html` — complete UI, styling, persistence (`localStorage`), orthodox tea database, volume-based guardrails, ratio calculations, vessel/kettle Settings, Guide, wall-clock steep timers, and visual pulse alert.
- `app/src/main/assets/icon.png` — minimal red Tokoname kyusu *hanko* mark displayed in the home header.
- `app/src/main/java/app/rikyu/tea/MainActivity.java` — minimal Android `Activity` hosting a full-bleed `WebView` with Android 11+/15+ edge-to-edge inset handling, zero-permission `RikyuNative` bridge (`setKeepScreenOn`, `setThemeMode`, `hapticDone`), and hardware Back navigation.
- `app/src/main/AndroidManifest.xml` — zero-permission manifest (`singleTop`, `adjustResize`, `configChanges`).
- `app/src/main/res/` — adaptive launcher icon (`mipmap-anydpi-v26/ic_launcher*.xml` + `drawable-nodpi/ic_launcher_foreground.png`) and legacy `mipmap-*` PNGs of the red Tokoname kyusu *hanko* monoline emblem on pure `#000000` black.
- `app/build.gradle.kts` — standard Gradle build (`namespace = "app.rikyu.tea"`, `minSdk = 21`, `compileSdk = 35`, `targetSdk = 35`, zero external dependencies).
- `tests/verify.mjs` — Playwright end-to-end verification suite checking starter vessels, volume-based guardrails, every orthodox tea/vessel gram calculation, legacy saved-vessel preservation, temporary volume overrides, Settings persistence, theme switching, steep timer countdown + visual pulse alert + `setKeepScreenOn`, zero network requests, and phone layouts (`320px–480px`, `135%` font scale).
- `docs/ROADMAP.md` — living phased roadmap, Tea Library catalog tracker, anti-bloat guardrails, and decisions log for upcoming work (check **Current Status** here before starting roadmap work).
- `.github/workflows/build-apk.yml` — runs `npm test`, builds the signed release APK, enforces zero permissions via `aapt2 dump permissions`, verifies the signature via `apksigner verify`, and publishes signed APKs to GitHub Releases.

## Roadmap & Session Continuity

- Before starting work on upcoming features—or whenever the user asks where the project stands—read `docs/ROADMAP.md` and check its **Current Status** and **Decisions Log** first.
- Respect every **Review Gate** in `docs/ROADMAP.md` (do not jump ahead to coding a research batch before the user approves the verified recipes).
- Whenever a roadmap item, research batch, or milestone is completed (or a new design decision is made), proactively update `docs/ROADMAP.md` (check off completed items, refresh **Current Status**, log settled decisions, and append major milestones/releases to **Project Evolution**) so the user never has to remember to ask.

## Signing & Releases

- Release signing credentials live strictly outside the repository and are injected via environment variables (`KEYSTORE_FILE`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`) or GitHub Actions secrets.
- Never commit `.apk`, `.aab`, `.p12`, `.jks`, or `.keystore` files.
- Always increment `versionCode` for new releases so Android installs updates cleanly in place.

## Testing Expectations

For any change:
- Run `npm test` (Playwright against `app/src/main/assets/index.html`).
- Confirm `aapt2 dump permissions` reports zero permissions on the built APK.
- Avoid `el.select()` on numeric inputs (which triggers Android's floating Cut/Copy/Paste toolbar); use the clear-to-placeholder pattern on focus.
