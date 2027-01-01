import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const outDir = path.join(rootDir, 'tests/screenshots_nav');
fs.mkdirSync(outDir, { recursive: true });

function findBrowser() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  for (const c of candidates) if (fs.existsSync(c)) return c;
  throw new Error('No Chrome/Edge browser executable found');
}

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
  '.woff2': 'font/woff2',
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  const filePath = path.join(distDir, urlPath === '/' ? 'index.html' : urlPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  } else {
    res.writeHead(404);
    res.end('Not found');
  }
});

await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
const baseUrl = `http://127.0.0.1:${port}`;

const browser = await chromium.launch({
  executablePath: findBrowser(),
  headless: true,
  args: ['--no-sandbox', '--disable-gpu'],
});

const errors = [];
const failedReqs = [];

try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.on('pageerror', (e) => errors.push(`PAGEERROR: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`CONSOLE: ${m.text()}`);
  });
  page.on('response', (res) => {
    if (res.status() >= 400) failedReqs.push(`${res.status()} ${res.url()}`);
  });

  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  await page.waitForTimeout(700);
  await page.screenshot({ path: path.join(outDir, '01_shelf_1440.png') });

  // Open Mezh Navi and check Slavic menu music
  await page.getByText('МЕЖА НАВИ').click();
  await page.waitForTimeout(700);
  const menuAudio = await page.evaluate(() => window.__storyVaultAudio?.());
  if (!menuAudio?.currentTrackSrc?.includes('nav_gusli')) {
    errors.push(`Expected nav_gusli in menu, got: ${JSON.stringify(menuAudio)}`);
  }
  await page.screenshot({ path: path.join(outDir, '02_menu_1440.png') });

  // Check 1280x720 menu fit
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(outDir, '03_menu_1280x720.png') });

  // Back to 1440x900 and start reading (should crossfade to nav_autumn!)
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForTimeout(250);
  await page.getByRole('button', { name: /Начать чтение/i }).click();
  await page.waitForTimeout(800);
  const ch1Audio = await page.evaluate(() => window.__storyVaultAudio?.());
  if (!ch1Audio?.currentTrackSrc?.includes('nav_autumn')) {
    errors.push(`Expected nav_autumn in Ch I opening, got: ${JSON.stringify(ch1Audio)}`);
  }
  await page.screenshot({ path: path.join(outDir, '04_ch01_spread.png') });

  // Advance to izba
  await page.getByRole('button', { name: /Войти в остывшую избу/i }).click();
  await page.waitForTimeout(600);
  // Read bark
  await page.getByRole('button', { name: /берестяные резы/i }).click();
  await page.waitForTimeout(600);
  // Meet Dobrynya (dialogue portrait!)
  await page.getByRole('button', { name: /старосту Добрыню/i }).click();
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(outDir, '05_dobrynya_dialogue.png') });

  // Open StateDrawer to check Slavic theme + Treba + marks
  await page.getByRole('button', { name: /Состояние|Доля|Путь/i }).first().click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(outDir, '06_state_drawer.png') });

  console.log('E2E NAV DONE.');
  console.log('Errors:', errors.length, errors);
  console.log('Failed requests:', failedReqs.length, failedReqs);
  if (errors.length > 0 || failedReqs.length > 0) process.exitCode = 1;
} finally {
  await browser.close();
  server.close();
}
