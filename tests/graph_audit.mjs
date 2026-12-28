import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const chapterFiles = [
  'story/chapters/ch01/01_awakening.ink',
  'story/chapters/ch01/02_dead_quarter.ink',
  'story/chapters/ch01/03_aqueduct.ink',
  'story/chapters/ch01/04_black_wall.ink',
  'story/chapters/ch02/01_gates_of_kriptos.ink',
  'story/chapters/ch02/02_mercenaries_and_ariel.ink',
  'story/chapters/ch02/02b_blind_chronicler.ink',
  'story/chapters/ch02/03_street_war.ink',
  'story/chapters/ch02/04_rusty_nail.ink',
  'story/chapters/ch03/01_coal_yard.ink',
  'story/chapters/ch03/02_wastes_road.ink',
  'story/chapters/ch03/02b_bone_bridge.ink',
  'story/chapters/ch03/03_maska_trial.ink',
  'story/chapters/ch03/04_violet_smoke_famir.ink',
  'story/chapters/ch04/01_burning_return.ink',
  'story/chapters/ch04/01b_burnt_shrine.ink',
  'story/chapters/ch04/02b_kitchen_and_helda.ink',
  'story/chapters/ch04/02_envoys_at_the_table.ink',
  'story/chapters/ch04/03_hekata_mirror.ink',
  'story/chapters/ch04/03b_burning_street_escape.ink',
  'story/chapters/ch04/04_shattered_truce.ink',
  'story/chapters/ch05/01_empty_boat.ink',
  'story/chapters/ch05/02_mid_river.ink',
  'story/chapters/ch05/02b_submerged_bell.ink',
  'story/chapters/ch05/03_bank_of_nav.ink',
  'story/chapters/ch05/03b_ash_lanterns.ink',
  'story/chapters/ch05/04_hall_of_names.ink',
  'story/chapters/ch06/01_lit_lanterns.ink',
  'story/chapters/ch06/02_hekata_descends.ink',
  'story/chapters/ch06/02b_allies_and_zakaria.ink',
  'story/chapters/ch06/03_third_door.ink',
  'story/chapters/ch06/04_five_epilogues.ink',
];

const manifest = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'public', 'assets', 'manifest.json'), 'utf8')
);
const loreSource = fs.readFileSync(path.join(rootDir, 'src', 'data', 'lore.ts'), 'utf8');
const codexIds = new Set([...loreSource.matchAll(/id:\s*'([^']+)'/g)].map((m) => m[1]));

const knots = new Map();
const refs = new Set(['ch01_opening']);
const errors = [];
const warnings = [];

for (const rel of chapterFiles) {
  const full = path.join(rootDir, rel);
  const content = fs.readFileSync(full, 'utf8');
  const parts = content.split(/^===\s+([a-zA-Z0-9_]+)\s+===/m);

  for (let i = 1; i < parts.length; i += 2) {
    const name = parts[i];
    const body = parts[i + 1];

    if (knots.has(name)) {
      errors.push(`Duplicate knot "${name}" in ${rel}`);
    }
    knots.set(name, { file: rel, body });

    // Diverts
    for (const m of body.matchAll(/->\s*([a-zA-Z0-9_]+)/g)) {
      refs.add(m[1]);
    }

    // Unlock codex tags
    for (const m of body.matchAll(/#\s*unlock_codex:\s*([^\r\n]+)/g)) {
      for (const id of m[1].split(',').map((s) => s.trim()).filter(Boolean)) {
        if (!codexIds.has(id)) {
          errors.push(`Unknown codex ID "${id}" in knot "${name}" (${rel})`);
        }
      }
    }

    // Asset tags
    for (const m of body.matchAll(/#\s*bg:\s*([a-zA-Z0-9_]+)/g)) {
      if (!manifest.places[m[1]]) {
        errors.push(`Unknown bg "${m[1]}" in knot "${name}" (${rel})`);
      }
    }
    for (const m of body.matchAll(/#\s*portrait:\s*([a-zA-Z0-9_]+)/g)) {
      if (!manifest.portraits[m[1]]) {
        errors.push(`Unknown portrait "${m[1]}" in knot "${name}" (${rel})`);
      }
    }
    for (const m of body.matchAll(/#\s*music:\s*([a-zA-Z0-9_]+)/g)) {
      if (!manifest.music[m[1]]) {
        errors.push(`Unknown music "${m[1]}" in knot "${name}" (${rel})`);
      }
    }

    // Choices check
    const choiceLines = body.split('\n').filter((l) => /^\s*\+/.test(l));
    if (choiceLines.length === 0) {
      errors.push(`Dead-end knot "${name}" has no choices (${rel})`);
    }
    const seenTexts = new Set();
    for (const line of choiceLines) {
      const m = line.match(/\[([^\]]+)\]/);
      if (!m) continue;
      const clean = m[1].split('#')[0].trim();
      if (seenTexts.has(clean)) {
        warnings.push(`Duplicate choice label "${clean}" in knot "${name}" (${rel})`);
      }
      seenTexts.add(clean);
    }

    // Leftover placeholder / TODO check
    if (/TODO|FIXME|lorem ipsum/i.test(body)) {
      errors.push(`Placeholder text found in knot "${name}" (${rel})`);
    }

    // Unbalanced curly braces (excluding simple Ink syntax)
    const opens = (body.match(/\{/g) || []).length;
    const closes = (body.match(/\}/g) || []).length;
    if (opens !== closes) {
      errors.push(`Unbalanced braces ({:${opens} vs }:${closes}) in knot "${name}" (${rel})`);
    }
  }
}

// Reachability & dangling refs
for (const target of refs) {
  if (target !== 'END' && !knots.has(target)) {
    errors.push(`Dangling divert -> ${target}`);
  }
}

const unreachable = [];
for (const name of knots.keys()) {
  if (!refs.has(name)) {
    unreachable.push(`${name} (${knots.get(name).file})`);
  }
}
if (unreachable.length > 0) {
  errors.push(`Unreachable knots:\n  - ${unreachable.join('\n  - ')}`);
}

// Check declared Ink variables match lore definitions
const varsInk = fs.readFileSync(path.join(rootDir, 'story', 'state', 'variables.ink'), 'utf8');
for (const m of loreSource.matchAll(/varName:\s*'([^']+)'/g)) {
  if (!varsInk.includes(`VAR ${m[1]} `)) {
    errors.push(`Lore variable "${m[1]}" missing from variables.ink`);
  }
}

console.log('=== STORY GRAPH AUDIT (CH 1–6) ===');
console.log(`Files scanned: ${chapterFiles.length}`);
console.log(`Total knots: ${knots.size}`);
console.log(`Total unique references: ${refs.size}`);
console.log(`Total Codex entries defined: ${codexIds.size}`);
console.log(`Warnings: ${warnings.length}`);
for (const w of warnings) console.warn('  WARN:', w);

if (errors.length > 0) {
  console.error('ERRORS:', errors.length);
  for (const e of errors) console.error('  ✗', e);
  process.exit(1);
}

assert.equal(errors.length, 0);
console.log('GRAPH AUDIT PASSED: 0 errors, 0 orphans, 0 dead ends, 0 broken tags!');
