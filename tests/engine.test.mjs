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

test('manifest: every place, portrait, music, and stone texture exists on disk', () => {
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

test('all chapters (1-6): all referenced bg, portrait, and music tags exist in manifest', () => {
  const files = [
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
  for (const f of files) {
    const content = fs.readFileSync(path.join(rootDir, f), 'utf8');
    for (const m of content.matchAll(/#\s*bg:\s*([a-zA-Z0-9_]+)/g)) {
      assert.ok(manifest.places[m[1]], `Unknown bg "${m[1]}" in ${f}`);
    }
    for (const m of content.matchAll(/#\s*portrait:\s*([a-zA-Z0-9_]+)/g)) {
      assert.ok(manifest.portraits[m[1]], `Unknown portrait "${m[1]}" in ${f}`);
    }
    for (const m of content.matchAll(/#\s*music:\s*([a-zA-Z0-9_]+)/g)) {
      assert.ok(manifest.music[m[1]], `Unknown music "${m[1]}" in ${f}`);
    }
  }
});

test('chapter 1: starts spoiler-free with 0 runes, 0 debt, empty codex', () => {
  const s = new Story(compiled);
  const first = stepStory(s);
  assert.equal(first.tags.format, 'spread');
  assert.equal(first.tags.chapter, 'Серая черта');
  assert.equal(s.variablesState.rune_gatekeeper, 0);
  assert.equal(s.variablesState.rune_witness, 0);
  assert.equal(s.variablesState.debt_korvus, 0);
  assert.equal(s.variablesState.codex_unlocked, '');
  assert.equal(s.variablesState.body, 4);
});

test('chapter 1: complete playthrough branch A (inspect, plate, help scout, ledger, fire, pact, whisper)', () => {
  const s = new Story(compiled);
  let steps = 0;
  let reachedEnd = false;

  while (steps < 120) {
    steps++;
    const cur = stepStory(s);
    if (cur.lines.some((l) => l.includes('Глава I («Серая черта») пройдена'))) {
      reachedEnd = true;
      break;
    }
    assert.ok(cur.choices.length > 0, `Dead end at step ${steps}: ${cur.lines[0]}`);

    const findChoice = (sub) =>
      cur.choices.find((c) => c.text.includes(sub) && !c.tags.locked);

    const pick =
      findChoice('Перевернуть тело') ||
      findChoice('Перехватить руку') ||
      findChoice('Прижать левую ладонь') ||
      findChoice('Попытаться приподнять балку') ||
      findChoice('Отодвинуть кирпич') ||
      findChoice('Двигаться дальше') ||
      findChoice('Закрыть глаза') ||
      findChoice('Высечь искру') ||
      findChoice('Взять клинки Корвуса') ||
      findChoice('Сделать шаг к стене') ||
      findChoice('Вслушаться в туман') ||
      cur.choices.find((c) => !c.tags.locked);

    assert.ok(pick, `No unlocked choice at step ${steps}`);
    s.ChooseChoiceIndex(pick.index);
  }

  assert.equal(reachedEnd, true, 'Must reach Chapter 1 summary');
  assert.equal(s.variablesState.rune_gatekeeper, 1);
  assert.equal(s.variablesState.rune_witness, 1);
  assert.equal(s.variablesState.has_plate, true);
  assert.equal(s.variablesState.has_brass_token, true);
  assert.equal(s.variablesState.has_korvus_knife, true);
  assert.equal(s.variablesState.ch1_scout_fate, 'helped');
  assert.equal(s.variablesState.ch1_troll_method, 'fire');
  assert.equal(s.variablesState.ch1_ledger_read, true);
  assert.equal(s.variablesState.debt_korvus, 3);
  assert.equal(s.variablesState.rep_kriptos, 2);
  assert.equal(s.variablesState.level_num, 2);
  assert.ok(s.variablesState.body >= 1 && s.variablesState.body <= 4);
  assert.ok(s.variablesState.ash_mind >= 0 && s.variablesState.ash_mind <= 100);
});

test('chapter 1: hostile/minimal playthrough never drops body below 1 and unlocks replay cleanly', () => {
  const s = new Story(compiled);
  let steps = 0;
  let reachedEnd = false;

  while (steps < 120) {
    steps++;
    const cur = stepStory(s);
    if (cur.lines.some((l) => l.includes('Глава I («Серая черта») пройдена'))) {
      reachedEnd = true;
      break;
    }
    const findChoice = (sub) =>
      cur.choices.find((c) => c.text.includes(sub) && !c.tags.locked);

    const pick =
      findChoice('Отойти в тень') ||
      findChoice('Перехватить руку') ||
      findChoice('Прижать левую ладонь') ||
      findChoice('Срезать латунный жетон') ||
      findChoice('Двигаться дальше') ||
      findChoice('Сидеть у лестницы') ||
      findChoice('броситься вниз напролом') ||
      findChoice('Пройти мимо него молча') ||
      findChoice('Сделать шаг к стене') ||
      findChoice('проломиться внутрь вслепую') ||
      cur.choices.find((c) => !c.tags.locked);

    s.ChooseChoiceIndex(pick.index);
  }

  assert.equal(reachedEnd, true);
  assert.ok(s.variablesState.body >= 1, `Expected body >= 1 at Chapter 1 end, got ${s.variablesState.body}`);
  assert.equal(s.variablesState.ch1_scout_fate, 'robbed');
  assert.equal(s.variablesState.ch1_troll_method, 'fight');
  assert.equal(s.variablesState.ch1_korvus_pact, 'refused');

  // Replay resets everything cleanly
  const replay = s.currentChoices.find((c) => c.text.includes('Переиграть Главу I'));
  assert.ok(replay, 'Chapter 1 summary must offer replay');
  s.ChooseChoiceIndex(replay.index);
  stepStory(s);
  assert.equal(s.variablesState.body, 4);
  assert.equal(s.variablesState.ash_mind, 80);
  assert.equal(s.variablesState.rune_gatekeeper, 0);
  assert.equal(s.variablesState.rune_witness, 0);
  assert.equal(s.variablesState.debt_korvus, 0);
  assert.equal(s.variablesState.has_plate, false);
});

test('chapter 1 -> chapter 2: full playthrough across both chapters carries flags and finishes cleanly', () => {
  const s = new Story(compiled);
  let steps = 0;
  let reachedCh2End = false;

  while (steps < 200) {
    steps++;
    const cur = stepStory(s);
    if (cur.lines.some((l) => l.includes('Глава II («Город без неба») пройдена'))) {
      reachedCh2End = true;
      break;
    }
    assert.ok(cur.choices.length > 0, `Dead end at step ${steps}: ${cur.lines[0]}`);

    const find = (sub) => cur.choices.find((c) => c.text.includes(sub) && !c.tags.locked);
    const pick =
      find('Перевернуть тело') ||
      find('Перехватить руку') ||
      find('Прижать левую ладонь') ||
      find('Попытаться приподнять балку') ||
      find('Отодвинуть кирпич') ||
      find('Двигаться дальше') ||
      find('Закрыть глаза') ||
      find('Высечь искру') ||
      find('Взять клинки Корвуса') ||
      find('Сделать шаг к стене') ||
      find('Вслушаться в туман') ||
      find('Спуститься в Криптос') ||
      find('Бранн с акведука ещё дышит') ||
      find('Привалить сверху старый ящик') ||
      find('Броситься вперёд с клинками') ||
      find('Согласиться прямо') ||
      find('Вложить в его сухую ладонь') ||
      find('Шагнуть вперёд и прикрыть Ариэль') ||
      find('Прислушаться к разговору') ||
      find('Подсесть к углу') ||
      find('Потребовать правду о двойнике') ||
      cur.choices.find((c) => !c.tags.locked);

    assert.ok(pick, `No unlocked choice at step ${steps}`);
    s.ChooseChoiceIndex(pick.index);
  }

  assert.equal(reachedCh2End, true, 'Must reach Chapter 2 summary');
  assert.equal(s.variablesState.ch2_gate_result, 'respected');
  assert.equal(s.variablesState.ch2_apprentice_fate, 'hid');
  assert.equal(s.variablesState.ch2_ambush_action, 'knife');
  assert.equal(s.variablesState.ch2_zakaria_action, 'shield');
  assert.equal(s.variablesState.ch2_korvus_deal, 'demanded');
  assert.equal(s.variablesState.has_wastes_token, true);
  assert.equal(s.variablesState.ch2_heard_hekata, true);
  assert.equal(s.variablesState.ch2_heard_famir, true);
  assert.ok(s.variablesState.rep_pyro >= 2);
  assert.ok(s.variablesState.trust_ariel >= 4);
  assert.ok(s.variablesState.rep_kriptos >= 5);
  assert.ok(s.variablesState.body >= 1 && s.variablesState.body <= 4);
});

test('chapters 1 -> 2 -> 3: full playthrough earns Ember & Mask runes and reaches Ch3 ending', () => {
  const s = new Story(compiled);
  let steps = 0;
  let reachedCh3End = false;

  while (steps < 280) {
    steps++;
    const cur = stepStory(s);
    if (cur.lines.some((l) => l.includes('Глава III («Пустоши и Маска») пройдена'))) {
      reachedCh3End = true;
      break;
    }
    assert.ok(cur.choices.length > 0, `Dead end at step ${steps}: ${cur.lines[0]}`);

    const find = (sub) => cur.choices.find((c) => c.text.includes(sub) && !c.tags.locked);
    const pick =
      find('Перевернуть тело') ||
      find('Перехватить руку') ||
      find('Прижать левую ладонь') ||
      find('Попытаться приподнять балку') ||
      find('Отодвинуть кирпич') ||
      find('Двигаться дальше') ||
      find('Закрыть глаза') ||
      find('Высечь искру') ||
      find('Взять клинки Корвуса') ||
      find('Сделать шаг к стене') ||
      find('Вслушаться в туман') ||
      find('Спуститься в Криптос') ||
      find('Бранн с акведука ещё дышит') ||
      find('Привалить сверху старый ящик') ||
      find('Броситься вперёд с клинками') ||
      find('Согласиться прямо') ||
      find('Вложить в его сухую ладонь') ||
      find('Шагнуть вперёд и прикрыть Ариэль') ||
      find('Подсесть к углу') ||
      find('Принять дело и взять железный жетон') ||
      find('Выйти в Пустоши') ||
      find('Попросить у Даррена знак огня') ||
      find('Прочесть ржавые бирки') ||
      find('Сломать чёрную печать') ||
      find('Выдумать ровную холодную ложь') ||
      find('Произнести своё настоящее имя целиком') ||
      find('Вдарить Печатью Угля в сухой') ||
      cur.choices.find((c) => !c.tags.locked);

    assert.ok(pick, `No unlocked choice at step ${steps}`);
    s.ChooseChoiceIndex(pick.index);
  }

  assert.equal(reachedCh3End, true, 'Must reach Chapter 3 summary');
  assert.equal(s.variablesState.rune_gatekeeper, 1);
  assert.equal(s.variablesState.rune_witness, 1);
  assert.equal(s.variablesState.rune_ember, 1);
  assert.equal(s.variablesState.rune_mask, 1);
  assert.equal(s.variablesState.has_zakaria_letter, true);
  assert.equal(s.variablesState.has_memory_vial, true);
  assert.equal(s.variablesState.ch3_coal_outcome, 'blessed');
  assert.equal(s.variablesState.ch3_maska_stance, 'lie');
  assert.equal(s.variablesState.ch3_famir_outcome, 'ember_wall');
});

test('chapters 1 -> 4: full playthrough reaches Hekata, earns Angel & Charon runes, ends at Level III', () => {
  const s = new Story(compiled);
  let steps = 0;
  let reachedCh4End = false;

  while (steps < 360) {
    steps++;
    const cur = stepStory(s);
    if (cur.lines.some((l) => l.includes('Глава IV («Кровь на столе перемирия») пройдена'))) {
      reachedCh4End = true;
      break;
    }
    assert.ok(cur.choices.length > 0, `Dead end at step ${steps}: ${cur.lines[0]}`);

    const find = (sub) => cur.choices.find((c) => c.text.includes(sub) && !c.tags.locked);
    const pick =
      find('Перевернуть тело') ||
      find('Перехватить руку') ||
      find('Прижать левую ладонь') ||
      find('Попытаться приподнять балку') ||
      find('Отодвинуть кирпич') ||
      find('Двигаться дальше') ||
      find('Закрыть глаза') ||
      find('Высечь искру') ||
      find('Взять клинки Корвуса') ||
      find('Сделать шаг к стене') ||
      find('Вслушаться в туман') ||
      find('Спуститься в Криптос') ||
      find('Бранн с акведука ещё дышит') ||
      find('Привалить сверху старый ящик') ||
      find('Броситься вперёд с клинками') ||
      find('Согласиться прямо') ||
      find('Вложить в его сухую ладонь') ||
      find('Шагнуть вперёд и прикрыть Ариэль') ||
      find('Подсесть к углу') ||
      find('Принять дело и взять железный жетон') ||
      find('Выйти в Пустоши') ||
      find('Попросить у Даррена знак огня') ||
      find('Прочесть ржавые бирки') ||
      find('Сломать чёрную печать') ||
      find('Выдумать ровную холодную ложь') ||
      find('Произнести своё настоящее имя целиком') ||
      find('Вдарить Печатью Угля в сухой') ||
      find('Вернуться в «Ржавый Гвоздь»') ||
      find('Напомнить о Бранне') ||
      find('Присесть рядом, выслушать') ||
      find('Бросить на стол перехваченное письмо') ||
      find('Заглянуть прямо в её фонарь') ||
      find('Взять медную монету с выступа') ||
      find('Спуститься к чёрной воде') ||
      cur.choices.find((c) => !c.tags.locked);

    assert.ok(pick, `No unlocked choice at step ${steps}`);
    s.ChooseChoiceIndex(pick.index);
  }

  assert.equal(reachedCh4End, true, 'Must reach Chapter 4 summary');
  assert.equal(s.variablesState.ch4_exposed_betrayal, true);
  assert.equal(s.variablesState.rune_angel, 1);
  assert.equal(s.variablesState.rune_charon, 1);
  assert.equal(s.variablesState.has_charon_coin, true);
  assert.equal(s.variablesState.level_num, 3);
  assert.ok(s.variablesState.body >= 1 && s.variablesState.body <= 4);
});

test('chapters 1 -> 5: full playthrough collects all 7 runes and completes Hall of Severed Names', () => {
  const s = new Story(compiled);
  let steps = 0;
  let reachedCh5End = false;

  while (steps < 440) {
    steps++;
    const cur = stepStory(s);
    if (cur.lines.some((l) => l.includes('Глава V («Переправа») пройдена'))) {
      reachedCh5End = true;
      break;
    }
    assert.ok(cur.choices.length > 0, `Dead end at step ${steps}: ${cur.lines[0]}`);

    const find = (sub) => cur.choices.find((c) => c.text.includes(sub) && !c.tags.locked);
    const pick =
      find('Перевернуть тело') ||
      find('Перехватить руку') ||
      find('Прижать левую ладонь') ||
      find('Попытаться приподнять балку') ||
      find('Отодвинуть кирпич') ||
      find('Двигаться дальше') ||
      find('Закрыть глаза') ||
      find('Высечь искру') ||
      find('Взять клинки Корвуса') ||
      find('Сделать шаг к стене') ||
      find('Вслушаться в туман') ||
      find('Спуститься в Криптос') ||
      find('Бранн с акведука ещё дышит') ||
      find('Привалить сверху старый ящик') ||
      find('Броситься вперёд с клинками') ||
      find('Согласиться прямо') ||
      find('Вложить в его сухую ладонь') ||
      find('Шагнуть вперёд и прикрыть Ариэль') ||
      find('Подсесть к углу') ||
      find('Принять дело и взять железный жетон') ||
      find('Выйти в Пустоши') ||
      find('Попросить у Даррена знак огня') ||
      find('Прочесть ржавые бирки') ||
      find('Сломать чёрную печать') ||
      find('Выдумать ровную холодную ложь') ||
      find('Произнести своё настоящее имя целиком') ||
      find('Вдарить Печатью Угля в сухой') ||
      find('Вернуться в «Ржавый Гвоздь»') ||
      find('Напомнить о Бранне') ||
      find('Присесть рядом, выслушать') ||
      find('Бросить на стол перехваченное письмо') ||
      find('Заглянуть прямо в её фонарь') ||
      find('Взять медную монету с выступа') ||
      find('Спуститься к чёрной воде') ||
      find('Ступить в узкую лодку') ||
      find('Опустить в углубление медную монету') ||
      find('Опустить над водой предплечье') ||
      find('Присесть рядом без оружия') ||
      find('Пропустить голос залы сквозь Оболонь') ||
      cur.choices.find((c) => !c.tags.locked);

    assert.ok(pick, `No unlocked choice at step ${steps}`);
    s.ChooseChoiceIndex(pick.index);
  }

  assert.equal(reachedCh5End, true, 'Must reach Chapter 5 summary');
  assert.equal(s.variablesState.rune_gatekeeper, 1);
  assert.equal(s.variablesState.rune_witness, 1);
  assert.equal(s.variablesState.rune_ember, 1);
  assert.equal(s.variablesState.rune_mask, 1);
  assert.equal(s.variablesState.rune_angel, 1);
  assert.equal(s.variablesState.rune_charon, 1);
  assert.equal(s.variablesState.rune_nav, 1);
  assert.equal(s.variablesState.ch5_toll_paid, 'coin');
  assert.equal(s.variablesState.ch5_break_seen, true);
  assert.equal(s.variablesState.ch5_archive_choice, 'witness_all');
});

test('chapters 1 -> 6: all 5 endings are reachable cleanly via Chapter 6 replay', () => {
  const s = new Story(compiled);
  let steps = 0;

  while (steps < 520) {
    steps++;
    const cur = stepStory(s);
    if (cur.lines.some((l) => l.includes('Вы завершили «Пепел Инферно»'))) break;
    const find = (sub) => cur.choices.find((c) => c.text.includes(sub) && !c.tags.locked);
    const pick =
      find('Перевернуть тело') ||
      find('Перехватить руку') ||
      find('Прижать левую ладонь') ||
      find('Попытаться приподнять балку') ||
      find('Отодвинуть кирпич') ||
      find('Двигаться дальше') ||
      find('Закрыть глаза') ||
      find('Высечь искру') ||
      find('Взять клинки Корвуса') ||
      find('Сделать шаг к стене') ||
      find('Вслушаться в туман') ||
      find('Спуститься в Криптос') ||
      find('Бранн с акведука ещё дышит') ||
      find('Привалить сверху старый ящик') ||
      find('Броситься вперёд с клинками') ||
      find('Согласиться прямо') ||
      find('Вложить в его сухую ладонь') ||
      find('Шагнуть вперёд и прикрыть Ариэль') ||
      find('Подсесть к углу') ||
      find('Принять дело и взять железный жетон') ||
      find('Выйти в Пустоши') ||
      find('Попросить у Даррена знак огня') ||
      find('Прочесть ржавые бирки') ||
      find('Сломать чёрную печать') ||
      find('Выдумать ровную холодную ложь') ||
      find('Произнести своё настоящее имя целиком') ||
      find('Вдарить Печатью Угля в сухой') ||
      find('Вернуться в «Ржавый Гвоздь»') ||
      find('Напомнить о Бранне') ||
      find('Присесть рядом, выслушать') ||
      find('Бросить на стол перехваченное письмо') ||
      find('Заглянуть прямо в её фонарь') ||
      find('Взять медную монету с выступа') ||
      find('Спуститься к чёрной воде') ||
      find('Ступить в узкую лодку') ||
      find('Опустить в углубление медную монету') ||
      find('Опустить над водой предплечье') ||
      find('Присесть рядом без оружия') ||
      find('Пропустить голос залы сквозь Оболонь') ||
      find('Принять последний разговор') ||
      find('Сказать спокойно, что даже зажжённые фонари') ||
      find('Выйти на прямой камень') ||
      find('Произнести своё настоящее имя целиком') ||
      cur.choices.find((c) => !c.tags.locked);

    assert.ok(pick, `No unlocked choice at step ${steps}`);
    s.ChooseChoiceIndex(pick.index);
  }

  assert.equal(s.variablesState.ch6_ending, 'true_name', 'Should unlock TRUE ending with all 7 runes');

  // Verify the other 4 endings are ALL unlocked & reachable via Ch6 replay!
  const otherEndings = [
    ['Запечатать Третью Дверь собой', 'ash_seal'],
    ['Взять фонарь у Гекаты', 'throne'],
    ['Вдарить Печатью Угля сразу', 'ember'],
    ['Отдать ключ Корвусу', 'vulture'],
  ];

  for (const [labelSub, expectedId] of otherEndings) {
    const replayCh6 = s.currentChoices.find((c) => c.text.includes('Переиграть Главу VI'));
    assert.ok(replayCh6, 'Must offer Ch6 replay');
    s.ChooseChoiceIndex(replayCh6.index);
    let g = 0;
    while (g < 40) {
      g++;
      const c = stepStory(s);
      if (c.lines.some((l) => l.includes('Вы завершили «Пепел Инферно»'))) break;
      const target = c.choices.find((x) => x.text.includes(labelSub) && !x.tags.locked);
      const pact = c.choices.find((x) => x.text.includes('Предложить последний союз') && !x.tags.locked);
      const pick = target || pact || c.choices.find((x) => !x.tags.locked);
      s.ChooseChoiceIndex(pick.index);
    }
    assert.equal(s.variablesState.ch6_ending, expectedId, `Expected ending "${expectedId}"`);
  }
});

test('story: save/load JSON roundtrip preserves mid-chapter flags and choices', () => {
  const s = new Story(compiled);
  stepStory(s);
  s.ChooseChoiceIndex(0); // wake_1
  stepStory(s);
  s.ChooseChoiceIndex(0); // wake_2
  stepStory(s);
  s.ChooseChoiceIndex(0); // cart_body
  stepStory(s);
  s.ChooseChoiceIndex(0); // corpse_choice
  const cNode = stepStory(s);
  assert.equal(cNode.tags.format, 'choice');

  const saved = s.state.ToJson();
  const r = new Story(compiled);
  r.state.LoadJson(saved);
  assert.equal(r.currentChoices.length, 3);
  r.ChooseChoiceIndex(1); // Сорвать медную пластинку
  stepStory(r);
  assert.equal(r.variablesState.ch1_took_plate, true);
  assert.equal(r.variablesState.rune_witness, 1);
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

test('chapters: ChoosePathString jumps cleanly into all 6 chapter openings', () => {
  const openings = [
    ['ch01_opening', 'Серая черта'],
    ['ch02_opening', 'Город без неба'],
    ['ch03_opening', 'Пустоши и Маска'],
    ['ch04_opening', 'Кровь на столе перемирия'],
    ['ch05_opening', 'Переправа'],
    ['ch06_opening', 'Цена Корвуса'],
  ];
  for (const [knot, expectedTitle] of openings) {
    const s = new Story(compiled);
    s.ChoosePathString(knot);
    const node = stepStory(s);
    assert.ok(node.lines.join(' ').length > 20, `Empty opening text for ${knot}`);
    assert.equal(node.tags.chapter, expectedTitle, `Wrong chapter tag for ${knot}`);
    assert.ok(s.currentChoices.length >= 1, `No exit choice for ${knot}`);
  }
});
