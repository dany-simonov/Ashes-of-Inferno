import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const shotDir = path.join(rootDir, 'tests/screenshots');
fs.mkdirSync(shotDir, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.mp3': 'audio/mpeg',
  '.svg': 'image/svg+xml',
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = (req.url || '/').split('?')[0];
      const filePath = path.join(distDir, reqPath === '/' ? 'index.html' : reqPath);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

async function getStoryChoices(page) {
  return page.evaluate(() => {
    return [...document.querySelectorAll('main button')]
      .filter((b) => !b.classList.contains('p-4'))
      .map((b, i) => ({ i, text: (b.textContent || '').trim() }))
      .filter((x) => x.text.length > 0 && x.text.length < 220);
  });
}

async function clickChoiceMatching(page, re) {
  const buttons = page.locator('main button:not(.p-4)');
  const count = await buttons.count();
  for (let i = 0; i < count; i++) {
    const txt = (await buttons.nth(i).textContent()) || '';
    if (re.test(txt)) {
      await buttons.nth(i).click();
      await page.waitForTimeout(160);
      return txt.trim();
    }
  }
  await buttons.first().click();
  await page.waitForTimeout(160);
  return 'FIRST';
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

const server = await startServer();
const { port } = server.address();
const url = `http://127.0.0.1:${port}/`;

const browser = await chromium.launch({ executablePath: findBrowser(), headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const consoleErrors = [];
const pageErrors = [];
const failedRequests = [];

page.on('console', (msg) => { if (msg.type() === 'error') { console.error('CONSOLE:', msg.text()); consoleErrors.push(msg.text()); } });
page.on('pageerror', (err) => { console.error('PAGEERROR:', err.message); pageErrors.push(err.message); });
page.on('response', (res) => { if (res.status() >= 400) { console.error('HTTP:', res.status(), res.url()); failedRequests.push(`${res.status()} ${res.url()}`); } });

try {
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(shotDir, 'descent_01_shelf.png') });

  // Open First Descent from shelf
  const shelfText = await page.evaluate(() => document.body.innerText);
  assert.ok(shelfText.includes('ПЕРВЫЙ СПУСК'), 'Shelf must display First Descent');
  await page.getByText('Первый спуск', { exact: false }).first().click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(shotDir, 'descent_02_menu.png') });

  // Check Chapters modal (all 3 chapters)
  await page.getByRole('button', { name: /Выбор главы|Главы/i }).first().click();
  await page.waitForTimeout(300);
  const modalText = (await page.evaluate(() => document.body.innerText)).toLowerCase();
  assert.ok(modalText.includes('первый фонарь: устье'));
  assert.ok(modalText.includes('второй фонарь: город под небом'));
  assert.ok(modalText.includes('третий фонарь: цена ключа'));
  await page.screenshot({ path: path.join(shotDir, 'descent_03_chapters.png') });
  await page.getByRole('button', { name: /Закрыть выбор главы/i }).click();
  await page.waitForTimeout(250);

  // Start new game
  await page.getByRole('button', { name: /Начать чтение/i }).click();
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(shotDir, 'descent_04_ch1_open.png') });

  // Check StateDrawer (Фонари и масло + Тяжесть ключа)
  await page.getByTitle(/Состояние/i).first().click();
  await page.waitForTimeout(300);
  const stateText = (await page.evaluate(() => document.body.innerText)).toLowerCase();
  assert.ok(stateText.includes('фонари и масло'));
  assert.ok(stateText.includes('тяжесть ключа'));
  await page.screenshot({ path: path.join(shotDir, 'descent_05_state.png') });
  await page.getByRole('button', { name: /Закрыть состояние/i }).click();
  await page.waitForTimeout(250);

  // Full playthrough Ch I -> Ch II -> Ch III -> Credits
  let reachedCredits = false;
  for (let step = 0; step < 90; step++) {
    const body = await page.evaluate(() => document.body.innerText);
    if (body.includes('Вы завершили «Первый спуск»')) {
      reachedCredits = true;
      break;
    }
    const choices = await getStoryChoices(page);
    if (choices.some((c) => /старому акведуку/.test(c.text))) await clickChoiceMatching(page, /старому акведуку/);
    else if (choices.some((c) => /кузнечный навес/.test(c.text))) await clickChoiceMatching(page, /кузнечный навес/);
    else if (choices.some((c) => /уступу/.test(c.text))) await clickChoiceMatching(page, /уступу/);
    else if (choices.some((c) => /Снять заслон/.test(c.text))) await clickChoiceMatching(page, /Снять заслон/);
    else if (choices.some((c) => /кузнечный двор Освина/.test(c.text))) await clickChoiceMatching(page, /кузнечный двор Освина/);
    else if (choices.some((c) => /переписную контору/.test(c.text))) await clickChoiceMatching(page, /переписную контору/);
    else if (choices.some((c) => /стройке харчевни/.test(c.text))) await clickChoiceMatching(page, /стройке харчевни/);
    else if (choices.some((c) => /галерею трещины/.test(c.text))) await clickChoiceMatching(page, /галерею трещины/);
    else if (choices.some((c) => /Иеремией и Гекатой/.test(c.text))) await clickChoiceMatching(page, /Иеремией и Гекатой/);
    else if (choices.some((c) => /Продать ключи/.test(c.text))) await clickChoiceMatching(page, /Продать ключи/);
    else await clickChoiceMatching(page, /.+/);
  }
  assert.ok(reachedCredits, 'Must reach First Descent credits');
  await page.screenshot({ path: path.join(shotDir, 'descent_06_credits.png') });

  // Verify 0 overflow & 0 broken images at 1280x720
  const checks = await page.evaluate(() => {
    const imgs = [...document.querySelectorAll('img')];
    const broken = imgs.filter((img) => img.naturalWidth === 0).map((img) => img.src);
    const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
    return { broken, overflow };
  });
  assert.equal(checks.broken.length, 0, `Broken images: ${checks.broken.join(', ')}`);
  assert.equal(checks.overflow, false, 'Horizontal overflow at 1280x720');

  assert.equal(consoleErrors.length, 0, `Console errors: ${consoleErrors.join(' | ')}`);
  assert.equal(pageErrors.length, 0, `Page errors: ${pageErrors.join(' | ')}`);
  assert.equal(failedRequests.length, 0, `Failed requests: ${failedRequests.join(' | ')}`);
  console.log('E2E FIRST DESCENT PASSED: 0 errors, Ch I->III->Credits, StateDrawer, Chapters, 1280x720 clean!');
} finally {
  await browser.close();
  server.close();
}
