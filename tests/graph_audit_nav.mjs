import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function walk(dir) {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out = out.concat(walk(p));
    else if (p.endsWith('.ink')) out.push(path.relative(rootDir, p).replace(/\\/g, '/'));
  }
  return out.sort();
}

const chapterFiles = walk(path.join(rootDir, 'story/books/mezh-navi/chapters'));
const manifest = JSON.parse(fs.readFileSync(path.join(rootDir, 'public/assets/manifest.json'), 'utf8'));
const loreSource = fs.readFileSync(path.join(rootDir, 'src/data/books/mezhNavi.ts'), 'utf8');
const codexBlock = loreSource.match(/export const NAV_CODEX_ENTRIES[\s\S]*?\n\];/)?.[0] || '';
const codexIds = new Set([...codexBlock.matchAll(/id:\s*'(nav_[^']+)'/g)].map((m) => m[1]));
const unlockedCodex = new Set();

const knots = new Map();
const refs = new Set(['nav_ch01_opening']);
const errors = [];
const warnings = [];
let totalWords = 0;
let totalChars = 0;
let choiceKnots = 0;
let totalOptions = 0;

for (const rel of chapterFiles) {
  const full = path.join(rootDir, rel);
  const content = fs.readFileSync(full, 'utf8');
  const parts = content.split(/^===\s+([a-zA-Z0-9_]+)\s+===/m);

  for (let i = 1; i < parts.length; i += 2) {
    const name = parts[i];
    const body = parts[i + 1];

    if (knots.has(name)) errors.push(`Duplicate knot "${name}" in ${rel}`);
    knots.set(name, { file: rel, body });

    for (const m of body.matchAll(/->\s*([a-zA-Z0-9_]+)/g)) refs.add(m[1]);

    for (const m of body.matchAll(/#\s*unlock_codex:\s*([^\r\n]+)/g)) {
      for (const id of m[1].split(',').map((s) => s.trim()).filter(Boolean)) {
        if (!codexIds.has(id)) {
          errors.push(`Unknown codex ID "${id}" in knot "${name}" (${rel})`);
        } else {
          unlockedCodex.add(id);
        }
      }
    }

    for (const m of body.matchAll(/#\s*bg:\s*([a-zA-Z0-9_]+)/g)) {
      if (!manifest.places[m[1]]) errors.push(`Unknown bg "${m[1]}" in "${name}" (${rel})`);
    }
    for (const m of body.matchAll(/#\s*portrait:\s*([a-zA-Z0-9_]+)/g)) {
      if (!manifest.portraits[m[1]]) errors.push(`Unknown portrait "${m[1]}" in "${name}" (${rel})`);
    }
    for (const m of body.matchAll(/#\s*music:\s*([a-zA-Z0-9_]+)/g)) {
      if (!manifest.music[m[1]]) errors.push(`Unknown music "${m[1]}" in "${name}" (${rel})`);
    }

    const choiceLines = body.split(/\r?\n/).filter((l) => /^\s*\+/.test(l));
    const hasDivert = /->\s*[a-zA-Z0-9_]+/.test(body) || /->\s*DONE/.test(body) || /->\s*END/.test(body);
    if (choiceLines.length === 0 && !hasDivert) {
      errors.push(`Dead-end knot "${name}" has no choices or divert (${rel})`);
    }
    if (choiceLines.length > 1) choiceKnots++;
    totalOptions += choiceLines.length;

    const proseLines = body
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(
        (l) =>
          l.length > 0 &&
          !l.startsWith('//') &&
          !l.startsWith('~') &&
          !l.startsWith('#') &&
          !l.startsWith('+') &&
          !l.startsWith('-') &&
          !l.startsWith('{') &&
          !l.startsWith('}')
      );
    const prose = proseLines.join(' ');
    totalChars += prose.length;
    totalWords += prose.split(/\s+/).filter(Boolean).length;

    if (/\*/.test(prose)) errors.push(`Raw markdown asterisk in "${name}" (${rel})`);
    if (/(словно|будто бы|неведомая сила|древняя тайна)/i.test(prose)) {
      warnings.push(`Style cliché detected in "${name}" (${rel})`);
    }
    if (/TODO|FIXME|lorem ipsum/i.test(body)) errors.push(`Placeholder text in "${name}" (${rel})`);

    const opens = (body.match(/\{/g) || []).length;
    const closes = (body.match(/\}/g) || []).length;
    if (opens !== closes) errors.push(`Unbalanced braces ({:${opens} vs }:${closes}) in "${name}" (${rel})`);

    for (const pl of proseLines) {
      if (/\{[^}]*[^\s|]\s+\|/.test(pl) || /\}\s+[.,:;!?)]/.test(pl)) {
        errors.push(`Inline conditional trailing space in "${name}" (${rel}): ${pl}`);
      }
    }
  }
}

for (const target of refs) {
  if (target !== 'END' && target !== 'DONE' && !knots.has(target)) {
    errors.push(`Dangling divert -> ${target}`);
  }
}

const unreachable = [];
for (const name of knots.keys()) {
  if (!refs.has(name)) unreachable.push(`${name} (${knots.get(name).file})`);
}
if (unreachable.length > 0) errors.push(`Unreachable knots:\n  - ${unreachable.join('\n  - ')}`);

for (const id of codexIds) {
  if (!unlockedCodex.has(id)) {
    warnings.push(`Codex entry "${id}" is defined but never unlocked via # unlock_codex:`);
  }
}

const varsInk = fs.readFileSync(
  path.join(rootDir, 'story/books/mezh-navi/state/variables.ink'),
  'utf8'
);
for (const m of loreSource.matchAll(/varName:\s*'([^']+)'/g)) {
  if (!varsInk.includes(`VAR ${m[1]} `)) {
    errors.push(`Lore variable "${m[1]}" missing from variables.ink`);
  }
}

console.log('=== MEZH NAVI GRAPH AUDIT (CH I–VII) ===');
console.log(`Files scanned: ${chapterFiles.length}`);
console.log(`Total knots: ${knots.size} (${choiceKnots} with multi-choice, ${totalOptions} total options)`);
console.log(`Prose volume: ${totalWords} words / ${totalChars} chars`);
console.log(`Codex entries defined: ${codexIds.size} (unlocked: ${unlockedCodex.size})`);
console.log(`Warnings: ${warnings.length}`);
for (const w of warnings) console.warn('  WARN:', w);

if (errors.length > 0) {
  console.error('ERRORS:', errors.length);
  for (const e of errors) console.error('  ✗', e);
  process.exit(1);
}

assert.equal(errors.length, 0);
console.log('MEZH NAVI GRAPH AUDIT PASSED: 0 errors, 0 orphans, 0 dead ends!');
