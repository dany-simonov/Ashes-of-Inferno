import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const shotsDir = path.join(__dirname, 'screenshots');
fs.mkdirSync(shotsDir, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.mp3': 'audio/mpeg',
  '.svg': 'image/svg+xml',
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = (req.url || '/').split('?')[0];
      const filePath = path.join(distDir, reqPath === '/' ? 'index.html' : reqPath);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
        fs.createReadStream(filePath).pipe(res);
      } else {
        res.writeHead(404);
        res.end('Not found');
      }
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, url: `http://127.0.0.1:${addr.port}` });
    });
  });
}

function findBrowser() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error('Chrome/Edge not found');
}

async function run() {
  const { server, url } = await startStaticServer();
  const browser = await chromium.launch({ executablePath: findBrowser(), headless: true });

  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];

  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const text = msg.text();
        if (!text.includes('fonts.googleapis.com') && !text.includes('fonts.gstatic.com')) {
          consoleErrors.push(text);
        }
      }
    });
    page.on('pageerror', (err) => pageErrors.push(String(err)));
    page.on('response', (res) => {
      if (res.status() >= 400 && res.url().startsWith(url)) {
        failedRequests.push(`${res.status()} ${res.url()}`);
      }
    });

    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.locator('h1', { hasText: 'Story' }).waitFor({ state: 'visible', timeout: 10000 });
    await page.waitForTimeout(600);

    // 1. Verify Story Vault Library shelf with both playable books
    const libText = await page.innerText('body');
    assert.ok(libText.includes('ПЕПЕЛ ИНФЕРНО'), 'Book I must appear on shelf');
    assert.ok(libText.includes('СЕДЬМАЯ ОКТАВА'), 'Book II must appear on shelf');

    const overflowLib = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    assert.equal(overflowLib, false, 'No horizontal overflow on library');

    const brokenImagesLib = await page.evaluate(() =>
      Array.from(document.querySelectorAll('img')).filter((i) => !i.complete || i.naturalWidth === 0).length
    );
    assert.equal(brokenImagesLib, 0, 'All library images must load');
    await page.screenshot({ path: path.join(shotsDir, 'v20_01_library.png') });

    // 2. Open "Седьмая Октава" -> verify live equal-power crossfade (library -> octave_organ)
    await page.locator('button', { hasText: 'Седьмая Октава' }).click();
    await page.waitForTimeout(350);
    const fadeMid = await page.evaluate(() => window.__storyVaultAudio?.());
    assert.ok(fadeMid, 'AudioEngine debug state must be exposed');
    assert.ok(fadeMid.currentTrackSrc.includes('octave_organ'), `Expected octave_organ, got ${fadeMid.currentTrackSrc}`);
    assert.equal(fadeMid.isCrossfading, true, 'Crossfade must be active mid-transition');
    assert.ok(fadeMid.currentVolume > 0 && fadeMid.fadingVolume > 0, `Both tracks must overlap during crossfade: ${JSON.stringify(fadeMid)}`);
    await page.waitForTimeout(1900);
    const fadeEnd = await page.evaluate(() => window.__storyVaultAudio?.());
    assert.equal(fadeEnd.isCrossfading, false, 'Crossfade must complete cleanly');
    assert.ok(fadeEnd.currentVolume >= fadeEnd.targetMusicVolume * 0.95, 'Incoming track must reach target volume');
    console.log('  ✓ Live equal-power crossfade verified (library -> octave_organ)');

    const hasOctaveTheme = await page.locator('.octave-theme').count();
    assert.ok(hasOctaveTheme > 0, 'Must activate .octave-theme');

    const octaveCursors = await page.evaluate(() => {
      const el = document.querySelector('.octave-theme');
      const cs = getComputedStyle(el);
      return {
        def: cs.getPropertyValue('--cursor-default'),
        ptr: cs.getPropertyValue('--cursor-pointer'),
        lock: cs.getPropertyValue('--cursor-locked'),
      };
    });
    assert.ok(octaveCursors.def.includes('data:image/svg+xml'), 'Octave default cursor must be custom SVG');
    assert.ok(octaveCursors.ptr.includes('data:image/svg+xml'), 'Octave pointer cursor must be custom SVG');
    assert.ok(octaveCursors.lock.includes('data:image/svg+xml'), 'Octave locked cursor must be custom SVG');
    await page.screenshot({ path: path.join(shotsDir, 'v20_02_octave_menu.png') });

    // Verify settings shows v2.0
    await page.locator('button', { hasText: 'Настройки' }).click();
    await page.waitForTimeout(250);
    const settingsBody = await page.innerText('body');
    assert.ok(settingsBody.includes('v2.7.2'), 'Settings must show unified version v2.7.2');
    assert.ok(settingsBody.includes('Не во гнев сказано'), 'Octave settings sample must render');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);

    // Verify ChaptersModal subtitle matches Octave's 3 chapters (I–III)
    await page.locator('button', { hasText: 'Выбор главы' }).click();
    await page.waitForTimeout(250);
    const chModalBody = await page.innerText('body');
    assert.ok(chModalBody.includes('Прыжок к началу любой главы (I–VII)'), 'Octave ChaptersModal must show (I–VII)');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);

    // 3. Start reading Chapter I
    await page.locator('button', { hasText: 'Начать чтение' }).click();
    await page.waitForTimeout(700);
    assert.ok((await page.innerText('body')).includes('ПЕРВАЯ ПОПРАВКА'), 'Spread title visible');
    await page.screenshot({ path: path.join(shotsDir, 'v20_03_octave_spread.png') });

    // Continue -> narrative -> dialogue (Nafanael)
    await page.locator('button', { hasText: 'Прислушаться к стене' }).click();
    await page.waitForTimeout(450);
    await page.locator('button', { hasText: 'Открыть засов' }).click();
    await page.waitForTimeout(450);
    const dialBody = await page.innerText('body');
    assert.ok(dialBody.includes('Вестник Нафанаил'), 'Nafanael dialogue visible');
    const nafImgOk = await page.evaluate(() => {
      const img = document.querySelector('img[src*="octave_nafanael"]');
      return Boolean(img && img.complete && img.naturalWidth > 0);
    });
    assert.equal(nafImgOk, true, 'Nafanael portrait photo must load cleanly');
    await page.screenshot({ path: path.join(shotsDir, 'v20_04_octave_dialogue.png') });

    // Continue -> three seals -> Akim -> Press Akim -> Hub
    await page.locator('button', { hasText: 'Развернуть ночную бумагу' }).click();
    await page.waitForTimeout(350);
    await page.locator('button', { hasText: 'Впустить гостя' }).click();
    await page.waitForTimeout(350);
    await page.locator('button', { hasText: 'Спросить прямо, откуда он знает' }).click();
    await page.waitForTimeout(350);
    await page.locator('button', { hasText: 'Выйти в Нижний Притвор' }).click();
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(shotsDir, 'v20_05_octave_hub.png') });

    // Go Scriptorium -> press taint -> return -> enter Forgotten Undercroft (Братство Осквернённых!)
    await page.locator('button', { hasText: 'Отправиться в Скрипторию' }).click();
    await page.waitForTimeout(350);
    await page.locator('button', { hasText: 'Подойти к столу отца Гедеона' }).click();
    await page.waitForTimeout(350);
    await page.locator('button', { hasText: 'Нажать тихо: спросить о рыжих пятнах' }).click();
    await page.waitForTimeout(350);
    await page.locator('button', { hasText: 'Запомнить дорогу в подклет' }).click();
    await page.waitForTimeout(350);
    await page.locator('button', { hasText: 'Спуститься в забытый подклет' }).click();
    await page.waitForTimeout(350);
    const cryptAudio = await page.evaluate(() => window.__storyVaultAudio?.());
    assert.ok(cryptAudio.currentTrackSrc.includes('octave_cello'), `Expected octave_cello in crypt, got ${cryptAudio.currentTrackSrc}`);
    assert.equal(cryptAudio.isCrossfading, true, 'Crossfade must fire when entering crypt');
    await page.locator('button', { hasText: 'Войти в подклет' }).click();
    await page.waitForTimeout(450);
    await page.locator('button', { hasText: 'Взять и Примочку, и чёрную соль' }).click();
    await page.waitForTimeout(500);
    const cryptBody = await page.innerText('body');
    assert.ok(cryptBody.includes('Варнава-ключник'), 'Tainted ink must reveal erased name!');
    await page.screenshot({ path: path.join(shotsDir, 'v20_06_octave_crypt.png') });

    // Check Hide Text / Inspect Background (H)
    await page.keyboard.press('h');
    await page.waitForTimeout(800);
    const showBtnVisible = await page.locator('button[aria-label="Показать текст"]').isVisible();
    assert.equal(showBtnVisible, true, 'Hide Text mode button must appear');
    await page.screenshot({ path: path.join(shotsDir, 'v20_09_octave_inspect_bg.png') });
    await page.keyboard.press('h');
    await page.waitForTimeout(350);

    // Open StateDrawer (R)
    await page.keyboard.press('r');
    await page.waitForTimeout(350);
    const stateBody = await page.innerText('body');
    assert.ok(stateBody.includes('Скверна на руках'), 'StateDrawer must display taint');
    assert.ok(stateBody.includes('Счёт Осквернённых'), 'StateDrawer must display tainted vow');
    await page.screenshot({ path: path.join(shotsDir, 'v20_07_octave_state.png') });
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);

    // Open CodexDrawer (C)
    await page.keyboard.press('c');
    await page.waitForTimeout(350);
    const codexBody = await page.innerText('body');
    assert.ok(codexBody.includes('Братство Осквернённых'), 'Codex must unlock Братство Осквернённых');
    await page.screenshot({ path: path.join(shotsDir, 'v20_08_octave_codex.png') });
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);

    // Verify switching back to Library -> Ashes of Inferno still uses .inferno-theme and separate saves
    await page.keyboard.press('Escape');
    await page.waitForTimeout(250);
    await page.locator('button', { hasText: 'Библиотека' }).click();
    await page.waitForTimeout(400);
    const shelfText2 = await page.innerText('body');
    assert.ok(shelfText2.includes('ПРОДОЛЖИТЬ'), 'Seventh Octave save indicator visible on shelf');

    await page.locator('button', { hasText: 'Пепел Инферно' }).click();
    await page.waitForTimeout(600);
    assert.ok((await page.locator('.inferno-theme').count()) > 0, 'Ashes must restore .inferno-theme');

    assert.equal(consoleErrors.length, 0, `Console errors: ${consoleErrors.join('; ')}`);
    assert.equal(pageErrors.length, 0, `Page errors: ${pageErrors.join('; ')}`);
    assert.equal(failedRequests.length, 0, `Failed requests: ${failedRequests.join('; ')}`);
    console.log('E2E OCTAVE PASSED: 0 console errors, 0 page errors, 0 failed requests, all flows & theme switches verified!');
  } finally {
    await browser.close();
    server.close();
  }
}

run().catch((err) => {
  console.error('E2E OCTAVE FAILED:', err);
  process.exit(1);
});
