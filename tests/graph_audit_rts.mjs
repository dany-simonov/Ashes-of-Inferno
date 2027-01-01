import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { Story } from 'inkjs';

const root = path.resolve(process.cwd());
const compiledPath = path.join(root, 'src', 'story', 'books', 'right_to_sign', 'compiled.json');
const manifestPath = path.join(root, 'public', 'assets', 'manifest.json');
const storyDir = path.join(root, 'story', 'books', 'right-to-sign');

const errors = [];
const warnings = [];

function loadExportedArray(filePath, exportName) {
  const src = fs.readFileSync(filePath, 'utf8');
  const out = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const mod = { exports: {} };
  new Function('exports', 'require', 'module', out)(mod.exports, () => ({}), mod);
  return mod.exports[exportName];
}

// 1. Сравнение объёма тех-Кодекса с «Седьмой Октавой»
const octaveCodex = loadExportedArray(
  path.join(root, 'src', 'data', 'books', 'seventhOctave.ts'),
  'OCTAVE_CODEX_ENTRIES'
);
const rtsFiles = fs
  .readdirSync(path.join(root, 'src', 'data', 'books', 'rts'))
  .filter((f) => f.endsWith('.ts'))
  .sort();

const rtsCodex = [];
for (const file of rtsFiles) {
  const full = path.join(root, 'src', 'data', 'books', 'rts', file);
  const src = fs.readFileSync(full, 'utf8');
  const match = src.match(/export const (\w+)/);
  if (!match) continue;
  rtsCodex.push(...loadExportedArray(full, match[1]));
}

const stats = (arr) => ({
  count: arr.length,
  unique: new Set(arr.map((e) => e.id)).size,
  bodyChars: arr.reduce((s, e) => s + (e.body || '').length, 0),
  totalChars: arr.reduce((s, e) => s + (e.title || '').length + (e.subtitle || '').length + (e.body || '').length, 0),
  words: arr.reduce((s, e) => s + (e.body || '').trim().split(/\s+/).filter(Boolean).length, 0),
});

const octS = stats(octaveCodex);
const rtsS = stats(rtsCodex);
const entryRatio = rtsS.count / octS.count;
const charRatio = rtsS.bodyChars / octS.bodyChars;
const wordRatio = rtsS.words / octS.words;

if (rtsS.count !== rtsS.unique) {
  errors.push(`Дубликаты id в RTS_CODEX_ENTRIES: ${rtsS.count - rtsS.unique}`);
}
if (entryRatio < 2.0) {
  errors.push(`Кодекс меньше 2.0× Октавы по статьям: ${entryRatio.toFixed(2)}x`);
}
if (charRatio < 2.0) {
  errors.push(`Кодекс меньше 2.0× Октавы по знакам body: ${charRatio.toFixed(2)}x`);
}

// 2. Проверка скомпилированной истории и manifest.json
if (!fs.existsSync(compiledPath)) {
  errors.push('Не найден src/story/books/right_to_sign/compiled.json — запустите npm run compile:story');
}
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const story = new Story(fs.readFileSync(compiledPath, 'utf8'));
const namedKnots = new Set([...story.mainContentContainer.namedContent.keys()]);

const expectedChapters = [
  'rts_ch01_start',
  'rts_ch02_start',
  'rts_ch03_start',
  'rts_ch04_start',
  'rts_ch05_start',
  'rts_ch06_start',
  'rts_ch07_start',
  'rts_ch08_start',
];
for (const k of expectedChapters) {
  if (!namedKnots.has(k)) errors.push(`Отсутствует узел главы: ${k}`);
}
for (let i = 0; i < 8; i++) {
  const bits = i.toString(2).padStart(3, '0');
  const endKnot = `rts_end_${bits}`;
  if (!namedKnots.has(endKnot)) errors.push(`Отсутствует узел финала: ${endKnot}`);
}

// 3. Проверка .ink-файлов (ссылки на bg/music/portrait/codex, запрещённые слова и синтаксис)
const rtsCodexIds = new Set(rtsCodex.map((e) => e.id));
const inkFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.ink')) inkFiles.push(full);
  }
}
walk(storyDir);

const forbiddenRe = /\b(магия|заклинани[еяй]|гильди[яию]|рун[аы]|эльф|орк|дракон)\b/i;
let musicTags = 0;
let codexTags = 0;
const musicUsed = new Set();

for (const file of inkFiles) {
  const rel = path.relative(root, file).replace(/\\/g, '/');
  const text = fs.readFileSync(file, 'utf8');
  const lines = text.split(/\r?\n/);
  lines.forEach((line, idx) => {
    const ln = idx + 1;
    if (/\s+\|/.test(line) && /\{[^}]*:/.test(line)) {
      errors.push(`${rel}:${ln}: лишний пробел перед '|' в условном блоке Ink`);
    }
    if (/\*\*/.test(line)) {
      errors.push(`${rel}:${ln}: raw markdown '**' в Ink`);
    }
    if (forbiddenRe.test(line)) {
      errors.push(`${rel}:${ln}: запрещённое фэнтези-слово в Hard Sci-Fi книге`);
    }
    const bgM = line.match(/^#\s*bg:\s*(\S+)/);
    if (bgM && !manifest.places[bgM[1]]) {
      errors.push(`${rel}:${ln}: неизвестный ключ # bg: ${bgM[1]}`);
    }
    const musM = line.match(/^#\s*music:\s*(\S+)/);
    if (musM) {
      musicTags++;
      musicUsed.add(musM[1]);
      if (!manifest.music[musM[1]]) {
        errors.push(`${rel}:${ln}: неизвестный ключ # music: ${musM[1]}`);
      }
    }
    const porM = line.match(/^#\s*portrait:\s*(\S+)/);
    if (porM && !manifest.portraits[porM[1]]) {
      errors.push(`${rel}:${ln}: неизвестный ключ # portrait: ${porM[1]}`);
    }
    const codM = line.match(/^#\s*unlock_codex:\s*(\S+)/);
    if (codM) {
      codexTags++;
      if (!rtsCodexIds.has(codM[1])) {
        errors.push(`${rel}:${ln}: неизвестный ключ # unlock_codex: ${codM[1]}`);
      }
    }
  });
}

// 4. Проверка наличия всех 8 rts_* треков в manifest.json и на диске
const expectedMusic = [
  'rts_menu',
  'rts_deep',
  'rts_corp',
  'rts_lobby',
  'rts_pulse',
  'rts_mars',
  'rts_crisis',
  'rts_finale',
];
for (const m of expectedMusic) {
  const src = manifest.music[m];
  if (!src) {
    errors.push(`Трек не зарегистрирован в manifest.json: ${m}`);
    continue;
  }
  const disk = path.join(root, 'public', src.replace(/^\.\//, ''));
  if (!fs.existsSync(disk)) {
    errors.push(`Файл трека не найден на диске: ${disk}`);
  }
}

console.log(
  `[RIGHT TO SIGN AUDIT] ${inkFiles.length} файлов | ${namedKnots.size} узлов | ${expectedChapters.length} глав | 8 финалов | ${musicTags} #music (${musicUsed.size} уник.) | ${codexTags} #unlock_codex`
);
console.log(
  `[CODEX vs OCTAVE] RTS: ${rtsS.count} ст. / ${rtsS.bodyChars} зн. / ${rtsS.words} сл. | Octave: ${octS.count} ст. / ${octS.bodyChars} зн. / ${octS.words} сл. | Ratio: ${entryRatio.toFixed(2)}× ст. | ${charRatio.toFixed(2)}× зн. | ${wordRatio.toFixed(2)}× сл.`
);

if (warnings.length) {
  console.warn('Warnings:');
  for (const w of warnings) console.warn('  •', w);
}
if (errors.length) {
  console.error('Errors:');
  for (const e of errors) console.error('  ✗', e);
  process.exit(1);
}
console.log('✓ RIGHT TO SIGN AUDIT: 0 errors, 0 warnings');
