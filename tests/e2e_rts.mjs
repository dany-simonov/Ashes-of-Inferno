import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const outDir = path.join(rootDir, 'tests/screenshots_rts');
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
  await page.screenshot({ path: path.join(outDir, '01_shelf_slider_left_1440.png') });

  // Scroll book slider right with arrow button
  const nextBtn = page.getByRole('button', { name: 'Следующие книги' });
  if (await nextBtn.isVisible()) {
    await nextBtn.click();
    await page.waitForTimeout(550);
  }
  await page.screenshot({ path: path.join(outDir, '01b_shelf_slider_right_1440.png') });

  // Verify slider at 1280x720 (reset scroll to left to check full logo + arrow)
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.waitForTimeout(300);
  const prevBtn = page.getByRole('button', { name: 'Предыдущие книги' });
  if (await prevBtn.isVisible()) {
    await prevBtn.click();
    await page.waitForTimeout(450);
  }
  await page.screenshot({ path: path.join(outDir, '02_shelf_slider_1280x720.png') });

  // Open Right to Sign
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForTimeout(300);
  await page.getByText('ПРАВО ПОДПИСИ').click();
  await page.waitForTimeout(700);
  const menuAudio = await page.evaluate(() => window.__storyVaultAudio?.());
  if (!menuAudio?.currentTrackSrc?.includes('rts_menu')) {
    errors.push(`Expected rts_menu in menu, got: ${JSON.stringify(menuAudio)}`);
  }
  await page.screenshot({ path: path.join(outDir, '03_rts_menu_1440.png') });

  // Open Chapters modal (8 chapters 000..111)
  await page.getByRole('button', { name: /Главы/i }).click();
  await page.waitForTimeout(500);
  const chCount = await page.getByText(/Бит \d{3}/).count();
  if (chCount < 8) {
    errors.push(`Expected 8 chapters with Бит 000..111, found ${chCount}`);
  }
  await page.screenshot({ path: path.join(outDir, '04_rts_chapters_8.png') });
  await page.getByRole('button', { name: /Закрыть выбор главы/i }).click();
  await page.waitForTimeout(300);

  // Open Codex drawer (240 entries!)
  await page.getByRole('button', { name: /Кодекс/i }).click();
  await page.waitForTimeout(500);
  const codexText = await page.getByText(/Открыто записей: \d+ \/ 240/).count();
  if (codexText < 1) {
    errors.push('Expected Codex total count of 240 entries');
  }
  await page.screenshot({ path: path.join(outDir, '05_rts_codex_240.png') });
  await page.getByRole('button', { name: /Закрыть кодекс/i }).click();
  await page.waitForTimeout(300);

  // Start reading Ch I stub & verify rts_corp audio + StateDrawer
  await page.getByRole('button', { name: /Начать чтение/i }).click();
  await page.waitForTimeout(800);
  const ch1Audio = await page.evaluate(() => window.__storyVaultAudio?.());
  if (!ch1Audio?.currentTrackSrc?.includes('rts_deep')) {
    errors.push(`Expected rts_deep in Ch I opening, got: ${JSON.stringify(ch1Audio)}`);
  }
  await page.screenshot({ path: path.join(outDir, '06_rts_ch01_opening.png') });

  // Advance to Elena Storm dialogue to verify # speaker: + # speaker_role: rendering
  await page.getByRole('button', { name: /Елену Сторм/i }).click();
  await page.waitForTimeout(700);
  await page.screenshot({ path: path.join(outDir, '06b_rts_elena_dialogue.png') });

  await page.locator('button[title*="Состояние"]').first().click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(outDir, '07_rts_state_drawer.png') });

  console.log('E2E RTS DONE.');
  console.log('Errors:', errors.length, errors);
  console.log('Failed requests:', failedReqs.length, failedReqs);
  if (errors.length > 0 || failedReqs.length > 0) process.exitCode = 1;
} finally {
  await browser.close();
  server.close();
}
