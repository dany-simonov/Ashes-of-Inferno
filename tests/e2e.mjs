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
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error('Chrome/Edge not found');
}

async function run() {
  const { server, url } = await startStaticServer();
  const executablePath = findBrowser();
  const browser = await chromium.launch({ executablePath, headless: true });

  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];

  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const text = msg.text();
        // игнорируем внешние Google Fonts если сеть ограничена, всё локальное проверяем жёстко
        if (!text.includes('fonts.googleapis.com') && !text.includes('fonts.gstatic.com')) {
          consoleErrors.push(text);
        }
      }
    });
    page.on('pageerror', (err) => pageErrors.push(String(err)));
    page.on('response', (res) => {
      if (res.status() >= 400) {
        console.log('HTTP ERROR:', res.status(), res.url());
        if (res.url().startsWith(url)) {
          failedRequests.push(`${res.status()} ${res.url()}`);
        }
      }
    });

    // 1. Главное меню
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.locator('h1', { hasText: 'Пепел' }).waitFor({ state: 'visible', timeout: 10000 });
    await page.waitForTimeout(550);
    await assertText(page, 'Пепел');
    await assertText(page, 'Инферно');
    await assertText(page, 'Начать чтение');
    assert.equal(await page.getByRole('button', { name: /Продолжить/ }).count(), 0, 'Continue must be hidden before any save');
    await page.screenshot({ path: path.join(shotsDir, '01_main_menu.png') });
    console.log('PASS 1: Main menu rendered cleanly');

    // Проверка переключения звука
    const soundBtn = page.getByRole('button', { name: /^(Звук|Тишина)$/ });
    await soundBtn.click();
    await assertText(page, 'Тишина');
    await soundBtn.click();
    await assertText(page, 'Звук');
    console.log('PASS 2: Sound toggle works');

    // 2. Кодекс из меню (должно быть 0 / 5 — никаких спойлеров в начале!)
    await page.getByRole('button', { name: /Кодекс/ }).click();
    await page.waitForTimeout(250);
    await assertText(page, 'Открыто записей: 0 / 5');
    await page.getByRole('button', { name: 'Руны', exact: true }).click();
    await assertText(page, 'Неизвестная запись');
    await page.getByRole('button', { name: 'Всё', exact: true }).click();
    await page.screenshot({ path: path.join(shotsDir, '02_codex.png') });
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    console.log('PASS 3: Codex starts empty (0 / 5) with no spoilers & filters work');

    // 3. Настройки + сохранение между перезагрузками
    await page.getByRole('button', { name: /Настройки/ }).click();
    await page.waitForTimeout(250);
    await page.getByRole('button', { name: /Тёплый пепел/ }).click();
    await page.getByRole('button', { name: /Строгий гротеск/ }).click();
    await page.getByRole('button', { name: /Узкая/ }).click();
    await page.screenshot({ path: path.join(shotsDir, '03_settings_reading.png') });

    await page.locator('button.stone-tab', { hasText: 'Звук' }).click();
    await page.waitForTimeout(150);
    await page.getByRole('button', { name: 'Атмосфера и данные' }).click();
    await page.waitForTimeout(150);
    await page.getByRole('button', { name: /Частицы пепла/ }).click();
    await page.screenshot({ path: path.join(shotsDir, '04_settings_atmosphere.png') });
    await page.getByRole('button', { name: 'Готово' }).click();

    // Перезагрузка проверяет localStorage настроек
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('h1', { hasText: 'Пепел' }).waitFor({ state: 'visible', timeout: 10000 });
    await page.getByRole('button', { name: /Настройки/ }).click();
    const storedSettings = await page.evaluate(() => JSON.parse(localStorage.getItem('ashes_of_inferno_settings_v04') || '{}'));
    assert.equal(storedSettings.contrast, 'sepia');
    assert.equal(storedSettings.fontFamily, 'sans');
    assert.equal(storedSettings.readingWidth, 'narrow');
    assert.equal(storedSettings.particlesEnabled, false);
    await page.getByRole('button', { name: 'По умолчанию' }).click();
    await page.getByRole('button', { name: 'Готово' }).click();
    console.log('PASS 4: Settings tabs, toggles, persistence, and reset work');

    // 4. Формат 2 — Разворот
    await page.getByRole('button', { name: /Начать чтение/ }).click();
    await page.waitForTimeout(450);
    await assertText(page, 'Образец системы');
    await page.screenshot({ path: path.join(shotsDir, '05_spread.png') });
    console.log('PASS 5: Spread format rendered');

    // 5. Формат 1 — Полоса чтения + проверка защиты от двойного Space
    const openBtn = page.getByRole('button', { name: /Открыть полосу чтения/ });
    await openBtn.click();
    await page.waitForTimeout(400);
    await assertText(page, 'Полоса чтения');
    await page.screenshot({ path: path.join(shotsDir, '06_narrative.png') });

    // Нажимаем кнопку Дальше и затем Space с фокусом на кнопке — НЕ должно перескочить через диалог!
    const nextBtn = page.getByRole('button', { name: /Дальше/ });
    await nextBtn.focus();
    await page.keyboard.press('Space');
    await page.waitForTimeout(400);
    await assertText(page, 'Корвус');
    await assertText(page, 'Разговор');
    const portraitLoaded = await page.locator('img[alt="Корвус"]').evaluate((img) => img.complete && img.naturalWidth > 0);
    assert.equal(portraitLoaded, true, 'Korvus portrait must load completely');
    await page.screenshot({ path: path.join(shotsDir, '07_dialogue.png') });
    console.log('PASS 6: Narrative & Dialogue formats + Korvus portrait + no double-skip Space');

    // 6. Формат 3 — Развилка + закрытые варианты
    await page.getByRole('button', { name: /Дальше/ }).click();
    await page.waitForTimeout(400);
    await assertText(page, 'Переломный выбор');
    await assertText(page, 'Нужна Печать Угля');
    await assertText(page, 'Нужна Третья Маска');
    const lockedBtn = page.getByRole('button', { name: /Зажечь Уголь/ });
    assert.equal(await lockedBtn.isDisabled(), true, 'Locked choice button must be disabled');
    await page.screenshot({ path: path.join(shotsDir, '08_choice.png') });

    // Проверка Кодекса прямо перед развилкой: открыт только Корвус (1/5), про Три Уровня ничего нет!
    await page.keyboard.press('c');
    await page.waitForTimeout(200);
    await assertText(page, 'Открыто записей: 1 / 5');
    await assertText(page, 'Корвус');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(150);

    // 7. Выбор ветки А (забрать пластинку) -> проверка toast + изменений характеристик
    await page.getByRole('button', { name: /Забрать пластинку силой/ }).click();
    await page.waitForTimeout(350);
    await assertText(page, 'Открыто клеймо: Свидетель');
    await assertText(page, 'Потрёпан');
    await assertText(page, '70%');
    console.log('PASS 7: Choice branch A mutates body, mind, toast, and runes');

    // 8. Формат 5 — Тихая стоянка + Состояние + Кодекс
    await page.getByRole('button', { name: /Дальше/ }).click();
    await page.waitForTimeout(400);
    await assertText(page, 'Тихая стоянка');
    await assertText(page, '4 зап. · 2 рун');
    await page.screenshot({ path: path.join(shotsDir, '09_camp.png') });

    // Открываем Состояние клавишей R
    await page.keyboard.press('r');
    await page.waitForTimeout(300);
    await assertText(page, '2 / 7');
    await assertText(page, 'Свидетель');
    await assertText(page, 'Долг: 2');
    await page.screenshot({ path: path.join(shotsDir, '10_state_drawer.png') });
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);

    // Открываем Кодекс клавишей C
    await page.keyboard.press('c');
    await page.waitForTimeout(250);
    await assertText(page, 'Открыто записей: 4 / 5');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    console.log('PASS 8: Camp, StateDrawer (R), and CodexDrawer (C) match 100%');

    // 9. Проверка отдыха у костра
    await page.getByRole('button', { name: /Перевязать запястье/ }).click();
    await page.waitForTimeout(350);
    await assertText(page, 'Цел');
    await assertText(page, '80%');
    assert.equal(await page.getByRole('button', { name: /Перевязать запястье/ }).count(), 0);
    console.log('PASS 9: Camp rest restores body to Цел and mind to 80%');

    // 10. Ручное сохранение в Слот I + перезагрузка + загрузка
    await page.getByTitle('Сохранения').click();
    await page.waitForTimeout(300);
    const saveBtns = page.getByRole('button', { name: 'Сохранить', exact: true });
    await saveBtns.first().click();
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(shotsDir, '11_saves_modal.png') });
    await page.keyboard.press('Escape');

    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('h1', { hasText: 'Пепел' }).waitFor({ state: 'visible', timeout: 10000 });
    await page.waitForTimeout(350);
    await assertText(page, 'Продолжить');
    await page.screenshot({ path: path.join(shotsDir, '12_main_menu_with_continue.png') });

    await page.getByRole('button', { name: /Продолжить/ }).click();
    await page.waitForTimeout(400);
    await assertText(page, 'Тихая стоянка');
    await assertText(page, 'Цел');
    await assertText(page, '80%');
    await assertText(page, '4 зап. · 2 рун');
    console.log('PASS 10: Manual save + full reload + Continue restores exact scene & state');

    // 11. Проверка очистки сохранений
    await page.keyboard.press('Escape');
    await page.waitForTimeout(250);
    await page.getByRole('button', { name: /Настройки/ }).click();
    await page.getByRole('button', { name: 'Атмосфера и данные' }).click();
    await page.getByRole('button', { name: 'Очистить' }).click();
    await page.getByRole('button', { name: 'Точно удалить' }).click();
    await page.getByRole('button', { name: 'Готово' }).click();
    await page.waitForTimeout(200);
    assert.equal(await page.getByRole('button', { name: /Продолжить/ }).count(), 0, 'Continue must disappear after clearing saves');
    console.log('PASS 11: Clear all saves with double confirm works');

    assert.deepEqual(consoleErrors, [], `Console errors: ${consoleErrors.join('; ')}`);
    assert.deepEqual(pageErrors, [], `Page errors: ${pageErrors.join('; ')}`);
    assert.deepEqual(failedRequests, [], `Failed local requests: ${failedRequests.join('; ')}`);
    console.log('\nALL 11 E2E CHECKS PASSED WITH ZERO ERRORS!');
  } finally {
    await browser.close();
    server.close();
  }
}

async function assertText(page, expected) {
  const body = await page.locator('body').innerText();
  assert.ok(
    body.toLowerCase().includes(expected.toLowerCase()),
    `Expected text not found on page: "${expected}"\nActual snippet: ${body.slice(0, 260)}`
  );
}

run().catch((err) => {
  console.error('E2E FAILED:', err);
  process.exit(1);
});
