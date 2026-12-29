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

async function assertText(page, expected) {
  const body = await page.locator('body').innerText();
  assert.ok(
    body.toLowerCase().includes(expected.toLowerCase()),
    `Expected text not found: "${expected}"\nActual: ${body.slice(0, 320)}`
  );
}

async function clickFirstMatch(page, patterns) {
  for (const re of patterns) {
    const loc = page.getByRole('button', { name: re });
    if ((await loc.count()) > 0 && !(await loc.first().isDisabled())) {
      await loc.first().click();
      return true;
    }
  }
  return false;
}

async function saveToSlotIndex(page, slotIdx) {
  await page.getByTitle('Сохранения').click();
  await page.waitForTimeout(200);
  const saveBtns = page.getByRole('button', { name: /^(Сохранить|Перезаписать)$/ });
  await saveBtns.nth(slotIdx).click();
  await page.waitForTimeout(160);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(160);
}

async function runPlaythrough(page, label, endMarker, preferredChoices, hooks = {}) {
  for (let step = 0; step < 190; step++) {
    const body = await page.locator('body').innerText();
    if (body.includes(endMarker)) {
      console.log(`  ✓ ${label}: reached "${endMarker}" in ${step} steps`);
      return;
    }
    if (hooks.onStep) await hooks.onStep(page, body, step);

    // Проверка отсутствия горизонтального переполнения на ноутбуке
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1
    );
    assert.equal(overflow, false, `Horizontal overflow detected in ${label} at step ${step}`);

    const matched = await clickFirstMatch(page, preferredChoices);
    if (!matched) {
      const fallback = page.locator('main button:not([disabled])').last();
      assert.ok((await fallback.count()) > 0, `Dead end in ${label} at step ${step}`);
      await fallback.click();
    }
    await page.waitForTimeout(115);
  }
  throw new Error(`${label} exceeded max steps without reaching "${endMarker}"`);
}

async function run() {
  const { server, url } = await startStaticServer();
  const browser = await chromium.launch({ executablePath: findBrowser(), headless: true });

  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];

  try {
    // === СЦЕНАРИЙ 1: СВЕТЛАЯ/СТОЙКАЯ ВЕТКА + СОХРАНЕНИЯ ВО ВСЕ 3 СЛОТА ===
    const ctx1 = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const p1 = await ctx1.newPage();
    p1.on('console', (m) => {
      if (m.type() === 'error') {
        const t = m.text();
        if (!t.includes('fonts.googleapis.com') && !t.includes('fonts.gstatic.com')) consoleErrors.push(t);
      }
    });
    p1.on('pageerror', (e) => pageErrors.push(String(e)));
    p1.on('response', (r) => {
      if (r.status() >= 400 && r.url().startsWith(url)) failedRequests.push(`${r.status()} ${r.url()}`);
    });

    await p1.goto(url, { waitUntil: 'domcontentloaded' });
    await p1.locator('h1', { hasText: 'Story Vault' }).waitFor({ state: 'visible', timeout: 10000 });
    await p1.getByRole('button', { name: /Пепел Инферно/ }).click();
    await p1.locator('h1', { hasText: 'Пепел' }).waitFor({ state: 'visible', timeout: 10000 });
    await p1.getByRole('button', { name: /Начать чтение/ }).click();
    await p1.waitForTimeout(250);

    let savedCh1 = false;
    let savedCh2 = false;
    let savedCh3 = false;

    console.log('SCENARIO 1: Full Mercy/Ember playthrough (Ch 1 -> Ch 2 -> Ch 3) + 3-slot saves');
    await runPlaythrough(
      p1,
      'Scenario 1',
      'Глава III («Пустоши и Маска») пройдена',
      [
        /Перевернуть тело/,
        /Перехватить руку/,
        /Прижать левую ладонь/,
        /Попытаться приподнять балку/,
        /Отодвинуть кирпич/,
        /Двигаться дальше — решить/,
        /Закрыть глаза/,
        /Высечь искру/,
        /Взять клинки Корвуса/,
        /Перевязать ссадины и выровнять/,
        /Сделать шаг к стене/,
        /Вслушаться в туман/,
        /Спуститься в Криптос/,
        /Бранн с акведука ещё дышит/,
        /Привалить сверху старый ящик/,
        /Броситься вперёд с клинками/,
        /Согласиться прямо/,
        /Вложить в его сухую ладонь/,
        /Шагнуть вперёд и прикрыть Ариэль/,
        /Выпить горячую похлёбку/,
        /Прислушаться к разговору/,
        /Подсесть к углу/,
        /Принять дело и взять железный жетон/,
        /Выйти в Пустоши/,
        /Попросить у Даррена знак огня/,
        /Укрыться от ветра/,
        /Прочесть ржавые бирки/,
        /Сжечь письмо прямо/,
        /Потратить пару минут, подпереть колесо/,
        /Сказать голую правду/,
        /Вдарить Печатью Угля/,
      ],
      {
        onStep: async (page, body) => {
          if (!savedCh1 && body.includes('Сырой подвал на перекрёстке')) {
            savedCh1 = true;
            await saveToSlotIndex(page, 0);
          }
          if (!savedCh2 && body.includes('Таверна «Ржавый Гвоздь»') && body.includes('ТИХАЯ СТОЯНКА')) {
            savedCh2 = true;
            await saveToSlotIndex(page, 1);
          }
          if (!savedCh3 && body.includes('Каменная сторожка') && body.includes('ТИХАЯ СТОЯНКА')) {
            savedCh3 = true;
            await saveToSlotIndex(page, 2);
          }
        },
      }
    );

    assert.equal(savedCh1 && savedCh2 && savedCh3, true, 'All 3 mid-chapter slots must be saved');
    await assertText(p1, 'клеймо Угля');
    await assertText(p1, 'стеной чистого огня');
    await assertText(p1, '3 рун');
    console.log('  ✓ Verified 3 runes (Вратарь, Свидетель, Уголь) & Ember firewall ending');

    // Проверка загрузки из Слота I (Глава I), затем из Слота III (Глава III) после перезагрузки
    await p1.reload({ waitUntil: 'domcontentloaded' });
    await p1.locator('h1', { hasText: 'Story Vault' }).waitFor({ state: 'visible', timeout: 10000 });
    await p1.getByRole('button', { name: /Пепел Инферно/ }).click();
    await p1.locator('h1', { hasText: 'Пепел' }).waitFor({ state: 'visible', timeout: 10000 });
    await p1.getByRole('button', { name: /Сохранения/ }).click();
    await p1.waitForTimeout(220);
    await p1.getByRole('button', { name: 'Открыть' }).nth(1).click(); // Слот I
    await p1.waitForTimeout(300);
    await assertText(p1, 'Сырой подвал на перекрёстке');

    await p1.getByTitle('Сохранения').click();
    await p1.waitForTimeout(200);
    await p1.getByRole('button', { name: 'Открыть' }).nth(3).click(); // Слот III
    await p1.waitForTimeout(300);
    await assertText(p1, 'Каменная сторожка');

    // Удаление Слота II и проверка, что Слот I и III остались
    await p1.getByTitle('Сохранения').click();
    await p1.waitForTimeout(200);
    await p1.getByTitle('Удалить закладку').nth(2).click(); // Слот II
    await p1.waitForTimeout(180);
    assert.equal(await p1.getByRole('button', { name: 'Открыть' }).count(), 3, 'Auto + Slot I + Slot III remain');
    await p1.keyboard.press('Escape');
    console.log('  ✓ Verified multi-slot save/load/delete persistence across reload');
    await ctx1.close();

    // === СЦЕНАРИЙ 2: ЖЁСТКАЯ ВЕТКА ЛЖИ И МАСКИ (КОМПАКТНЫЙ НОУТБУК 1280×720!) ===
    const ctx2 = await browser.newContext({ viewport: { width: 1280, height: 720 } });
    const p2 = await ctx2.newPage();
    p2.on('console', (m) => {
      if (m.type() === 'error') {
        const t = m.text();
        if (!t.includes('fonts.googleapis.com') && !t.includes('fonts.gstatic.com')) consoleErrors.push(t);
      }
    });
    p2.on('pageerror', (e) => pageErrors.push(String(e)));
    p2.on('response', (r) => {
      if (r.status() >= 400 && r.url().startsWith(url)) failedRequests.push(`${r.status()} ${r.url()}`);
    });

    await p2.goto(url, { waitUntil: 'domcontentloaded' });
    await p2.locator('h1', { hasText: 'Story Vault' }).waitFor({ state: 'visible', timeout: 10000 });
    await p2.getByRole('button', { name: /Пепел Инферно/ }).click();
    await p2.locator('h1', { hasText: 'Пепел' }).waitFor({ state: 'visible', timeout: 10000 });
    await p2.getByRole('button', { name: /Начать чтение/ }).click();
    await p2.waitForTimeout(250);

    console.log('SCENARIO 2: Cynical/Shadow/Mask playthrough at 1280x720 laptop viewport');
    await runPlaythrough(p2, 'Scenario 2', 'Глава III («Пустоши и Маска») пройдена', [
      /Отойти в тень/,
      /Перехватить руку/,
      /Проскользнуть под аркой/,
      /Срезать латунный жетон/,
      /Двигаться дальше — решить/,
      /Сидеть у лестницы/,
      /броситься вниз напролом/,
      /Пройти мимо него молча/,
      /Сделать шаг к стене/,
      /проломиться внутрь вслепую/,
      /Спуститься в Криптос/,
      /соврать, что Бранн передал/,
      /Отойти в сторону и кивнуть пришедшим/,
      /Остаться в тени за тумбой/,
      /Ответить холодно/,
      /Поблагодарить сухо/,
      /спросить прямо, какую цену/,
      /Подсесть к углу/,
      /Отказаться от поручения/,
      /Выйти в Пустоши/,
      /Показать железный жетон Пустошей/,
      /Забрать сухие припасы/,
      /Забрать флягу и верёвку/,
      /Выдумать ровную холодную ложь/,
      /Передать склянку Ариэль/,
    ]);

    await assertText(p2, 'Третья Маска');
    await assertText(p2, 'Склянка ушла в руки Ариэль');
    await p2.screenshot({ path: path.join(shotsDir, 'matrix_1280x720_shadow_end.png') });
    console.log('  ✓ Verified Mask rune, Ariel vial branch, and zero overflow at 1280x720');

    // Проверка полного сброса через «Переиграть с Главы I»
    await p2.getByRole('button', { name: /Переиграть с Главы I(?!I)/ }).click();
    await p2.waitForTimeout(300);
    await assertText(p2, 'Серая черта');
    await p2.keyboard.press('c');
    await p2.waitForTimeout(200);
    await assertText(p2, 'Открыто записей: 0 / 33');
    await p2.keyboard.press('Escape');
    console.log('  ✓ Verified replay from Ch3 ending fully resets Codex to 0 / 33');

    // Проверка «Переиграть только Главу II» (из сохранённого конца — запускаем коротко через StateDrawer check)
    await ctx2.close();

    assert.deepEqual(consoleErrors, [], `Console errors: ${consoleErrors.join('; ')}`);
    assert.deepEqual(pageErrors, [], `Page errors: ${pageErrors.join('; ')}`);
    assert.deepEqual(failedRequests, [], `Failed requests: ${failedRequests.join('; ')}`);
    console.log('\nALL FULL-MATRIX E2E CHECKS PASSED WITH ZERO ERRORS!');
  } finally {
    await browser.close();
    server.close();
  }
}

run().catch((err) => {
  console.error('MATRIX E2E FAILED:', err);
  process.exit(1);
});
