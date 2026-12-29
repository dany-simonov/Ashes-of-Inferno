import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { Story } from 'inkjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const compiled = JSON.parse(
  fs.readFileSync(
    path.join(rootDir, 'src', 'story', 'books', 'seventh_octave', 'compiled.json'),
    'utf8'
  )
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

test('seventh octave: starts cleanly with neutral harmony 54, rank 1, taint 0', () => {
  const s = new Story(compiled);
  const first = stepStory(s);
  assert.equal(first.tags.format, 'spread');
  assert.equal(first.tags.chapter, 'Первая Поправка');
  assert.equal(s.variablesState.rank, 1);
  assert.equal(s.variablesState.harmony, 54);
  assert.equal(s.variablesState.taint, 0);
  assert.equal(s.variablesState.revealed_erased_name, false);
});

test('seventh octave: full tainted route reveals Varnava, uses black salt, promotes to rank 2', () => {
  const s = new Story(compiled);
  let steps = 0;
  let reachedSummary = false;

  while (steps < 80) {
    steps++;
    const cur = stepStory(s);
    if (cur.lines.some((l) => l.includes('Глава I («Первая Поправка») пройдена'))) {
      reachedSummary = true;
      break;
    }
    const find = (sub) => cur.choices.find((c) => c.text.includes(sub));
    const pick =
      find('Спросить прямо, откуда он знает') ||
      find('Отправиться в Скрипторию') ||
      find('Выложить лист прямо') ||
      find('Спуститься в Восковой двор') ||
      find('Поговорить без давления') ||
      find('Подняться на Старую колокольню') ||
      find('Принять Отсрочку Звона') ||
      find('Спуститься в забытый подклет') ||
      find('Взять и Примочку, и чёрную соль') ||
      find('Завершить обход') ||
      find('Обтереть пальцы чёрной солью') ||
      find('Назвать правду целиком') ||
      find('Пройти официально') ||
      cur.choices[0];

    assert.ok(pick, `Dead end at step ${steps}`);
    s.ChooseChoiceIndex(pick.index);
  }

  assert.equal(reachedSummary, true);
  assert.equal(s.variablesState.hub_first_visit, 'scriptorium');
  assert.equal(s.variablesState.revealed_erased_name, true);
  assert.equal(s.variablesState.spotted_forged_seal, true);
  assert.equal(s.variablesState.has_black_salt, true);
  assert.equal(s.variablesState.taint, 2);
  assert.equal(s.variablesState.debt_tainted, 1);
  assert.equal(s.variablesState.debt_bell, 1);
  assert.equal(s.variablesState.rank, 2);
  assert.equal(s.variablesState.ch1_gate_route, 'official');
  assert.ok(s.variablesState.harmony >= 0 && s.variablesState.harmony <= 100);
});

test('seventh octave: wax-yard-first clean route avoids taint and takes wax backway', () => {
  const s = new Story(compiled);
  let steps = 0;
  let reachedSummary = false;

  while (steps < 80) {
    steps++;
    const cur = stepStory(s);
    if (cur.lines.some((l) => l.includes('Глава I («Первая Поправка») пройдена'))) {
      reachedSummary = true;
      break;
    }
    const find = (sub) => cur.choices.find((c) => c.text.includes(sub));
    const pick =
      find('Ответить ровно по уставу') ||
      find('Спуститься в Восковой двор') ||
      find('Поговорить без давления') ||
      find('Отправиться в Скрипторию') ||
      find('Согласиться с Гедеоном') ||
      find('Подняться на Старую колокольню') ||
      find('Отказаться от долга') ||
      find('Завершить обход') ||
      find('Подать ровный отчёт по чернилам') ||
      find('Уйти задними сенями Воскового двора') ||
      cur.choices[0];

    s.ChooseChoiceIndex(pick.index);
  }

  assert.equal(reachedSummary, true);
  assert.equal(s.variablesState.hub_first_visit, 'wax_yard');
  assert.equal(s.variablesState.taint, 0);
  assert.equal(s.variablesState.seal_wax, 1);
  assert.equal(s.variablesState.seal_silent_vow, 1);
  assert.equal(s.variablesState.ch1_gate_route, 'wax_backway');
});

test('seventh octave: high harmony locks tainted ink bargains cleanly', () => {
  const s = new Story(compiled);
  s.variablesState.harmony = 90;
  s.ChoosePathString('oct_isaiah_dialogue');
  const node = stepStory(s);
  assert.equal(node.choices.length, 1);
  assert.ok(node.choices[0].text.includes('Отказаться от осквернённых чернил'));
});

test('seventh octave: save/load JSON roundtrip preserves harmony, rank, taint, and vows', () => {
  const s = new Story(compiled);
  s.variablesState.harmony = 41;
  s.variablesState.taint = 2;
  s.variablesState.debt_bell = 1;
  s.variablesState.debt_tainted = 1;
  s.variablesState.revealed_erased_name = true;
  s.ChoosePathString('oct_ch1_camp');
  stepStory(s);

  const saved = s.state.ToJson();
  const r = new Story(compiled);
  r.state.LoadJson(saved);
  assert.equal(r.variablesState.harmony, 41);
  assert.equal(r.variablesState.taint, 2);
  assert.equal(r.variablesState.debt_bell, 1);
  assert.equal(r.variablesState.debt_tainted, 1);
  assert.equal(r.variablesState.revealed_erased_name, true);
});
