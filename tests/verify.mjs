import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const indexPath = path.resolve('app/src/main/assets/index.html');
const indexUrl = pathToFileURL(indexPath).href;

let passed = 0;
function ok(label) {
  passed += 1;
  console.log(`  PASS  ${label}`);
}

async function getDose(page) {
  return (await page.locator('[data-testid="dose-grams"]').innerText()).trim();
}

async function getHeroMl(page) {
  return (await page.locator('[data-testid="hero-ml"]').innerText()).trim();
}

async function clickVessel(page, id) {
  await page.locator(`[data-vessel="${id}"]`).click();
}

async function openTea(page, mode, teaId) {
  await page.locator('[data-nav="brew"]').click();
  const backBtn = page.locator('#backBtn');
  if (await backBtn.count()) {
    await backBtn.click();
  }
  await page.locator(`[data-mode="${mode}"]`).click();
  await page.locator(`[data-teaid="${teaId}"]`).click();
}

async function run() {
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();

  const externalRequests = [];
  page.on('request', (req) => {
    const url = req.url();
    if (!url.startsWith('file://') && !url.startsWith('data:')) {
      externalRequests.push(url);
    }
  });

  // Mock Android native bridge so we can assert keep-screen-on, theme sync, and haptic calls
  await page.addInitScript(() => {
    window.__nativeLog = { keepScreenOn: [], themeDark: [], haptic: 0 };
    window.RikyuNative = {
      setKeepScreenOn(v) { window.__nativeLog.keepScreenOn.push(Boolean(v)); },
      setThemeMode(v) { window.__nativeLog.themeDark.push(Boolean(v)); },
      hapticDone() { window.__nativeLog.haptic += 1; }
    };
  });

  await page.goto(indexUrl);
  ok('Loaded real app/src/main/assets/index.html');

  // 1. Fresh install starter vessels (3 standard Japanese sizes)
  await page.locator('[data-nav="settings"]').click();
  assert.equal(await page.locator('[data-vname="0"]').inputValue(), 'Small kyusu');
  assert.equal(await page.locator('[data-vml="0"]').inputValue(), '150');
  assert.equal(await page.locator('[data-vname="1"]').inputValue(), 'Everyday kyusu');
  assert.equal(await page.locator('[data-vml="1"]').inputValue(), '250');
  assert.equal(await page.locator('[data-vname="2"]').inputValue(), 'Cold-brew bottle');
  assert.equal(await page.locator('[data-vml="2"]').inputValue(), '500');
  ok('Fresh install ships with 3 standard Japanese starter vessels (150 / 250 / 500 mL)');

  // Check Cold Brew on default 500 mL bottle (dynamic subtitle & scaling)
  await openTea(page, 'cold', 'cb-sencha');
  assert.equal(await getHeroMl(page), '500 mL');
  assert.equal(await getDose(page), '5.0 g');
  const cbSubText = await page.locator('[data-cbstr="std"]').innerText();
  assert.match(cbSubText, /5\.0 g in 500 mL/);
  ok('Cold Brew defaults to 500 mL bottle with dynamic strength labels');

  // 2. Legacy / existing user saved vessels stay preserved across upgrade & test full Section 4 matrix
  await page.evaluate(() => {
    localStorage.setItem('rikyu.v1.state', JSON.stringify({
      theme: 'oled',
      visualAlert: true,
      selectedVesselId: 'med-red',
      kettlePresets: [175, 185, 195, 200, 212],
      vessels: [
        { id: 'small-red', name: 'Small red kyusu', ml: 100, type: 'kyusu' },
        { id: 'med-red',   name: 'Medium red kyusu', ml: 150, type: 'kyusu' },
        { id: 'big-red',   name: 'Big red kyusu', ml: 250, type: 'kyusu' },
        { id: 'glass',     name: 'Glass kyusu', ml: 350, type: 'kyusu' },
        { id: 'thermos',   name: 'Cold-brew thermos', ml: 450, type: 'thermos' }
      ]
    }));
  });
  await page.reload();
  await page.locator('[data-nav="settings"]').click();
  assert.equal(await page.locator('[data-vname="0"]').inputValue(), 'Small red kyusu');
  assert.equal(await page.locator('[data-vname="4"]').inputValue(), 'Cold-brew thermos');
  ok('Existing saved vessels in localStorage remain preserved untouched');

  // 3. Sencha — Standard Everyday, Kyoto Strong + Expensive guardrail, High-Grade Jokyu
  await openTea(page, 'hot', 'sencha');
  for (const [vid, expected] of [['small-red', '2.0 g'], ['med-red', '3.0 g'], ['big-red', '5.0 g'], ['glass', '7.0 g']]) {
    await clickVessel(page, vid);
    assert.equal(await getDose(page), expected, `Sencha Everyday ${vid}`);
  }
  ok('Sencha Standard Everyday ratios match Section 4 (2.0 / 3.0 / 5.0 / 7.0 g)');

  await page.locator('[data-strength="kyoto"]').click();
  for (const [vid, expected] of [['small-red', '4.8 g'], ['med-red', '7.1 g'], ['big-red', '11.9 g'], ['glass', '16.7 g']]) {
    await clickVessel(page, vid);
    assert.equal(await getDose(page), expected, `Sencha Kyoto Strong ${vid}`);
  }
  const senchaGuardrail = await page.locator('[data-testid="guardrail"]').innerText();
  assert.match(senchaGuardrail, /Expensive!/i);
  ok('Sencha Kyoto Strong ratios (4.8 / 7.1 / 11.9 / 16.7 g) + Expensive! guardrail');

  await page.locator('[data-method="jokyu"]').click();
  for (const [vid, expected] of [['small-red', '3.0 g'], ['med-red', '4.5 g'], ['big-red', '7.5 g'], ['glass', '10.5 g']]) {
    await clickVessel(page, vid);
    assert.equal(await getDose(page), expected, `Sencha Jokyu ${vid}`);
  }
  ok('Sencha High-Grade Jokyu ratios (3.0 / 4.5 / 7.5 / 10.5 g)');

  // 4. Gyokuro — volume-based guardrail blocks 350 mL, Style B, Style A, Style C auto 80 mL -> 10.0 g
  await openTea(page, 'hot', 'gyokuro');
  assert.equal(await page.locator('[data-vessel="glass"]').isDisabled(), true, 'Gyokuro blocks 350 mL pot by volume');
  assert.equal(await page.locator('[data-vessel="big-red"]').isDisabled(), true, 'Gyokuro Style B blocks 250 mL pot by volume');
  await clickVessel(page, 'small-red');
  assert.equal(await getDose(page), '6.0 g');
  await clickVessel(page, 'med-red');
  assert.equal(await getDose(page), '9.0 g');
  ok('Gyokuro Style B (6.0 / 9.0 g) and volume-based pot guardrails verified');

  await page.locator('[data-method="style-a"]').click();
  for (const [vid, expected] of [['small-red', '4.0 g'], ['med-red', '6.0 g'], ['big-red', '10.0 g']]) {
    await clickVessel(page, vid);
    assert.equal(await getDose(page), expected, `Gyokuro Style A ${vid}`);
  }
  ok('Gyokuro Style A Hibiki-an ratios (4.0 / 6.0 / 10.0 g)');

  await page.locator('[data-method="style-c"]').click();
  assert.equal(await getHeroMl(page), '80 mL');
  assert.equal(await getDose(page), '10.0 g');
  ok('Gyokuro Style C Kyoto Syrupy Shot auto-defaults to 80 mL -> 10.0 g');

  // 5. Genmaicha — Everyday & Kyoto Strong
  await openTea(page, 'hot', 'genmaicha');
  for (const [vid, expected] of [['small-red', '3.0 g'], ['med-red', '4.5 g'], ['big-red', '7.5 g'], ['glass', '10.5 g']]) {
    await clickVessel(page, vid);
    assert.equal(await getDose(page), expected, `Genmaicha Everyday ${vid}`);
  }
  await page.locator('[data-strength="kyoto"]').click();
  for (const [vid, expected] of [['small-red', '4.2 g'], ['med-red', '6.3 g'], ['big-red', '10.4 g'], ['glass', '14.6 g']]) {
    await clickVessel(page, vid);
    assert.equal(await getDose(page), expected, `Genmaicha Kyoto Strong ${vid}`);
  }
  ok('Genmaicha Everyday & Kyoto Strong ratios verified');

  // 6. Hojicha — Everyday & Kyoto Strong
  await openTea(page, 'hot', 'hojicha');
  for (const [vid, expected] of [['small-red', '2.3 g'], ['med-red', '3.4 g'], ['big-red', '5.7 g'], ['glass', '8.0 g']]) {
    await clickVessel(page, vid);
    assert.equal(await getDose(page), expected, `Hojicha Everyday ${vid}`);
  }
  await page.locator('[data-strength="kyoto"]').click();
  for (const [vid, expected] of [['small-red', '4.2 g'], ['med-red', '6.3 g'], ['big-red', '10.4 g'], ['glass', '14.6 g']]) {
    await clickVessel(page, vid);
    assert.equal(await getDose(page), expected, `Hojicha Kyoto Strong ${vid}`);
  }
  ok('Hojicha Everyday (2.3 / 3.4 / 5.7 / 8.0 g) & Kyoto Strong ratios verified');

  // 7. Matcha — Usucha 60/70 mL -> 2.0 g, Koicha 30 mL -> 4.0 g
  await openTea(page, 'hot', 'matcha');
  assert.equal(await getHeroMl(page), '60 mL');
  assert.equal(await getDose(page), '2.0 g');
  await page.locator('[data-bowl="chawan-70"]').click();
  assert.equal(await getHeroMl(page), '70 mL');
  assert.equal(await getDose(page), '2.0 g');
  await page.locator('[data-method="koicha"]').click();
  assert.equal(await getHeroMl(page), '30 mL');
  assert.equal(await getDose(page), '4.0 g');
  ok('Matcha Usucha (60/70 mL -> 2.0 g) and Koicha (30 mL -> 4.0 g) verified');

  // 8. Chinese Jasmine — Never rinse guardrail, Everyday Pot & Gongfu
  await openTea(page, 'hot', 'jasmine');
  assert.match(await page.locator('[data-testid="guardrail"]').innerText(), /Never rinse/i);
  for (const [vid, expected] of [['small-red', '1.2 g'], ['med-red', '1.8 g'], ['big-red', '3.0 g'], ['glass', '4.2 g']]) {
    await clickVessel(page, vid);
    assert.equal(await getDose(page), expected, `Jasmine Everyday ${vid}`);
  }
  await page.locator('[data-method="gongfu"]').click();
  assert.equal(await page.locator('[data-vessel="glass"]').isDisabled(), true);
  assert.equal(await page.locator('[data-vessel="big-red"]').isDisabled(), true);
  await clickVessel(page, 'small-red');
  assert.equal(await getDose(page), '3.3 g');
  await clickVessel(page, 'med-red');
  assert.equal(await getDose(page), '5.0 g');
  ok('Chinese Jasmine Never-rinse guardrail + Everyday & Gongfu ratios verified');

  // 9. Cold Brew (Mizudashi) — 450 mL exact Section 4 verification
  for (const [teaId, stdG, boldG] of [
    ['cb-sencha', '4.5 g', '7.0 g'],
    ['cb-genmaicha', '5.0 g', '7.5 g'],
    ['cb-hojicha', '4.5 g', '7.0 g'],
    ['cb-jasmine', '4.5 g', '6.0 g']
  ]) {
    await openTea(page, 'cold', teaId);
    assert.equal(await getHeroMl(page), '450 mL', `Cold brew default 450 mL for ${teaId}`);
    assert.equal(await getDose(page), stdG, `Cold brew Standard ${teaId}`);
    await page.locator('[data-cbstr="bold"]').click();
    assert.equal(await getDose(page), boldG, `Cold brew Bold ${teaId}`);
  }
  ok('Cold Brew (Mizudashi) 450 mL Standard & Bold ratios verified for all 4 teas');

  // 10. Flash-Iced (Kyūrei)
  await openTea(page, 'iced', 'fi-hojicha-genmaicha');
  assert.equal(await page.locator('[data-vessel="small-red"]').isDisabled(), true);
  assert.equal(await page.locator('[data-vessel="glass"]').isDisabled(), true);
  await clickVessel(page, 'med-red');
  assert.equal(await getDose(page), '6.3 g');
  await clickVessel(page, 'big-red');
  assert.equal(await getDose(page), '10.4 g');
  await openTea(page, 'iced', 'fi-sencha');
  await clickVessel(page, 'med-red');
  assert.equal(await getDose(page), '7.1 g');
  await clickVessel(page, 'big-red');
  assert.equal(await getDose(page), '11.9 g');
  ok('Flash-Iced (Kyūrei) 150 mL & 250 mL ratios + volume guardrails verified');

  // 11. Temporary volume override does not mutate saved vessel default
  await openTea(page, 'hot', 'sencha');
  await page.locator('[data-method="standard"]').click();
  await page.locator('[data-strength="everyday"]').click();
  await clickVessel(page, 'med-red');
  assert.equal(await getHeroMl(page), '150 mL');
  assert.equal(await getDose(page), '3.0 g');
  await page.locator('[data-volstep="10"]').click();
  await page.locator('[data-volstep="10"]').click();
  assert.equal(await getHeroMl(page), '170 mL');
  assert.equal(await getDose(page), '3.4 g');
  await page.locator('[data-volreset="1"]').click();
  assert.equal(await getHeroMl(page), '150 mL');
  assert.equal(await getDose(page), '3.0 g');
  ok('Temporary volume override recalculates live and resets cleanly without overwriting default');

  // 12. Steep Timer + Combo Visual Timer Alert (Card + Rim Pulse) + Settings Off toggle
  await page.locator('[data-tstart]').first().click();
  assert.equal(await page.locator('[data-testid="timer-digits"]').isVisible(), true);
  assert.equal(await page.locator('.awake-chip').isVisible(), true);
  assert.equal(await page.evaluate(() => window.__nativeLog.keepScreenOn.at(-1)), true);

  // Trigger completion cleanly and verify Combo Visual Alert activates (both card & rim)
  await page.evaluate(() => window.__rikyuFinishActiveTimerForTest());
  assert.equal(await page.locator('[data-testid="timer-digits"]').innerText(), '0:00 · Pour!');
  assert.equal(await page.evaluate(() => window.__nativeLog.keepScreenOn.at(-1)), false);
  assert.ok(await page.evaluate(() => window.__nativeLog.haptic >= 1));
  assert.equal(await page.locator('#visualRimOverlay.pulsing').count(), 1, 'Screen rim pulse active');
  assert.equal(await page.locator('.steep-item.visual-alert-pulse').count(), 1, 'Steep card pulse active');
  ok('Steep timer finish activates Combo Visual Alert (card + screen rim) and clears keepScreenOn');

  // Disable Visual Pulse in Settings, verify persistence, and confirm no pulse fires on completion
  await page.locator('[data-nav="settings"]').click();
  await page.locator('#visualAlertOffBtn').click();
  await page.reload();
  await openTea(page, 'hot', 'sencha');
  await page.locator('[data-tstart]').first().click();
  await page.evaluate(() => window.__rikyuFinishActiveTimerForTest());
  assert.equal(await page.locator('#visualRimOverlay.pulsing').count(), 0, 'Rim pulse stays off when disabled');
  assert.equal(await page.locator('.steep-item.visual-alert-pulse').count(), 0, 'Card pulse stays off when disabled');
  ok('Visual Pulse Off setting persists across reload and suppresses visual pulse');

  // 13. Hardware Back button navigation
  const handledFromDetail = await page.evaluate(() => window.__handleBack());
  assert.equal(handledFromDetail, true);
  assert.equal(await page.locator('.tea-grid').isVisible(), true);
  const handledFromHome = await page.evaluate(() => window.__handleBack());
  assert.equal(handledFromHome, false);
  ok('Android hardware Back navigation returns from Brew Sheet to Tea Grid');

  // 14. Theme switching (OLED Black <-> Warm Washi) & persistence across reload
  await page.locator('#themeToggleBtn').click();
  assert.equal(await page.evaluate(() => document.body.classList.contains('theme-washi')), true);
  await page.reload();
  assert.equal(await page.evaluate(() => document.body.classList.contains('theme-washi')), true);
  assert.equal(await page.evaluate(() => window.__nativeLog.themeDark.at(-1)), false);
  ok('OLED Black <-> Warm Washi theme switching persists and syncs RikyuNative.setThemeMode');

  // 15. Settings vessel editing + Reset Equipment Defaults restores generic 3 Japanese starters
  await page.locator('[data-nav="settings"]').click();
  await page.locator('[data-vname="0"]').fill('Tiny Tokoname');
  await page.locator('[data-vname="0"]').dispatchEvent('change');
  await page.reload();
  await page.locator('[data-nav="settings"]').click();
  assert.equal(await page.locator('[data-vname="0"]').inputValue(), 'Tiny Tokoname');
  await page.locator('#askResetBtn').click();
  await page.locator('#confirmResetBtn').click();
  assert.equal(await page.locator('[data-vname="0"]').inputValue(), 'Small kyusu');
  assert.equal(await page.locator('[data-vml="0"]').inputValue(), '150');
  assert.equal(await page.locator('[data-vname="1"]').inputValue(), 'Everyday kyusu');
  assert.equal(await page.locator('[data-vname="2"]').inputValue(), 'Cold-brew bottle');
  ok('Edited vessel persists and Reset Equipment Defaults restores 3 Japanese starters');

  // 16. Responsive phone viewports (320px, 390px, 480px) + 135% font scale check
  for (const [w, h, scale] of [[320, 640, 1], [390, 844, 1], [480, 900, 1], [360, 780, 1.35]]) {
    await page.setViewportSize({ width: w, height: h });
    await page.evaluate((s) => { document.documentElement.style.fontSize = `${16 * s}px`; }, scale);
    await openTea(page, 'hot', 'sencha');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    assert.ok(overflow <= 1, `Horizontal overflow ${overflow}px at ${w}x${h} scale=${scale}`);
  }
  ok('Zero horizontal overflow across 320px–480px viewports and 135% font scale');

  // 17. Zero external network requests
  assert.equal(externalRequests.length, 0, `Unexpected external requests: ${externalRequests.join(', ')}`);
  ok('Zero external network requests (100% offline)');

  await browser.close();
  console.log(`\nAll ${passed} Rikyū verification checks passed!`);
}

run().catch((err) => {
  console.error('Verification failed:', err);
  process.exit(1);
});
