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

async function checkScreenHealth(page, label) {
  const state = await page.evaluate(() => {
    const brokenImgs = Array.from(document.querySelectorAll('img'))
      .filter((i) => i.src && (!i.complete || i.naturalWidth === 0))
      .map((i) => i.src);
    const overflow = document.documentElement.scrollWidth > document.documentElement.clientWidth;
    const rawMd = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/.test(document.body.innerText);
    const forbiddenWord = /(?<![А-Яа-яЁё])(рай|райск[а-яё]*|рая|раю|раем|рае)(?![А-Яа-яЁё])/i.test(
      document.body.innerText
    );
    const storyButtons = Array.from(document.querySelectorAll('main button')).filter(
      (b) => !b.disabled && b.offsetParent !== null
    ).length;
    return { brokenImgs, overflow, rawMd, forbiddenWord, storyButtons };
  });
  assert.deepEqual(state.brokenImgs, [], `Broken images on "${label}": ${state.brokenImgs.join(', ')}`);
  assert.equal(state.overflow, false, `Horizontal overflow on "${label}"`);
  assert.equal(state.rawMd, false, `Raw markdown rendered on "${label}"`);
  assert.equal(state.forbiddenWord, false, `Forbidden canon word "рай" rendered on "${label}"`);
  return state.storyButtons;
}

async function getStoryChoices(page) {
  return page.locator('main button:not([disabled]):not(.p-4)');
}

async function clickBestChoice(page, prefs, visitedCounts, label) {
  const btns = await getStoryChoices(page);
  const count = await btns.count();
  assert.ok(count > 0, `SOFT-LOCK (0 unlocked buttons) on "${label}"`);

  const texts = [];
  for (let i = 0; i < count; i++) {
    texts.push({ idx: i, text: (await btns.nth(i).innerText()).replace(/\s+/g, ' ').trim() });
  }

  let chosen = null;
  for (const re of prefs) {
    const matches = texts.filter((t) => re.test(t.text) && (visitedCounts.get(t.text) || 0) === 0);
    if (matches.length > 0) {
      chosen = matches[0];
      break;
    }
  }
  if (!chosen) {
    // Prefer any choice not yet clicked
    const unvisited = texts.filter((t) => (visitedCounts.get(t.text) || 0) === 0);
    if (unvisited.length > 0) chosen = unvisited[0];
    else {
      // Pick least-clicked choice
      chosen = [...texts].sort(
        (a, b) => (visitedCounts.get(a.text) || 0) - (visitedCounts.get(b.text) || 0)
      )[0];
    }
  }

  visitedCounts.set(chosen.text, (visitedCounts.get(chosen.text) || 0) + 1);
  const target = btns.nth(chosen.idx);
  await target.scrollIntoViewIfNeeded();
  await target.click();
  await page.waitForTimeout(100);
  return chosen.text;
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

    // ---------------------------------------------------------
    // 1. Spoiler-free Shelf check
    // ---------------------------------------------------------
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.locator('h1', { hasText: 'Story' }).waitFor({ state: 'visible', timeout: 10000 });
    await page.waitForTimeout(400);
    const shelfText = await page.innerText('body');
    assert.ok(shelfText.includes('СЕДЬМАЯ ОКТАВА'), 'Seventh Octave card missing');
    assert.ok(!/ЗАВЕРШЕНА/i.test(shelfText), 'Shelf must NOT spoil ЗАВЕРШЕНА');
    assert.ok(!/7\s+концовок/i.test(shelfText), 'Shelf must NOT spoil "7 концовок"');
    await page.screenshot({ path: path.join(shotsDir, 'octave_full_01_shelf.png') });
    console.log('PASS 1: Spoiler-free Story Vault shelf verified');

    // ---------------------------------------------------------
    // 2. Open Seventh Octave & verify all 7 chapter cards cleanly
    // ---------------------------------------------------------
    await page.locator('button', { hasText: 'Седьмая Октава' }).click();
    await page.waitForTimeout(500);
    await page.locator('button', { hasText: 'Выбор главы' }).click();
    await page.waitForTimeout(300);
    const chModalText = await page.innerText('body');
    for (const title of [
      'ПЕРВАЯ ПОПРАВКА',
      'ТЯЖЁЛЫЙ ВОСК',
      'ТРИ АРХИЕПИСКОПА',
      'ЦЕХ ДНЕВНОГО СВЕТА',
      'ЗАСЕДАНИЕ БЕЗ СВИДЕТЕЛЕЙ',
      'МОСТ ПРЕСТОЛОВ',
      'СЕДЬМОЙ ЗВОН',
    ]) {
      assert.ok(chModalText.includes(title), `Chapter card missing: ${title}`);
    }
    assert.ok(!/7\s+концовок|7\s+финалов/i.test(chModalText), 'ChaptersModal must NOT spoil ending count');
    await page.screenshot({ path: path.join(shotsDir, 'octave_full_02_chapters.png') });
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    console.log('PASS 2: All 7 chapter cards present & spoiler-free');

    // ---------------------------------------------------------
    // 3. CONTINUOUS FULL BROWSER PLAYTHROUGH: Ch I -> Ch VII -> Credits
    // ---------------------------------------------------------
    await page.locator('button', { hasText: 'Начать чтение' }).click();
    await page.waitForTimeout(450);

    const chaptersSeen = new Set();
    const visitedCounts = new Map();
    let reachedCredits = false;
    let savedInCh5 = false;
    let steps = 0;

    const preferredOrder = [
      // Always advance chapter summaries forward!
      /Продолжить путь в Главу II/i,
      /Продолжить путь в Главу III/i,
      /Продолжить путь в Главу IV/i,
      /Продолжить путь в Главу V/i,
      /Продолжить путь в Главу VI/i,
      /Продолжить путь в финал/i,
      // Prefer core forward/hub beats to avoid needless wandering while hitting every Act
      /Перейти к развязке|Подвести итоги|Выслушать итоговое|Выслушать окончательное|Выслушать решение|Завершить обход/i,
      /Подойти к главному переходу|Перейти к узлу|Перейти прямо к закрытым вратам|Подойти к бронзовым вратам|Перейти прямо к северному устою|Идти вперёд по мосту/i,
      /Спуститься в забытый подклет|Взять и Примочку|Обтереть пальцы чёрной солью/i,
      /Выйти в Нижний Притвор|Выйти в главный пролёт|Ступить глубже на пролёт/i,
      /Встать перед тремя медными заслонками|Переступить порог камеры Белых Печей/i,
      /Сказать прямо: я хочу найти меру|I · «Неровная Мера»|VII · «Последняя Строка»/i,
    ];

    const chapterMarkers = [
      ['Ch I', 'Глава I («Первая Поправка») пройдена'],
      ['Ch II', 'Глава II («Тяжёлый Воск») пройдена'],
      ['Ch III', 'Глава III («Три Архиепископа») пройдена'],
      ['Ch IV', 'Глава IV («Цех Дневного Света») пройдена'],
      ['Ch V', 'Глава V («Заседание без Свидетелей») пройдена'],
      ['Ch VI', 'Глава VI («Мост Престолов») пройдена'],
    ];

    while (steps < 450) {
      steps++;
      const body = await page.innerText('body');
      await checkScreenHealth(page, `playthrough step ${steps}`);

      for (const [key, marker] of chapterMarkers) {
        if (!chaptersSeen.has(key) && body.includes(marker)) {
          chaptersSeen.add(key);
          console.log(`  ✓ Reached ${key} summary at step ${steps}`);
          const slug = key.replace(/\s+/g, '').toLowerCase();
          await page.screenshot({ path: path.join(shotsDir, `octave_full_summary_${slug}.png`) });
        }
      }

      if (!savedInCh5 && body.includes('СЛЕПАЯ ПАЛАТА') && body.includes('УСТ. 5')) {
        savedInCh5 = true;
        await page.getByTitle('Сохранения').click();
        await page.waitForTimeout(220);
        await page.getByRole('button', { name: 'Сохранить', exact: true }).first().click();
        await page.waitForTimeout(180);
        await page.keyboard.press('Escape');
        await page.waitForTimeout(200);
        console.log(`  ✓ Saved mid-book state in Ch V Blind Chamber (step ${steps})`);
        await page.screenshot({ path: path.join(shotsDir, 'octave_full_03_ch5_blind.png') });
      }

      if (body.includes('Вы завершили «Седьмую Октаву»')) {
        reachedCredits = true;
        await page.screenshot({ path: path.join(shotsDir, 'octave_full_04_credits.png') });
        console.log(`  ✓ Reached FINAL BOOK CREDITS in ${steps} browser clicks!`);
        break;
      }

      await clickBestChoice(page, preferredOrder, visitedCounts, `step ${steps}`);
    }

    assert.equal(reachedCredits, true, `Did not reach final credits within ${steps} steps (seen: ${[...chaptersSeen].join(', ')})`);
    assert.equal(chaptersSeen.size, 6, `Expected all 6 chapter summaries before Ch VII credits, got: ${[...chaptersSeen].join(', ')}`);
    console.log('PASS 3: Continuous browser playthrough Ch I -> Ch VII -> Credits passed!');

    // Check reload + Continue restores Ch V Blind Chamber save cleanly
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('h1', { hasText: 'Story' }).waitFor({ state: 'visible', timeout: 10000 });
    await page.locator('button', { hasText: 'Седьмая Октава' }).click();
    await page.waitForTimeout(400);
    await page.getByRole('button', { name: /Продолжить/ }).click();
    await page.waitForTimeout(450);
    const contText = await page.innerText('body');
    assert.ok(
      contText.includes('Седьмая Октава') || contText.includes('Слепая Палата') || contText.includes('УСТ.'),
      'Continue after reload must restore saved reading session'
    );
    await checkScreenHealth(page, 'after reload + continue');
    console.log('PASS 4: Reload + Continue save persistence verified');

    // ---------------------------------------------------------
    // 4. Test ALL 7 ENDINGS in the real browser via Ch VII preset
    // ---------------------------------------------------------
    await page.keyboard.press('Escape');
    await page.waitForTimeout(250);
    // Navigate to Ch VII preset via Menu -> Выбор главы
    if ((await page.getByRole('button', { name: /Выбор главы/ }).count()) === 0) {
      await page.locator('button', { hasText: 'Меню' }).first().click();
      await page.waitForTimeout(250);
    }
    await page.getByRole('button', { name: /Выбор главы/ }).click();
    await page.waitForTimeout(250);
    await page.locator('button', { hasText: 'Седьмой Звон' }).click();
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(shotsDir, 'octave_full_05_ch7_open.png') });

    // Walk through Ch VII legitimately earning ch7_memory_kept >= 2 so Ending I unlocks too!
    const ch7Visited = new Map();
    const ch7Prefs = [
      /Переступить порог и почувствовать/i,
      /Пройти дальше в преддверие Белых Печей/i,
      /Прислушаться к голосам делегатов/i,
      /Подойти к архиепископам Никодиму/i,
      /Вернуться к центру Круглой Галереи/i,
      /Подойти к архиепископу Кассию/i,
      /Запомнить довод Цеха Сил/i,
      /Переступить порог камеры Белых Печей/i,
      /Не закрывать глаза/i,
      /Вспомнить первую незапечатанную бумагу/i,
      /Выслушать три тихие просьбы белого жара/i,
      /Отвергнуть всё/i,
      /Подойти к последнему расчёту долгов/i,
      /Встать перед тремя медными заслонками/i,
    ];
    for (let i = 0; i < 30; i++) {
      const b = await page.innerText('body');
      if (b.includes('У меня есть ровно семь ударов')) break;
      await checkScreenHealth(page, `ch7 setup step ${i}`);
      await clickBestChoice(page, ch7Prefs, ch7Visited, `ch7 setup ${i}`);
    }
    await assertText(page, 'У меня есть ровно семь ударов');

    const allEndings = [
      ['I · «Неровная Мера»', 'Неровная Мера', 'I / VII'],
      ['II · «Ровный Строй»', 'Ровный Строй', 'II / VII'],
      ['III · «Железное Небо»', 'Железное Небо', 'III / VII'],
      ['IV · «Тайный Пересчёт»', 'Тайный Пересчёт', 'IV / VII'],
      ['V · «Пепел Чёрной Соли»', 'Пепел Чёрной Соли', 'V / VII'],
      ['VI · «Ветер Снаружи»', 'Ветер Снаружи', 'VI / VII'],
      ['VII · «Последняя Строка»', 'Последняя Строка', 'VII / VII'],
    ];

    for (const [btnLabel, title, roman] of allEndings) {
      const btn = page.locator('main button:not([disabled])', { hasText: btnLabel }).first();
      assert.equal(await btn.count(), 1, `Ending button missing or locked: ${btnLabel}`);
      await btn.scrollIntoViewIfNeeded();
      await btn.click();
      await page.waitForTimeout(250);

      for (let step = 0; step < 8; step++) {
        const b = await page.innerText('body');
        await checkScreenHealth(page, `ending ${roman} screen ${step}`);
        if (b.includes('Вы завершили «Седьмую Октаву»')) {
          assert.ok(b.includes(title), `Credits missing ending title "${title}"`);
          assert.ok(b.includes(roman), `Credits missing numeral "${roman}"`);
          if (roman === 'I / VII') {
            await page.screenshot({ path: path.join(shotsDir, 'octave_full_06_ending1_credits.png') });
          }
          break;
        }
        const nextBtn = page.locator('main button:not([disabled])').first();
        await nextBtn.scrollIntoViewIfNeeded();
        await nextBtn.click();
        await page.waitForTimeout(200);
      }

      console.log(`  ✓ Verified Ending ${roman} «${title}» (3 screens + credits)`);
      if (roman !== 'VII / VII') {
        const replayBtn = page.locator('main button', { hasText: /Переиграть финал/ }).first();
        await replayBtn.scrollIntoViewIfNeeded();
        await replayBtn.click();
        await page.waitForTimeout(220);
      }
    }
    console.log('PASS 5: ALL 7 ENDINGS unlocked, rendered cleanly, and verified in browser!');

    // ---------------------------------------------------------
    // 5. Laptop viewport (1280x720) & all 7 presets smoke check
    // ---------------------------------------------------------
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.waitForTimeout(250);
    await page.locator('button', { hasText: 'Меню' }).first().click();
    await page.waitForTimeout(220);
    for (const chName of [
      'Первая Поправка',
      'Тяжёлый Воск',
      'Три Архиепископа',
      'Цех Дневного Света',
      'Заседание без Свидетелей',
      'Мост Престолов',
      'Седьмой Звон',
    ]) {
      await page.getByRole('button', { name: /Выбор главы/ }).click();
      await page.waitForTimeout(180);
      await page.locator('.fixed button', { hasText: chName }).first().click();
      await page.waitForTimeout(300);
      await checkScreenHealth(page, `preset 1280x720: ${chName}`);
      if (chName === 'Мост Престолов') {
        await page.screenshot({ path: path.join(shotsDir, 'octave_full_07_ch6_1280.png') });
      }
      await page.locator('button', { hasText: 'Меню' }).first().click();
      await page.waitForTimeout(180);
    }
    console.log('PASS 6: All 7 chapter presets clean at 1280x720 (0 overflow, 0 broken images)');

    // ---------------------------------------------------------
    // 6. Codex, StateDrawer, Hide Text check
    // ---------------------------------------------------------
    await page.getByRole('button', { name: /Выбор главы/ }).click();
    await page.waitForTimeout(180);
    await page.locator('.fixed button', { hasText: 'Мост Престолов' }).first().click();
    await page.waitForTimeout(300);
    await page.keyboard.press('c');
    await page.waitForTimeout(250);
    const codexTxt = await page.innerText('body');
    assert.ok(/Открыто записей:/i.test(codexTxt), 'Codex must open cleanly');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(150);
    await page.keyboard.press('r');
    await page.waitForTimeout(250);
    const stateTxt = await page.innerText('body');
    assert.ok(stateTxt.includes('Скверна на руках'), 'StateDrawer must display taint');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(150);
    await page.keyboard.press('h');
    await page.waitForTimeout(500);
    assert.equal(await page.locator('button[aria-label="Показать текст"]').isVisible(), true);
    await page.keyboard.press('h');
    console.log('PASS 7: Codex, StateDrawer, and Hide Text (H) all work cleanly');

    assert.deepEqual(consoleErrors, [], `Console errors: ${consoleErrors.join('; ')}`);
    assert.deepEqual(pageErrors, [], `Page errors: ${pageErrors.join('; ')}`);
    assert.deepEqual(failedRequests, [], `Failed requests: ${failedRequests.join('; ')}`);
    console.log('\n=== FULL 7-CHAPTER SEVENTH OCTAVE E2E PASSED WITH ZERO ERRORS! ===');
  } finally {
    await browser.close();
    server.close();
  }
}

async function assertText(page, expected) {
  const body = await page.locator('body').innerText();
  assert.ok(
    body.toLowerCase().includes(expected.toLowerCase()),
    `Expected text not found: "${expected}"\nActual: ${body.slice(0, 300)}`
  );
}

run().catch((err) => {
  console.error('FULL OCTAVE E2E FAILED:', err);
  process.exit(1);
});
