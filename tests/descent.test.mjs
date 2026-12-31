import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { Story } from 'inkjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const compiledJson = fs.readFileSync(
  path.join(rootDir, 'src/story/books/first_descent/compiled.json'),
  'utf8'
);

function drain(story) {
  const lines = [];
  while (story.canContinue) {
    const t = story.Continue().trim();
    if (t) lines.push(t);
  }
  return lines;
}

function chooseMatch(story, re) {
  const idx = story.currentChoices.findIndex((c) => re.test(c.text));
  assert.ok(idx !== -1, `Choice matching ${re} not found in: ${story.currentChoices.map((c) => c.text).join(' | ')}`);
  story.ChooseChoiceIndex(idx);
  return drain(story);
}

test('first descent: starts with 3 live lanterns, oil 78, guilt 0', () => {
  const s = new Story(compiledJson);
  const text = drain(s).join(' ');
  assert.match(text, /латунных фонаря/);
  assert.equal(s.variablesState['lanterns'], 3);
  assert.equal(s.variablesState['oil'], 78);
  assert.equal(s.variablesState['guilt'], 0);
  assert.equal(s.variablesState['item_eva_locket'], true);
  assert.equal(s.variablesState['item_survey_ledger'], true);
});

test('first descent: full Ch I -> Ch II -> Ch III playthrough to canon ending', () => {
  const s = new Story(compiledJson);
  drain(s);
  let steps = 0;
  while (steps < 120) {
    steps++;
    const texts = s.currentChoices.map((c) => c.text);
    if (texts.some((t) => /Начать «Первый спуск» заново/.test(t))) break;

    if (texts.some((t) => /старому акведуку/.test(t))) chooseMatch(s, /старому акведуку/);
    else if (texts.some((t) => /кузнечный навес/.test(t))) chooseMatch(s, /кузнечный навес/);
    else if (texts.some((t) => /уступу/.test(t))) chooseMatch(s, /уступу/);
    else if (texts.some((t) => /Снять заслон/.test(t))) chooseMatch(s, /Снять заслон/);
    else if (texts.some((t) => /кузнечный двор Освина/.test(t))) chooseMatch(s, /кузнечный двор Освина/);
    else if (texts.some((t) => /переписную контору/.test(t))) chooseMatch(s, /переписную контору/);
    else if (texts.some((t) => /стройке харчевни/.test(t))) chooseMatch(s, /стройке харчевни/);
    else if (texts.some((t) => /галерею трещины/.test(t))) chooseMatch(s, /галерею трещины/);
    else if (texts.some((t) => /Иеремией и Гекатой/.test(t))) chooseMatch(s, /Иеремией и Гекатой/);
    else if (texts.some((t) => /Продать ключи/.test(t))) chooseMatch(s, /Продать ключи/);
    else {
      s.ChooseChoiceIndex(0);
      drain(s);
    }
  }
  assert.ok(s.currentChoices.some((c) => /Начать «Первый спуск» заново/.test(c.text)), 'Must reach credits');
  assert.equal(s.variablesState['ch3_door_choice'], 'sold_keys');
  assert.equal(s.variablesState['ch3_jeremiya_blinded'], true);
  assert.equal(s.variablesState['item_bronze_wire'], true);
});

test('first descent: ChoosePathString opens all 3 chapters and reaches ALL 5 endings', () => {
  for (const knot of ['fd_ch01_opening', 'fd_ch02_opening', 'fd_ch03_opening']) {
    const s = new Story(compiledJson);
    s.ChoosePathString(knot);
    const out = drain(s);
    assert.ok(out.length > 0, `Empty opening for ${knot}`);
  }

  const endings = [
    [/Продать ключи/, 'sold_keys'],
    [/Закрыть гнёзда ключами/, 'buried_eva'],
    [/Зеркальный огонь Гекате/, 'mirror_pact'],
    [/Угольным валом/, 'coal_wall'],
    [/Тихий караул/, 'quiet_watch'],
  ];

  for (const [re, expected] of endings) {
    const s = new Story(compiledJson);
    s.variablesState['trust_hekata'] = 3;
    s.variablesState['trust_oswin'] = 4;
    s.variablesState['ch3_first_name_carved'] = 'korvus';
    s.variablesState['debt_gate'] = 1;
    s.ChoosePathString('fd_ch03_final_choice');
    drain(s);
    chooseMatch(s, re);
    for (let i = 0; i < 4; i++) {
      if (s.currentChoices.some((c) => /Переиграть финал/.test(c.text))) break;
      s.ChooseChoiceIndex(0);
      drain(s);
    }
    assert.equal(s.variablesState['ch3_door_choice'], expected);
    assert.ok(s.currentChoices.some((c) => /Переиграть финал/.test(c.text)), `Ending ${expected} must reach credits`);
  }
});

test('first descent: save/load JSON roundtrip preserves lanterns, oil, guilt, and keys', () => {
  const s = new Story(compiledJson);
  s.variablesState['lanterns'] = 2;
  s.variablesState['oil'] = 41;
  s.variablesState['guilt'] = 3;
  s.variablesState['key_ash'] = true;
  s.ChoosePathString('fd_ch02_opening');
  drain(s);
  const saved = s.state.ToJson();

  const s2 = new Story(compiledJson);
  s2.state.LoadJson(saved);
  assert.equal(s2.variablesState['lanterns'], 2);
  assert.equal(s2.variablesState['oil'], 41);
  assert.equal(s2.variablesState['guilt'], 3);
  assert.equal(s2.variablesState['key_ash'], true);
});
