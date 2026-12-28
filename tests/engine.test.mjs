import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { Story } from 'inkjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const compiled = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'src', 'story', 'compiled.json'), 'utf8')
);
const manifest = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'public', 'assets', 'manifest.json'), 'utf8')
);

function parseTags(tags) {
  const map = {};
  if (!tags) return map;
  for (const raw of tags) {
    const i = raw.indexOf(':');
    if (i === -1) map[raw.trim().toLowerCase()] = 'true';
    else {
      const k = raw.slice(0, i).trim().toLowerCase();
      const v = raw.slice(i + 1).trim();
      map[k] = map[k] ? `${map[k]},${v}` : v;
    }
  }
  return map;
}

function stepStory(story) {
  const lines = [];
  const rawTags = [];
  while (story.canContinue) {
    const t = (story.Continue() || '').trim();
    if (t) lines.push(t);
    if (story.currentTags) rawTags.push(...story.currentTags);
  }
  return {
    lines,
    tags: parseTags(rawTags),
    choices: story.currentChoices.map((c) => ({
      index: c.index,
      text: c.text,
      tags: parseTags(c.tags),
    })),
  };
}

test('manifest: every place, portrait, and music asset exists on disk', () => {
  for (const [key, rel] of Object.entries(manifest.places)) {
    const p = path.join(rootDir, 'public', rel.replace(/^\//, ''));
    assert.ok(fs.existsSync(p), `Missing place "${key}": ${p}`);
    assert.ok(fs.statSync(p).size > 1000, `Place "${key}" is unexpectedly empty`);
  }
  for (const [key, entry] of Object.entries(manifest.portraits)) {
    const p = path.join(rootDir, 'public', entry.src.replace(/^\//, ''));
    assert.ok(fs.existsSync(p), `Missing portrait "${key}": ${p}`);
    assert.ok(fs.statSync(p).size > 1000, `Portrait "${key}" is unexpectedly empty`);
  }
  for (const [key, rel] of Object.entries(manifest.music)) {
    const p = path.join(rootDir, 'public', rel.replace(/^\//, ''));
    assert.ok(fs.existsSync(p), `Missing music "${key}": ${p}`);
    assert.ok(fs.statSync(p).size > 10000, `Music "${key}" is unexpectedly tiny`);
  }
  for (const tex of ['basalt.jpg', 'slate_tablet.jpg']) {
    const p = path.join(rootDir, 'public', 'assets', 'textures', tex);
    assert.ok(fs.existsSync(p), `Missing texture: ${p}`);
    assert.ok(fs.statSync(p).size > 50000, `Texture "${tex}" too small`);
  }
});

test('story: traverses all 5 formats with locked choice metadata', () => {
  const s = new Story(compiled);
  const s1 = stepStory(s);
  assert.equal(s1.tags.format, 'spread');
  assert.equal(s1.tags.bg, 'menu_hero');
  assert.equal(s1.choices.length, 1);

  s.ChooseChoiceIndex(0);
  const s2 = stepStory(s);
  assert.equal(s2.tags.format, 'narrative');
  assert.equal(s2.tags.bg, 'ruins_mist');

  s.ChooseChoiceIndex(0);
  const s3 = stepStory(s);
  assert.equal(s3.tags.format, 'dialogue');
  assert.equal(s3.tags.portrait, 'korvus');

  s.ChooseChoiceIndex(0);
  const s4 = stepStory(s);
  assert.equal(s4.tags.format, 'choice');
  assert.equal(s4.choices.length, 4);
  assert.equal(s4.choices[0].tags.locked, undefined);
  assert.equal(s4.choices[1].tags.locked, undefined);
  assert.equal(s4.choices[2].tags.locked, 'Нужна Печать Угля');
  assert.equal(s4.choices[3].tags.locked, 'Нужна Третья Маска');
});

test('story: branch A mutates body, ash_mind, rune_witness, debt_korvus', () => {
  const s = new Story(compiled);
  for (let i = 0; i < 3; i++) {
    stepStory(s);
    s.ChooseChoiceIndex(0);
  }
  stepStory(s);
  s.ChooseChoiceIndex(0); // Забрать пластинку силой
  const after = stepStory(s);
  assert.equal(after.tags.format, 'narrative');
  assert.equal(after.tags.unlock_codex, 'rune_witness_lore');
  assert.equal(s.variablesState.body, 3);
  assert.equal(s.variablesState.ash_mind, 70);
  assert.equal(s.variablesState.rune_witness, 1);
  assert.equal(s.variablesState.debt_korvus, 2);
});

test('story: branch B leaves plate, keeps body intact, boosts Kriptos rep', () => {
  const s = new Story(compiled);
  for (let i = 0; i < 3; i++) {
    stepStory(s);
    s.ChooseChoiceIndex(0);
  }
  stepStory(s);
  s.ChooseChoiceIndex(1); // Оставить вещь мертвеца
  stepStory(s);
  assert.equal(s.variablesState.body, 4);
  assert.equal(s.variablesState.ash_mind, 78);
  assert.equal(s.variablesState.rune_witness, 0);
  assert.equal(s.variablesState.rep_kriptos, 1);
});

test('story: camp rest restores body, clamps mind, and disappears after use', () => {
  const s = new Story(compiled);
  for (let i = 0; i < 3; i++) {
    stepStory(s);
    s.ChooseChoiceIndex(0);
  }
  stepStory(s);
  s.ChooseChoiceIndex(0); // take plate: body=3, mind=70
  stepStory(s);
  s.ChooseChoiceIndex(0); // -> camp
  const camp1 = stepStory(s);
  assert.equal(camp1.tags.format, 'camp');
  assert.equal(camp1.choices.length, 3);

  s.ChooseChoiceIndex(0); // rest
  const camp2 = stepStory(s);
  assert.equal(s.variablesState.body, 4);
  assert.equal(s.variablesState.ash_mind, 80);
  assert.equal(camp2.choices.length, 2);

  // replay resets demo variables cleanly
  s.ChooseChoiceIndex(0); // Пройти образец ещё раз
  stepStory(s);
  assert.equal(s.variablesState.body, 4);
  assert.equal(s.variablesState.ash_mind, 78);
  assert.equal(s.variablesState.rune_witness, 0);
  assert.equal(s.variablesState.debt_korvus, 0);
  assert.equal(s.variablesState.codex_unlocked, '');
  assert.equal(s.variablesState.demo_rest_done, false);
});

test('story: save/load JSON roundtrip preserves variables and choice branch', () => {
  const s = new Story(compiled);
  for (let i = 0; i < 3; i++) {
    stepStory(s);
    s.ChooseChoiceIndex(0);
  }
  stepStory(s);
  s.ChooseChoiceIndex(0); // take plate
  stepStory(s);
  const saved = s.state.ToJson();

  const restored = new Story(compiled);
  restored.state.LoadJson(saved);
  assert.equal(restored.variablesState.body, 3);
  assert.equal(restored.variablesState.ash_mind, 70);
  assert.equal(restored.variablesState.rune_witness, 1);
  assert.equal(restored.variablesState.debt_korvus, 2);
  assert.equal(restored.currentChoices.length, 1);
  restored.ChooseChoiceIndex(0);
  const next = stepStory(restored);
  assert.equal(next.tags.format, 'camp');
});

test('story: boundary clamp functions work at extreme values', () => {
  const s = new Story(compiled);
  s.variablesState.body = -10;
  s.EvaluateFunction('clamp_body');
  assert.equal(s.variablesState.body, 0);
  s.variablesState.body = 99;
  s.EvaluateFunction('clamp_body');
  assert.equal(s.variablesState.body, 4);

  s.variablesState.ash_mind = -40;
  s.EvaluateFunction('clamp_mind');
  assert.equal(s.variablesState.ash_mind, 0);
  s.variablesState.ash_mind = 250;
  s.EvaluateFunction('clamp_mind');
  assert.equal(s.variablesState.ash_mind, 100);
});
