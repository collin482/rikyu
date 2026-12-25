# Rikyū — Product Roadmap & Progress Tracker

## Current Status

- **Active Phase:** Phase 1 — Orthodox Tea Research & Fact-Checking
- **Up Next:** Batch 1A audit dossier (Fact-checking the original 6 teas against Tier-1 sources)
- **Next Gate:** Collin reviews and approves Batch 1A audit findings before moving to Batch 1B
- **Last Updated:** 2026-12-25

---

## How to Pick This Back Up (Even a Month From Now)

You don’t need to memorize any workflow—just follow these three simple steps whenever you come back to Rikyū (on your PC or on your phone):

1. **Start a session:** Open Antigravity and say:
   > *"Check `docs/ROADMAP.md` and tell me where we left off / let's do the next item."*
   *(Antigravity reads this file directly from the project, so you don’t even have to open it yourself.)*
2. **Pause at Review Gates:** Each research batch and major phase ends with a **Review Gate** so you can read and approve the recipes or plan before any code changes happen.
3. **Wrap up a session:** Before closing out, say:
   > *"Update `docs/ROADMAP.md` with what we finished and what’s next."*
   *(Antigravity is also instructed in `AGENTS.md` to proactively keep this file updated as milestones finish, and on PC to sync changes to Google Drive if connected.)*

---

## Guiding Principles (Anti-Bloat Guardrails)

Every addition in this roadmap must preserve what makes Rikyū special:

1. **Discerning Consumer, Not Tea Encyclopedia:** Aimed at a thoughtful Western tea drinker who wants canonical, authentic brewing instructions—not an exhaustive cultivar database.
2. **Strict Method Restraint:** Keep only **1–2 methods per tea** (3 max only when truly essential, as with Gyokuro). Avoid niche sub-variants that add cognitive load without changing how you actually brew.
3. **Calm, Uncluttered Home Screen ("My Shelf"):** The Brew home screen remains fast, spacious, and focused on the user's own daily shelf (defaulting to the original 6 teas). The Tea Library must be easy to discover, yet never intrude on everyday brewing or cause accidental taps.
4. **Uniform Primary-Source Rigor Across Every Tea:** Every tea in the app—including the original 6—must be triangulated against **2–3 independent Tier-1 Japanese, Chinese, or Taiwanese sources** (including primary-language guides where possible)—never generic Western tea blogs.
5. **Preserve All Core Invariants:** 100% offline, zero Android permissions, zero third-party dependencies, `°F` / `g` (1 decimal) / `mL`, volume-based vessel guardrails, OLED & Warm Washi themes, and plain-English labels.

---

## Phased Plan & Checklist

### Phase 0: Strategy & Planning
- [x] Define expansion strategy: Canonical Tea Library first, Custom Tea Recipes in Settings later
- [x] Lock initial Library scope (Japanese additions + caffeine-free staples + Chinese & Taiwanese teas)
- [x] Align on **"My Shelf" + Tea Library** UX model to protect Home screen calm
- [x] Set up lightweight progress tracking (`docs/ROADMAP.md`) and link it in `AGENTS.md`

---

### Phase 1: Orthodox Tea Research & Fact-Checking
**Deliverable:** `docs/tea-library-research.md` — a cited master reference with a triangulation table for every tea in Rikyū (both the original 6 and all new Library teas): exact `g / 100 mL` ratio, temperature (`°F`), fact-checked static verbal water-prep instructions for all 4 Kettle Modes (`Exact-Degree Low-Temp`, `Variable Temp 160 °F Min`, `Preset 175 °F Min`, `Boil-Only 212 °F`), rinse rule, steep progression, vessel guardrails, cold-brew / flash-iced viability, plain-English leaf ID cues, and search aliases.

- [ ] **Batch 1A — Audit & Fact-Check the Original 6 Teas**
  - [ ] Re-verify all 6 existing recipes (Hot, Cold Brew, and Flash-Iced): **Sencha, Gyokuro, Genmaicha, Hojicha, Matcha, and Chinese Jasmine** against Tier-1 Japanese & Chinese primary sources (Nihoncha Instructor Association, Ippodo JP/EN, Hibiki-an, Marukyu Koyamaen, and primary Chinese jasmine guides)
  - [ ] Confirm every ratio, temperature, steep time, prep instruction, and guardrail—flagging any discrepancy or edge case clearly (no silent changes to existing recipes)
  - [ ] Audit all 6 existing teas against the **4 Static Verbal Kettle Modes** principles: verify clean, single-track, human-written, fact-checked verbal water-prep wording for `Exact-Degree (Low-Temp)`, `Variable Temp (160 °F Min · 1° or 5° steps)`, `Preset Kettle (175 °F Min · Breville / Chefman RJ11-17-CTI)`, and `Boil-Only (212 °F)`—ensuring zero lookup tables, zero dynamic rewriting, zero mid-sentence "or if your kettle..." branches, and no hardware-specific assumptions leaking across modes
  - [ ] **Review Gate:** Collin reviews & approves Batch 1A audit findings (and explicitly approves any tweaks, if any are warranted)
- [ ] **Batch 1B — Japanese Additions & Caffeine-Free Staples**
  - [ ] Research & triangulate: Kabusecha, Kukicha / Karigane, Bancha / Kyobancha, Konacha, Wakocha, Mugicha, Sobacha *(evaluate whether Kamairicha earns a slot or stays out to keep scope lean)*
  - [ ] Verify against Tier-1 Japanese sources (Nihoncha Instructor Association, Ippodo JP/EN, Hibiki-an, Marukyu Koyamaen, Shizuoka/Uji references)
  - [ ] **Review Gate:** Collin reviews & approves Batch 1B dossier
- [ ] **Batch 1C — Chinese Greens, Whites & Blacks (Red Teas)**
  - [ ] Research & triangulate: Longjing (Dragonwell), Delicate Bud Green (Biluochun / Maofeng), White Tea (Silver Needle, White Peony, Aged White), Chinese Black/Red Tea (Dianhong, Keemun, Jin Jun Mei, Lapsang Souchong)
  - [ ] Verify against Tier-1 Chinese/Taiwanese sources (Chinese-language primary guides, Seven Cups, Teavivre, Yunnan Sourcing, GB/T baseline cross-check, Western-myth red-flag check)
  - [ ] **Review Gate:** Collin reviews & approves Batch 1C dossier
- [ ] **Batch 1D — Chinese & Taiwanese Oolongs + Pu-erh**
  - [ ] Research & triangulate: Rolled Light / High-Mountain Oolong (Tieguanyin, Taiwanese Alishan / Dong Ding / Jin Xuan), Strip / Roasted Oolong (Wuyi Rock / Da Hong Pao, Phoenix Dancong), Sheng (Raw) Pu-erh, Shou (Ripe) Pu-erh
  - [ ] Verify against Tier-1 Chinese/Taiwanese sources (TRES / Taiwan Tea Research & Extension Station, Floating Leaves, White2Tea, Yunnan Sourcing, primary Chinese/Taiwanese brewing references)
  - [ ] **Review Gate:** Collin reviews & approves Batch 1D dossier

---

### Phase 2: Tea Library & "My Shelf" Implementation
**Goal:** Ship the full canonical Tea Library while keeping the Home screen as calm as v1.

- [ ] **Data & Schema Refactor (Offline, Zero-Dependency)**
  - [ ] Unify tea schema across Hot, Cold Brew, and Flash-Iced so built-in Library teas and future Custom teas share one format
  - [ ] Add first-class schema support for:
    - `origin` / `family` tags and `aliases[]` (for offline English/romaji/pinyin search)
    - Optional **`rinse`** / awakening step (*Xi Cha*) for rolled oolongs & compressed Pu-erh (alongside explicit **Never Rinse** guardrails where appropriate)
    - Compact **Gongfu multi-steep** progression (e.g., Steeps 1–4 + interactive `Steep 5+ (+5s/+10s)` stepper card so 8-steep teas don't bloat the screen)
    - Curated mode availability (only include Cold Brew / Flash-Iced where orthodox—e.g., Mugicha, Taiwanese Oolong, Longjing, White Peony; not Pu-erh)
  - [ ] Apply any approved Batch 1A refinements to the original 6 teas
  - [ ] Preserve backward compatibility with existing users' `localStorage` (`rikyu.v1.state`)
- [ ] **"My Shelf" + Tea Library UX**
  - [ ] Keep Brew Home showing only pinned **"My Shelf"** teas (defaulting to the original 6 teas for new and upgraded users)
  - [ ] Add a calm, unmistakable entry point to the **Tea Library** at the bottom of the Brew screen (below the shelf tiles—never in the way of morning muscle memory, never hard to find)
  - [ ] Build the Tea Library screen: Origin/Family grouping, instant offline alias search (e.g., `"Dragonwell"` → Longjing, `"Iron Goddess"` → Tieguanyin, `"Barley"` → Mugicha), one-tap **Pin to Shelf / Remove from Shelf**, and direct **Brew Now** without forcing a pin
  - [ ] Ensure Android hardware Back button (`__handleBack`) navigates cleanly out of Library and Detail screens
- [ ] **Four Static Verbal Kettle Modes in Settings (Single-Track, Zero Lookup Tables, Zero Dynamic Guessing)**
  - [ ] Add a **Kettle Type** selector in Settings so every Brew Sheet shows one clean, single-track, human-written verbal water instruction with zero mid-sentence "or if..." branches:
    - **Exact-Degree Kettle (Low-Temp · down to 125–140 °F):** Direct exact-degree verbal instructions on every tea including Gyokuro (e.g., Fellow Stagg, OXO, Bonavita).
    - **Variable-Temp Kettle (`160 °F` Min · 1° or 5° steps):** Identical to Exact-Degree on 20 of 21 teas (`160–212 °F` on clean 5 °F steps), with dedicated single-track verbal cooling instructions from `160 °F` on Gyokuro (e.g., Costco Chefman Digital `RJ11-18-CTI`, Cuisinart `160 °F`-min).
    - **Preset Kettle (`175 °F` Min · e.g., Breville & Chefman `RJ11-17-CTI` — `175, 185, 195, 200, 212 °F`):** Direct verbal instructions right on the Brew Sheet; exact presets match ~17–18 of 21 teas natively, with hand-written cooling instructions on the ~3–4 cool-water teas below `175 °F` (preserved automatically for upgrading existing users).
    - **Boil-Only Kettle (`212 °F`):** Direct, hand-written orthodox Japanese *yuzamashi* (cup-transfer) verbal cooling sentences right on the Brew Sheet for each of the 5 sub-boiling temperature bands.
  - [ ] Keep every kettle-mode sentence strictly human-written and fact-checked (never dynamically computed or formula-assembled on the fly)
- [ ] **Guide & Vessel Updates**
  - [ ] Expand the **Guide** tab with a concise, plain-English **Chinese & Gongfu Essentials** section (Everyday Pot vs. Gongfu, When to Rinse vs. Never Rinse, Gaiwan sizing)
  - [ ] Mention Gaiwan (100–120 mL) as a natural custom vessel option in Settings helper text
- [ ] **Verification & Release**
  - [ ] Expand `tests/verify.mjs` to validate every Library tea's gram math, vessel guardrails, rinse step, multi-steep timers, all 4 Kettle Modes + legacy preset preservation, shelf pinning persistence, alias search, zero network requests, and `320px–480px` + `135%` font scale layouts
  - [ ] Run `npm test` and verify APK build with zero permissions (`aapt2 dump permissions`)
  - [ ] Update `README.md`, screenshots, and release notes for the new release

---

### Phase 3: Custom Tea Recipes in Settings (Future)
**Goal:** Give advanced users an escape hatch for rare teas or personal tweaks—built directly on Phase 2's unified schema.

- [ ] Add **Manage Custom Teas** section in Settings
- [ ] Support **Create New Custom Tea** (Name, optional origin/note, ratio `g / 100 mL`, temp `°F`, optional rinse, 1–5 timed steeps, optional vessel max guardrail)
- [ ] Support **Duplicate & Tweak a Library Tea** so users rarely have to start from scratch
- [ ] Store custom teas in `localStorage` and surface them seamlessly on "My Shelf" and in the Library under a *Custom* group
- [ ] Add offline **Export / Import Backup (JSON copy/paste or file)** in Settings so users don't lose custom recipes and vessels when switching phones
- [ ] Add Playwright end-to-end tests covering custom recipe creation, editing, deletion, math, and persistence

---

## Planned Tea Library Catalog Tracker

| Origin / Family | Tea | Status | Notes |
|---|---|---|---|
| **Japanese · Green** | Sencha (煎茶) | In App · Audit (1A) | Standard (Asamushi/Fukamushi) & High-Grade (Jokyu) |
| **Japanese · Green** | Gyokuro (玉露) | In App · Audit (1A) | Styles A, B, C (small pots) |
| **Japanese · Green** | Matcha (抹茶) | In App · Audit (1A) | Usucha & Koicha (chawan) |
| **Japanese · Green** | Kabusecha (かぶせ茶) | Planned (1B) | Shaded 1–2 weeks; bridge between Sencha & Gyokuro |
| **Japanese · Green** | Kukicha / Karigane (茎茶・雁ヶ音) | Planned (1B) | Stem/twig tea; sweet, low astringency |
| **Japanese · Green** | Konacha (粉茶) | Planned (1B) | Sushi-bar tea dust; very fast steep |
| **Japanese · Blended/Roasted** | Genmaicha (玄米茶) | In App · Audit (1A) | Bancha base & Sencha/Matcha-iri |
| **Japanese · Blended/Roasted** | Hojicha (焙じ茶) | In App · Audit (1A) | Standard/Dark/Kaga Bocha & Light Roast |
| **Japanese · Blended/Roasted** | Bancha / Kyobancha (番茶・京番茶) | Planned (1B) | Everyday coarse leaf & Kyoto smoky-roasted bancha |
| **Japanese · Black** | Wakocha (和紅茶) | Planned (1B) | Gentle Japanese black tea |
| **Japanese · Caffeine-Free** | Mugicha (麦茶) | Planned (1B) | Roasted barley (iconic cold brew + hot option) |
| **Japanese · Caffeine-Free** | Sobacha (そば茶) | Planned (1B) | Roasted buckwheat (hot & cold) |
| **Chinese · Scented** | Chinese Jasmine (茉莉花茶) | In App · Audit (1A) | Everyday Pot & Gongfu; never rinse |
| **Chinese · Green** | Longjing / Dragonwell (龙井) | Planned (1C) | Pan-fired flat green; never rinse |
| **Chinese · Green** | Biluochun / Bud Green (碧螺春) | Planned (1C) | Delicate curly buds; gentle temp / pour tip |
| **Chinese · White** | Silver Needle & White Peony (白茶) | Planned (1C) | Fresh buds/leaves vs. Aged White (*Shoumei*) |
| **Chinese · Black (Red)** | Chinese Black / Hongcha (红茶) | Planned (1C) | Dianhong, Keemun, Jin Jun Mei, Lapsang Souchong |
| **Chinese/Taiwanese · Oolong** | Rolled Light / High-Mountain Oolong | Planned (1D) | Tieguanyin, Taiwanese Alishan, Dong Ding, Jin Xuan |
| **Chinese · Oolong** | Strip / Roasted Oolong | Planned (1D) | Wuyi Rock (*Da Hong Pao*), Phoenix *Dancong* |
| **Chinese · Pu-erh** | Sheng (Raw) Pu-erh (生普) | Planned (1D) | Young vs. aged; quick rinse + flash steeps |
| **Chinese · Pu-erh** | Shou (Ripe) Pu-erh (熟普) | Planned (1D) | Boiling water; quick rinse + forgiving multi-steeps |

*(Scope may adjust slightly during Phase 1 research if two entries turn out to share identical brewing parameters or if one clearly warrants splitting.)*

---

## Project Evolution (Story So Far)

*Historical narrative only—append a new entry whenever a major phase or release ships. Canonical brewing parameters live strictly in the verified recipe reference, never in historical notes.*

- **Origin — From a Failed Shortcut to Strict Orthodoxy (Pre-v1.0):**
  - *The Spark & North Star:* Rikyū began after a non-orthodox single-steep hojicha shortcut turned out harsh and astringent—and after catching how quickly improvised cooling/water tweaks drift away from real tea practice. Testing the actual orthodox Japanese method immediately recreated genuine Kyoto tea-house flavor, cementing Rikyū’s permanent **North Star**: follow documented regional tea-house standards strictly, never invent shortcuts or kitchen-chemistry workarounds, and push back whenever convenience collides with authentic technique.
  - *Canonical Sources Anchored:* Everyday Japanese standards were anchored to Japan’s **MAFF** (*Cha no Irekata Manual*), **MEXT**, **Zennoh** (*Shizuoka Tea Chamber* / *Cha no Daijiten*), **Shizuoka Prefecture**, and the **Japanese Tea Instructor Association (Nihoncha)**; Kyoto Strong & specialty baselines to **Ippodo Tea**, **Hibiki-an**, **Maruhachi Seichajo**, **Wakiseicha**, **Hokodo**, **Fujita Chaen**, and **Minocamo Chaho**; cold brew (*mizudashi*) to **Lupicia** and **Hario**; plus orthodox Chinese green-base jasmine standards (everyday pot & gongfu, never rinse).
  - *From Decaying Notes to an App:* Grew out of a ten-year trail of lost Kyoto paper brewing cards and messy phone notes (beginning with a 250 mL red kyusu bought near Shibuya Crossing in 2016). Rebuilding the guide audited out bad scraped recipes and forced a readability pivot—replacing cramped inline slash tables with clean vertical layout and plain-English tasting notes. Turning that static reference into **Rikyū** unlocked dynamic `mL` volume overrides with live ratio math, while explicitly rejecting icon-only “mystery” UI in favor of clear, legible text labels.
- **2026-12-23 — Public Release & Polish (v1.0 → v1.0.5):** Shipped as a 100% offline, zero-permission, 0BSD open-source Android app (signed APK + Obtainium auto-updates) and live GitHub Pages iPhone/web PWA. Key evolutions from the initial spec: switchable **OLED Black · Tokoname Clay** and **Light · Warm Washi Paper** themes, custom red Tokoname kyusu *hanko* icon, wall-clock steep timers with gentle chime + haptic + 5-breath steep-card visual pulse alert, and generalized starter vessels (`150 mL`, `250 mL`, `500 mL`) with volume-based guardrails so anyone can use their own pots without losing existing saved vessels.
- **2026-12-24 — Scope Expansion: The Orthodox Tea Library Pivot:** Sparked by UX feedback from Collin's sister: rather than staying limited to Collin's original 6 teas (or forcing users to build recipes from scratch), expand Rikyū into a rigorously fact-checked **Tea Library** of common Japanese, Chinese, and Taiwanese teas (plus Japanese caffeine-free staples Mugicha & Sobacha), paired with a calm **"My Shelf"** home screen so daily brewing stays uncluttered—while auditing the original 6 teas under the exact same primary-source standard and deferring Custom Recipes in Settings to Phase 3.

---

## Decisions Log

- **2026-12-24 — Library Before Custom Recipes:** Prioritize a curated, fact-checked Library first; defer Custom Tea Recipes in Settings to Phase 3 on the same underlying schema.
- **2026-12-24 — Include Taiwanese Oolongs & Japanese Caffeine-Free Staples:** Confirmed inclusion of Taiwanese High-Mountain/Dong Ding oolongs alongside Chinese oolongs, plus Mugicha and Sobacha as Japanese caffeine-free staples.
- **2026-12-24 — Protect Home Screen Calm ("My Shelf" + Library):** Home screen remains a calm, pinned "My Shelf" defaulting to the original 6 teas. The Tea Library entry lives cleanly below the shelf tiles (not as an intrusive 4th bottom tab) so users don't accidentally land there during daily brewing, while still discovering it naturally.
- **2026-12-24 — Method Restraint:** Cap each tea at 1–2 practical methods (matching the original 6 teas) so the app stays accessible to discerning Western tea drinkers rather than becoming an overwhelming encyclopedia.
- **2026-12-24 — Lightweight Progress Tracking:** Track phases, review gates, and decisions in `docs/ROADMAP.md` (which is ignored by `build-apk.yml` and `deploy-pages.yml`, so doc updates never trigger unnecessary CI builds).
- **2026-12-24 — Audit Original 6 Teas Under the Same Standard (Batch 1A):** Subject Sencha, Gyokuro, Genmaicha, Hojicha, Matcha, and Chinese Jasmine (Hot, Cold Brew, and Flash-Iced) to the exact same Tier-1 primary-source fact-checking rigor as all new teas, so the entire catalog rests on one uniform standard.
- **2026-12-25 — Four Static Verbal Kettle Modes (Single-Track, Zero Lookup Tables, Zero Dynamic Rewriting):** Keep Rikyū a personal utility first with direct, single-track verbal water instructions right on every Brew Sheet—no lookup tables to scan, no dynamic on-the-fly formula guessing, and no mid-sentence "or if your kettle..." conditionals. Hide kettle differences behind one 4-option Settings selector (**Exact-Degree Low-Temp**, **Variable-Temp `160 °F` Min (1° or 5° steps)** e.g. Costco Chefman Digital `RJ11-18-CTI`, **Preset `175 °F` Min** e.g. Breville & Chefman `RJ11-17-CTI`, **Boil-Only `212 °F`**). Because `175–212 °F` presets align with standard tea temperatures (`80–100 °C`) and Gyokuro is the only tea below `158 °F`, all 4 modes stay lean (~10 static, human-written, fact-checked verbal sentences total across the entire 21-tea library).
