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
        if (!text.includes('fonts.googleapis.com') && !text.includes('fonts.gstatic.com')) {
          consoleErrors.push(text);
        }
      }
    });
    page.on('pageerror', (err) => pageErrors.push(String(err)));
    page.on('response', (res) => {
      if (res.status() >= 400) {
        if (res.url().startsWith(url)) {
          failedRequests.push(`${res.status()} ${res.url()}`);
        }
      }
    });

    // 1. Общая полка Story Vault -> Настройки меню (версия v1.6) -> Главное меню «Пепла Инферно»
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.locator('h1', { hasText: 'Story' }).waitFor({ state: 'visible', timeout: 10000 });
    await page.waitForTimeout(450);
    assert.equal(await page.getByRole('button', { name: /Первый спуск/ }).isDisabled(), false);
    assert.equal(await page.getByRole('button', { name: /Седьмая Октава/ }).isDisabled(), false);
    await page.screenshot({ path: path.join(shotsDir, 'v16_01_library.png') });
    await page.getByRole('button', { name: /Настройки меню/ }).click();
    await page.waitForTimeout(220);
    await assertText(page, 'Пылинки в свете');
    await assertText(page, 'v4.0.0');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(180);
    await page.getByRole('button', { name: /Пепел Инферно/ }).click();
    await page.locator('h1', { hasText: 'Пепел' }).waitFor({ state: 'visible', timeout: 10000 });
    await page.waitForTimeout(250);
    await assertText(page, 'Глава I · Пробуждение в пепле');
    assert.equal(await page.getByRole('button', { name: /Продолжить/ }).count(), 0);
    // Проверка возврата в библиотеку и обратно
    await page.getByRole('button', { name: /Библиотека/ }).click();
    await page.locator('h1', { hasText: 'Story' }).waitFor({ state: 'visible', timeout: 5000 });
    await page.getByRole('button', { name: /Пепел Инферно/ }).click();
    await page.locator('h1', { hasText: 'Пепел' }).waitFor({ state: 'visible', timeout: 5000 });
    await page.getByRole('button', { name: /Выбор главы/ }).click();
    await page.waitForTimeout(260);
    await assertText(page, 'Прыжок к началу любой главы (I–VI)');
    await assertText(page, 'Цена Корвуса');
    await page.screenshot({ path: path.join(shotsDir, 'v11_01_chapters_modal.png') });
    await page.keyboard.press('Escape');
    await page.waitForTimeout(180);
    await page.getByRole('button', { name: /Кодекс/ }).click();
    await page.waitForTimeout(220);
    await assertText(page, 'Открыто записей: 0 / 33');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(180);
    console.log('PASS 1: Story Vault library, main menu v1.2, Chapters modal, & empty Codex (0 / 33)');

    // 2. Запуск Главы I (0 рун, чистые Нити сил)
    await page.getByRole('button', { name: /Начать чтение/ }).click();
    await page.waitForTimeout(350);
    await assertText(page, 'Серая черта');
    await page.keyboard.press('r');
    await page.waitForTimeout(220);
    await assertText(page, '0 / 7');
    await assertText(page, 'Нити ещё не сплетены');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(150);
    await page.screenshot({ path: path.join(shotsDir, 'ch01_01_spread.png') });
    console.log('PASS 2: Chapter 1 spread starts with 0 runes & hidden faction threads');

    // 3. Читаем до выбора у телеги -> берём предметы -> встречаем Корвуса
    await page.getByRole('button', { name: /Скрыть текст/ }).click();
    await page.waitForTimeout(550);
    await assertText(page, 'Показать текст');
    await page.screenshot({ path: path.join(shotsDir, 'v16_02_inspect_bg.png') });
    await page.keyboard.press('h');
    await page.waitForTimeout(450);
    await page.getByRole('button', { name: /Открыть глаза/ }).click();
    await page.waitForTimeout(450);
    await assertText(page, 'Сначала вернулся вкус');
    await page.screenshot({ path: path.join(shotsDir, 'v16_03_blurred_reading.png') });

    // Проверка защиты от двойного срабатывания Space
    const btn = page.getByRole('button', { name: /Дальше/ });
    await btn.focus();
    await page.keyboard.press('Space');
    await page.waitForTimeout(250);
    await assertText(page, 'Подняться удалось со второго раза');
    await page.getByRole('button', { name: /Дальше/ }).click(); // cart_body
    await page.waitForTimeout(200);
    await page.getByRole('button', { name: /Дальше/ }).click(); // corpse_choice
    await page.waitForTimeout(250);
    await assertText(page, 'Переломный выбор');
    await page.getByRole('button', { name: /Перевернуть тело/ }).click();
    await page.waitForTimeout(250);
    await assertText(page, 'Найдено: шило');
    await page.getByRole('button', { name: /Дальше/ }).click(); // korvus_arrives
    await page.waitForTimeout(300);
    await assertText(page, 'Корвус');
    await page.screenshot({ path: path.join(shotsDir, 'ch01_03_korvus.png') });
    console.log('PASS 3: Corpse choice, items, and Korvus dialogue work');

    // 4. Взять пластинку у Корвуса -> пережить арку -> получить Вратарь + Свидетель
    await page.getByRole('button', { name: /Дальше/ }).click(); // korvus_choice
    await page.waitForTimeout(200);
    await page.getByRole('button', { name: /Перехватить руку/ }).click();
    await page.waitForTimeout(250);
    await assertText(page, 'Свидетель');
    await page.getByRole('button', { name: /Дальше/ }).click(); // leaves
    await page.waitForTimeout(200);
    await page.getByRole('button', { name: /Дальше/ }).click(); // iron_arch spread
    await page.waitForTimeout(200);
    await page.getByRole('button', { name: /Подойти к железу/ }).click();
    await page.waitForTimeout(200);
    await page.getByRole('button', { name: /Дальше/ }).click(); // arch_choice
    await page.waitForTimeout(200);
    await page.getByRole('button', { name: /Прижать левую ладонь/ }).click();
    await page.waitForTimeout(250);
    await assertText(page, 'Вратарь');
    console.log('PASS 4: Both runes (Свидетель & Вратарь) burned properly');

    // 5. Сохранение в Слот I, перезагрузка и Продолжить
    await page.getByTitle('Сохранения').click();
    await page.waitForTimeout(220);
    await page.getByRole('button', { name: 'Сохранить', exact: true }).first().click();
    await page.waitForTimeout(180);
    await page.keyboard.press('Escape');

    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('h1', { hasText: 'Story' }).waitFor({ state: 'visible', timeout: 10000 });
    await page.getByRole('button', { name: /Пепел Инферно/ }).click();
    await page.locator('h1', { hasText: 'Пепел' }).waitFor({ state: 'visible', timeout: 10000 });
    await page.getByRole('button', { name: /Продолжить/ }).click();
    await page.waitForTimeout(300);
    await assertText(page, '2 рун');
    console.log('PASS 5: Mid-Chapter 1 save, reload, and Continue restore exact state');

    // 6. Доход до Тихой стоянки, Акведука (проверка locked-выбора Угля) и финала Главы I
    let guard = 0;
    while (guard < 60) {
      guard++;
      const text = await page.locator('body').innerText();
      if (text.includes('Глава I («Серая черта») пройдена')) break;
      const lockedFire = page.getByRole('button', { name: /Выжечь тварь сухим пламенем/ });
      if (await lockedFire.count() > 0) {
        assert.equal(await lockedFire.isDisabled(), true, 'Locked Ember rune choice must be disabled');
        await page.screenshot({ path: path.join(shotsDir, 'ch01_04_troll.png') });
        await page.getByRole('button', { name: /Высечь искру/ }).click();
      } else if (await page.getByRole('button', { name: /Попытаться приподнять балку/ }).count() > 0) {
        await page.getByRole('button', { name: /Попытаться приподнять балку/ }).click();
      } else if (await page.getByRole('button', { name: /Двигаться дальше — решить/ }).count() > 0) {
        await page.getByRole('button', { name: /Двигаться дальше — решить/ }).click();
      } else if (await page.getByRole('button', { name: /Отодвинуть кирпич/ }).count() > 0) {
        await page.getByRole('button', { name: /Отодвинуть кирпич/ }).click();
      } else if (await page.getByRole('button', { name: /Сделать шаг к стене/ }).count() > 0) {
        await page.getByRole('button', { name: /Сделать шаг к стене/ }).click();
      } else {
        const firstUnlocked = page.locator('main button:not([disabled])').last();
        await firstUnlocked.click();
      }
      await page.waitForTimeout(160);
    }

    await assertText(page, 'Глава I («Серая черта») пройдена');
    await page.screenshot({ path: path.join(shotsDir, 'ch01_05_ending.png') });
    console.log('PASS 6: Full browser playthrough reaches Chapter 1 ending cleanly');

    // 7. Продолжаем прямо в Главу II («Город без неба») и проходим до конца!
    await page.getByRole('button', { name: /Спуститься в Криптос/ }).click();
    await page.waitForTimeout(350);
    await assertText(page, 'Город без неба');
    await page.screenshot({ path: path.join(shotsDir, 'ch02_01_spread.png') });

    let guard2 = 0;
    let capturedAriel = false;
    let capturedZakaria = false;
    let capturedTavern = false;
    while (guard2 < 80) {
      guard2++;
      const text = await page.locator('body').innerText();
      if (text.includes('Глава II («Город без неба») пройдена')) break;

      if (!capturedAriel && text.includes('Ариэль') && text.includes('РАЗГОВОР')) {
        capturedAriel = true;
        await page.screenshot({ path: path.join(shotsDir, 'ch02_02_ariel.png') });
      }
      if (!capturedZakaria && text.includes('Закария') && text.includes('ПЕРЕЛОМНЫЙ ВЫБОР')) {
        capturedZakaria = true;
        await page.screenshot({ path: path.join(shotsDir, 'ch02_03_zakaria.png') });
      }
      if (!capturedTavern && text.includes('Тихая стоянка') && text.includes('Ржавый Гвоздь')) {
        capturedTavern = true;
        await page.screenshot({ path: path.join(shotsDir, 'ch02_04_tavern.png') });
      }

      const clickIf = async (re) => {
        const l = page.getByRole('button', { name: re });
        if ((await l.count()) > 0 && !(await l.first().isDisabled())) {
          await l.first().click();
          return true;
        }
        return false;
      };

      const clicked =
        (await clickIf(/Бранн с акведука/)) ||
        (await clickIf(/Привалить сверху старый ящик/)) ||
        (await clickIf(/Броситься вперёд с клинками/)) ||
        (await clickIf(/Согласиться прямо/)) ||
        (await clickIf(/Вложить в его сухую ладонь/)) ||
        (await clickIf(/Шагнуть вперёд и прикрыть Ариэль/)) ||
        (await clickIf(/Прислушаться к разговору/)) ||
        (await clickIf(/Подсесть к углу/)) ||
        (await clickIf(/Потребовать правду о двойнике/));

      if (!clicked) {
        const firstUnlocked = page.locator('main button:not([disabled])').last();
        await firstUnlocked.click();
      }
      await page.waitForTimeout(160);
    }

    await assertText(page, 'Глава II («Город без неба») пройдена');
    await page.screenshot({ path: path.join(shotsDir, 'ch02_05_ending.png') });
    console.log('PASS 7: Full browser playthrough reaches Chapter 2 ending cleanly');

    // 8. Идём дальше в Главу III («Пустоши и Маска») и доходим до финала!
    await page.getByRole('button', { name: /Выйти в Пустоши/ }).click();
    await page.waitForTimeout(350);
    await assertText(page, 'Пустоши и Маска');
    await page.screenshot({ path: path.join(shotsDir, 'ch03_01_spread.png') });

    let guard3 = 0;
    let capturedDarren = false;
    let capturedMaska = false;
    let capturedFamir = false;
    while (guard3 < 80) {
      guard3++;
      const text = await page.locator('body').innerText();
      if (text.includes('Глава III («Пустоши и Маска») пройдена')) break;

      if (!capturedDarren && text.includes('Даррен Угленосец') && text.includes('РАЗГОВОР')) {
        capturedDarren = true;
        await page.screenshot({ path: path.join(shotsDir, 'ch03_02_darren.png') });
      }
      if (!capturedMaska && text.includes('Маска') && text.includes('ПЕРЕЛОМНЫЙ ВЫБОР')) {
        capturedMaska = true;
        await page.screenshot({ path: path.join(shotsDir, 'ch03_03_maska.png') });
      }
      if (!capturedFamir && text.includes('Фамир') && text.includes('ПЕРЕЛОМНЫЙ ВЫБОР')) {
        capturedFamir = true;
        await page.screenshot({ path: path.join(shotsDir, 'ch03_04_famir_choice.png') });
      }

      const clickIf = async (re) => {
        const l = page.getByRole('button', { name: re });
        if ((await l.count()) > 0 && !(await l.first().isDisabled())) {
          await l.first().click();
          return true;
        }
        return false;
      };

      const clicked =
        (await clickIf(/Попросить у Даррена знак огня/)) ||
        (await clickIf(/Прочесть ржавые бирки/)) ||
        (await clickIf(/Сломать чёрную печать/)) ||
        (await clickIf(/Выдумать ровную холодную ложь/)) ||
        (await clickIf(/Вдарить Печатью Угля/)) ||
        (await clickIf(/Выхватить склянку/));

      if (!clicked) {
        const firstUnlocked = page.locator('main button:not([disabled])').last();
        await firstUnlocked.click();
      }
      await page.waitForTimeout(160);
    }

    await assertText(page, 'Глава III («Пустоши и Маска») пройдена');
    await page.screenshot({ path: path.join(shotsDir, 'ch03_05_ending.png') });
    console.log('PASS 8: Full browser playthrough reaches Chapter 3 ending cleanly');

    // 9. Переходим в Главу IV («Кровь на столе перемирия») и доходим до Берега Переправы!
    await page.getByRole('button', { name: /Вернуться в «Ржавый Гвоздь»/ }).click();
    await page.waitForTimeout(350);
    await assertText(page, 'Кровь на столе перемирия');
    await page.screenshot({ path: path.join(shotsDir, 'ch04_01_spread.png') });

    let guard4 = 0;
    let capturedTruceTable = false;
    let capturedHekata = false;
    let capturedRiver = false;
    while (guard4 < 115) {
      guard4++;
      const text = await page.locator('body').innerText();
      if (text.includes('Глава IV («Кровь на столе перемирия») пройдена')) break;

      if (!capturedTruceTable && text.includes('СТОЛ ПЕРЕМИРИЯ')) {
        capturedTruceTable = true;
        await page.screenshot({ path: path.join(shotsDir, 'v11_02_truce_table.png') });
      }
      if (!capturedHekata && text.includes('Геката') && text.includes('РАЗГОВОР')) {
        capturedHekata = true;
        await page.screenshot({ path: path.join(shotsDir, 'ch04_02_hekata.png') });
      }
      if (!capturedRiver && text.includes('Берег Переправы') && text.includes('ТИХАЯ СТОЯНКА')) {
        capturedRiver = true;
        await page.screenshot({ path: path.join(shotsDir, 'ch04_03_river_camp.png') });
      }

      const clickIf = async (re) => {
        const l = page.getByRole('button', { name: re });
        if ((await l.count()) > 0 && !(await l.first().isDisabled())) {
          await l.first().click();
          return true;
        }
        return false;
      };

      const clicked =
        (await clickIf(/Напомнить о Бранне/)) ||
        (await clickIf(/Присесть рядом, выслушать/)) ||
        (await clickIf(/Пообещать Хельде удержать порог/)) ||
        (await clickIf(/Бросить на стол перехваченное письмо/)) ||
        (await clickIf(/Заглянуть прямо в её фонарь/)) ||
        (await clickIf(/Упереть ладонь с Печатью Угля/)) ||
        (await clickIf(/Взять медную монету с выступа/)) ||
        (await clickIf(/Спуститься к чёрной воде/));

      if (!clicked) {
        const firstUnlocked = page.locator('main button:not([disabled])').last();
        await firstUnlocked.click();
      }
      await page.waitForTimeout(160);
    }

    await assertText(page, 'Глава IV («Кровь на столе перемирия») пройдена');
    await page.screenshot({ path: path.join(shotsDir, 'ch04_04_ending.png') });
    console.log('PASS 9: Full browser playthrough reaches Chapter 4 ending cleanly');

    // 10. Переходим в Главу V («Переправа») и собираем все 7 рун!
    await page.getByRole('button', { name: /Ступить в узкую лодку/ }).click();
    await page.waitForTimeout(350);
    await assertText(page, 'Переправа');
    await page.screenshot({ path: path.join(shotsDir, 'ch05_01_boat.png') });

    let guard5 = 0;
    let capturedRupture = false;
    let capturedHall = false;
    let capturedKorvus = false;
    while (guard5 < 115) {
      guard5++;
      const text = await page.locator('body').innerText();
      if (text.includes('Глава V («Переправа») пройдена')) break;

      if (!capturedRupture && text.includes('Солнечная комната')) {
        capturedRupture = true;
        await page.screenshot({ path: path.join(shotsDir, 'ch05_02_reverse.png') });
      }
      if (!capturedHall && text.includes('ЗАЛ ОТРЕЗАННЫХ ИМЁН')) {
        capturedHall = true;
        await page.screenshot({ path: path.join(shotsDir, 'v11_03_hall_of_names.png') });
      }
      if (!capturedKorvus && text.includes('Три фонаря на его поясе горели')) {
        capturedKorvus = true;
        await page.screenshot({ path: path.join(shotsDir, 'ch05_03_korvus_lit.png') });
      }

      const clickIf = async (re) => {
        const l = page.getByRole('button', { name: re });
        if ((await l.count()) > 0 && !(await l.first().isDisabled())) {
          await l.first().click();
          return true;
        }
        return false;
      };

      const clicked =
        (await clickIf(/Опустить в углубление медную монету/)) ||
        (await clickIf(/Опустить над водой предплечье/)) ||
        (await clickIf(/Коснуться края треснувшего колокола/)) ||
        (await clickIf(/Присесть рядом без оружия/)) ||
        (await clickIf(/Осмотреть все метки на коже/)) ||
        (await clickIf(/Войти в Зал отрезанных имён/)) ||
        (await clickIf(/Пропустить голос залы сквозь Оболонь/));

      if (!clicked) {
        const firstUnlocked = page.locator('main button:not([disabled])').last();
        await firstUnlocked.click();
      }
      await page.waitForTimeout(160);
    }

    await assertText(page, 'Глава V («Переправа») пройдена');
    await assertText(page, '7 рун');
    await page.screenshot({ path: path.join(shotsDir, 'ch05_04_ending.png') });
    console.log('PASS 10: Full browser playthrough completes Chapter 5 with ALL 7 RUNES!');

    // 11. Финальная Глава VI («Цена Корвуса») -> Истинная концовка V из V!
    await page.getByRole('button', { name: /Принять последний разговор/ }).click();
    await page.waitForTimeout(350);
    await assertText(page, 'Цена Корвуса');

    let guard6 = 0;
    let capturedDoor = false;
    let capturedTrue = false;
    while (guard6 < 80) {
      guard6++;
      const text = await page.locator('body').innerText();
      if (text.includes('Вы завершили «Пепел Инферно»')) break;

      if (!capturedDoor && text.includes('ТРЕТЬЯ ДВЕРЬ') && text.includes('Глухая плита')) {
        capturedDoor = true;
        await page.screenshot({ path: path.join(shotsDir, 'v11_04_third_door.png') });
      }
      if (!capturedTrue && text.includes('ИСТИННАЯ КОНЦОВКА')) {
        capturedTrue = true;
        await page.screenshot({ path: path.join(shotsDir, 'ch06_02_true_name.png') });
      }

      const clickIf = async (re) => {
        const l = page.getByRole('button', { name: re });
        if ((await l.count()) > 0 && !(await l.first().isDisabled())) {
          await l.first().click();
          return true;
        }
        return false;
      };

      const clicked =
        (await clickIf(/Сказать спокойно, что даже зажжённые фонари/)) ||
        (await clickIf(/Выйти на прямой камень/)) ||
        (await clickIf(/Произнести своё настоящее имя целиком/));

      if (!clicked) {
        const firstUnlocked = page.locator('main button:not([disabled])').last();
        await firstUnlocked.click();
      }
      await page.waitForTimeout(160);
    }

    await assertText(page, 'Вы завершили «Пепел Инферно»');
    await assertText(page, 'Настоящее имя');
    await page.screenshot({ path: path.join(shotsDir, 'ch06_03_credits.png') });
    console.log('PASS 11: Full browser playthrough unlocks TRUE ENDING «Настоящее имя» (V / V)!');

    assert.deepEqual(consoleErrors, [], `Console errors: ${consoleErrors.join('; ')}`);
    assert.deepEqual(pageErrors, [], `Page errors: ${pageErrors.join('; ')}`);
    assert.deepEqual(failedRequests, [], `Failed requests: ${failedRequests.join('; ')}`);
    console.log('\nALL CHAPTER 1 E2E CHECKS PASSED WITH ZERO ERRORS!');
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
  console.error('E2E FAILED:', err);
  process.exit(1);
});
