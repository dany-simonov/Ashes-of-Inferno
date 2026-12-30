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

test('seventh octave: full Ch I -> Ch II playthrough triggers BOTH vow bites, tainted watermark synergy, and Varnava key exit', () => {
  const s = new Story(compiled);
  let steps = 0;
  let reachedCh2Summary = false;

  while (steps < 160) {
    steps++;
    const cur = stepStory(s);
    if (cur.lines.some((l) => l.includes('Глава II («Тяжёлый Воск») пройдена'))) {
      reachedCh2Summary = true;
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
      find('Продолжить путь в Главу II') ||
      find('Исполнить Обет Звонарям') ||
      find('Принять тёмный обмен') ||
      find('Спуститься в Подклет Глухих') ||
      find('Взять сдвоенный ключ Варнавы') ||
      find('Подняться на Чердак Подписчиков') ||
      find('Показать Чёрную примочку Осквернённых') ||
      find('Войти на Заставу Епископа Ограды') ||
      find('Незаметно подложить пустой лист') ||
      find('Перейти к тихому пересчёту перед Решёткой') ||
      find('отпереть служебную дверь за алтарём сдвоенным ключом') ||
      cur.choices[0];

    assert.ok(pick, `Dead end at step ${steps}`);
    s.ChooseChoiceIndex(pick.index);
  }

  assert.equal(reachedCh2Summary, true);
  assert.equal(s.variablesState.ch2_bell_bite_outcome, 'paid');
  assert.equal(s.variablesState.ch2_taint_bite_outcome, 'paid');
  assert.equal(s.variablesState.has_varnava_cipher, true);
  assert.equal(s.variablesState.ch2_forger_deal, 'taint_synergy');
  assert.equal(s.variablesState.has_varnava_key, true);
  assert.equal(s.variablesState.ch2_varnava_fate, 'hidden_deaf');
  assert.equal(s.variablesState.ch2_tier3_route, 'varnava_key');
  assert.equal(s.variablesState.level_num, 3);
  assert.ok(s.variablesState.rank >= 3);
});

test('seventh octave: Ch II jumps cleanly via ChoosePathString and wax-route exits cleanly', () => {
  const s = new Story(compiled);
  s.ChoosePathString('oct_ch02_opening');
  const first = stepStory(s);
  assert.equal(first.tags.chapter, 'Тяжёлый Воск');
  let steps = 0;
  let reached = false;
  while (steps < 90) {
    steps++;
    const cur = stepStory(s);
    if (cur.lines.some((l) => l.includes('Глава II («Тяжёлый Воск») пройдена'))) {
      reached = true;
      break;
    }
    const find = (sub) => cur.choices.find((c) => c.text.includes(sub));
    const pick =
      find('Подняться на Чердак Подписчиков') ||
      find('Заплатить допуском') ||
      find('Не задерживаться') ||
      find('Подать поддельный пропуск Подписчиков') ||
      cur.choices[0];
    s.ChooseChoiceIndex(pick.index);
  }
  assert.equal(reached, true);
  assert.equal(s.variablesState.ch2_tier3_route, 'forged');
});

test('seventh octave: Ch III jumps cleanly, tracks visit order, combos Varnava cipher, and passes Akim + Raphael', () => {
  const s = new Story(compiled);
  s.variablesState.has_varnava_cipher = true;
  s.variablesState.has_three_seal_doc = true;
  s.variablesState.revealed_erased_name = true;
  s.variablesState.debt_tainted = 1;
  s.variablesState.taint = 1;
  s.ChoosePathString('oct_ch03_opening');
  const first = stepStory(s);
  assert.equal(first.tags.chapter, 'Три Архиепископа');

  let steps = 0;
  let reachedSummary = false;
  while (steps < 120) {
    steps++;
    const cur = stepStory(s);
    if (cur.lines.some((l) => l.includes('Глава III («Три Архиепископа») пройдена'))) {
      reachedSummary = true;
      break;
    }
    const find = (sub) => cur.choices.find((c) => c.text.includes(sub));
    const pick =
      find('Пройти мимо него прямо к главному узлу') ||
      find('Спуститься к сырому воздуховоду') ||
      find('Соединить рожок с шифром Варнавы') ||
      find('Подняться обратно в Мостовую Галерею') ||
      find('Крыло Приходов') ||
      find('Принять кружку настоя') ||
      find('Сказать прямо: порядок держится') ||
      find('Вернуться в Мостовую Галерею') ||
      find('Крыло Буквы') ||
      find('Поклониться по чину') ||
      find('Ответить строго по уставу') ||
      find('Поблагодарить и вернуться') ||
      find('Крыло Зеркал') ||
      find('Кашлянуть негромко') ||
      find('Пообещать поддержку Крылу Зеркал') ||
      find('Явиться в Малую Судную Галерею') ||
      find('Холодно осадить писца') ||
      find('Назвать его собственную закрытую поправку') ||
      find('Спуститься по старой вентиляционной трубе') ||
      find('Подвести итоги Главы III') ||
      cur.choices[0];
    assert.ok(pick, `Dead end in Ch III at step ${steps}`);
    s.ChooseChoiceIndex(pick.index);
  }

  assert.equal(reachedSummary, true);
  assert.equal(s.variablesState.ch3_hub_first, 'savva');
  assert.equal(s.variablesState.ch3_hub_count, 3);
  assert.equal(s.variablesState.ch3_eavesdropped_raphael, true);
  assert.equal(s.variablesState.has_tainted_cipher_key, true);
  assert.equal(s.variablesState.ch3_raphael_verdict, 'shaken_truth');
  assert.equal(s.variablesState.ch3_tier4_route, 'tainted_pipe');
  assert.equal(s.variablesState.level_num, 4);
});

test('seventh octave: Ch IV jumps cleanly, saves Deaf, meets Naomi with tainted ink trade, takes Vow Bite #2, and reaches Ch IV summary', () => {
  const s = new Story(compiled);
  s.variablesState.seal_taint_script = 1;
  s.variablesState.seal_deaf_ear = 1;
  s.variablesState.has_tainted_cipher_key = true;
  s.variablesState.has_agafia_parcel = true;
  s.variablesState.debt_arch = 1;
  s.variablesState.debt_tainted = 1;
  s.variablesState.taint = 1;
  s.variablesState.ch1_agafia_action = 'trusted';
  s.variablesState.ch3_tier4_route = 'mirrors_mandate';
  s.ChoosePathString('oct_ch04_opening');
  const first = stepStory(s);
  assert.equal(first.tags.chapter, 'Цех Дневного Света');

  let steps = 0;
  let reachedSummary = false;
  while (steps < 140) {
    steps++;
    const cur = stepStory(s);
    if (cur.lines.some((l) => l.includes('Глава IV («Цех Дневного Света») пройдена'))) {
      reachedSummary = true;
      break;
    }
    const find = (sub) => cur.choices.find((c) => c.text.includes(sub));
    const pick =
      find('Перевести дыхание') ||
      find('Дождаться старшего механика') ||
      find('Перейти сразу к узлу трёх линий') ||
      find('Спуститься в Свинцовые цистерны') ||
      find('Поговорить с Вероной') ||
      find('Пройти к переборке и попытаться спасти') ||
      find('Налечь на левый маховик') ||
      find('Войти в зал Водонапорного органа') ||
      find('Подняться в Шахту Четвёртой зеркальной башни') ||
      find('Решить, что делать с аварийной трещиной') ||
      find('Честно переписать замеры прогиба') ||
      find('Проскользнуть по линии № 4 к слепой камере') ||
      find('Показать Наоми след Осквернённых') ||
      find('Капнуть Чёрной примочкой на сгиб схемы') ||
      find('Отдать запас масла') ||
      find('Удержать договор с Наоми') ||
      find('Подняться скрытым «ходом старых свидетелей»') ||
      find('Подвести итоги Главы IV') ||
      cur.choices[0];
    assert.ok(pick, `Dead end in Ch IV at step ${steps}`);
    s.ChooseChoiceIndex(pick.index);
  }

  assert.equal(reachedSummary, true);
  assert.equal(s.variablesState.ch4_hub_first, 'cisterns');
  assert.equal(s.variablesState.ch4_hub_count, 3);
  assert.equal(s.variablesState.ch4_deaf_saved, true);
  assert.equal(s.variablesState.ch4_naomi_met, true);
  assert.equal(s.variablesState.ch4_naomi_stance, 'tainted_pact');
  assert.equal(s.variablesState.has_dome_blueprint, true);
  assert.equal(s.variablesState.ch4_bite_done, true);
  assert.equal(s.variablesState.ch4_bite_paid, 'oil');
  assert.equal(s.variablesState.ch4_resolution, 'naomi_pact');
  assert.equal(s.variablesState.ch4_tier5_route, 'naomi_blueprint_path');
  assert.equal(s.variablesState.level_num, 5);
});

test('seventh octave: Ch V jumps cleanly, completes hub, triggers reverse flashback and Vow Bite #3, earns Cherub ash seal, and exits to Ch VI', () => {
  const s = new Story(compiled);
  s.variablesState.has_dome_blueprint = true;
  s.variablesState.has_three_seal_doc = true;
  s.variablesState.has_tainted_ink = true;
  s.variablesState.has_black_salt = true;
  s.variablesState.debt_arch = 1;
  s.variablesState.debt_bell = 1;
  s.variablesState.debt_tainted = 1;
  s.variablesState.taint = 2;
  s.variablesState.rank = 3;
  s.variablesState.harmony = 42;
  s.variablesState.ch4_tier5_route = 'naomi_blueprint_path';
  s.ChoosePathString('oct_ch05_opening');
  const first = stepStory(s);
  assert.equal(first.tags.chapter, 'Заседание без Свидетелей');

  let steps = 0;
  let reachedSummary = false;
  while (steps < 160) {
    steps++;
    const cur = stepStory(s);
    if (cur.lines.some((l) => l.includes('Глава V («Заседание без Свидетелей») пройдена'))) {
      reachedSummary = true;
      break;
    }
    const find = (sub) => cur.choices.find((c) => c.text.includes(sub));
    const pick =
      find('Войти в Архив Тёплого Пергамента') ||
      find('Подняться по железной лестнице') ||
      find('Взять подлинную') ||
      find('Забрать') ||
      find('Вернуться к бронзовым вратам') ||
      find('Вернуться к переходу') ||
      find('Спуститься в Слуховой коридор') ||
      find('Подойти к рогожной шторе') ||
      find('Отказаться от подмены ради правды') ||
      find('Отказать Исаии') ||
      find('Подойти к бронзовым вратам') ||
      find('Перейти прямо к закрытым вратам') ||
      find('Подойти к круглому сланцевому столу') ||
      find('Не отдёргивать руку') ||
      find('Всмотреться в первый разрыв') ||
      find('Собрать дыхание и вырваться обратно') ||
      find('Выложить подлинную Первую страницу') ||
      find('Положить на стол схему купола') ||
      find('Выслушать допрос о тепле') ||
      find('Признаться честно') ||
      find('Дождаться, когда откроется дверь') ||
      find('Ответить жёстко') ||
      find('Выслушать итоговое решение') ||
      find('Потребовать Печать Пепла Херувимов') ||
      find('Выйти из Слепой Палаты на порог') ||
      find('Шагнуть прямо к месту привала') ||
      find('Идти с Печатью Пепла Херувимов') ||
      find('Подвести итоги Главы V') ||
      cur.choices[0];
    assert.ok(pick, `Dead end in Ch V at step ${steps}`);
    s.ChooseChoiceIndex(pick.index);
  }

  assert.equal(reachedSummary, true);
  assert.equal(s.variablesState.ch5_reverse_seen, true);
  assert.equal(s.variablesState.ch5_visited_vault, true);
  assert.equal(s.variablesState.ch5_visited_echo_corridor, true);
  assert.equal(s.variablesState.has_cherub_ash_seal, true);
  assert.equal(s.variablesState.ch5_tier6_route, 'cherub_seal');
  assert.equal(s.variablesState.level_num, 6);
});

test('seventh octave: Ch VI jumps cleanly, visits Old Company & Throne anchor, reveals Nafanael wing, resolves Vow Bite #4, meets Ezrael, and exits to Ch VII', () => {
  const s = new Story(compiled);
  s.variablesState.has_cherub_ash_seal = true;
  s.variablesState.has_original_first_page = true;
  s.variablesState.has_dome_blueprint = true;
  s.variablesState.debt_arch = 1;
  s.variablesState.debt_bell = 1;
  s.variablesState.debt_tainted = 1;
  s.variablesState.taint = 2;
  s.variablesState.rank = 3;
  s.variablesState.harmony = 40;
  s.variablesState.ch5_tier6_route = 'cherub_seal';
  s.ChoosePathString('oct_ch06_opening');
  const first = stepStory(s);
  assert.equal(first.tags.chapter, 'Мост Престолов');

  let steps = 0;
  let reachedSummary = false;
  let visitedShutter = false;
  let visitedFomaLoad = false;
  while (steps < 180) {
    steps++;
    const cur = stepStory(s);
    if (cur.lines.some((l) => l.includes('Мост Престолов») пройдена') || l.includes('Глава VI («Мост Престолов»)'))) {
      reachedSummary = true;
      break;
    }
    const find = (sub) => cur.choices.find((c) => c.text.includes(sub));
    const pick =
      find('Ступить глубже на пролёт') ||
      find('Свернуть налево к сторожке Старой Роты') ||
      find('Поздороваться со старшим смены') ||
      find('я видел схему купола') ||
      (!visitedShutter && find('Попросить приоткрыть ставень')) ||
      find('вернуться на развилку') ||
      find('Вернуться на развилку') ||
      find('Войти внутрь бронзового якоря') ||
      find('Войти в тёмный проём полого якоря') ||
      find('Подняться по изогнутым ступеням') ||
      (!visitedFomaLoad && find('Спросить прямо: выдержит ли бронзовая тяга')) ||
      find('Выйти обратно на развилку') ||
      find('Перейти прямо к северному устою') ||
      find('Идти вперёд по мосту') ||
      find('Подойти к северному устою') ||
      find('почему у тебя только одно крыло') ||
      find('Поблагодарить Вестника') ||
      find('Подняться к широким ступеням') ||
      find('Выслушать окончательное требование Канцелярии') ||
      find('Показать Печать Пепла Херувимов') ||
      find('Спуститься на две ступени к мастеру Фоме') ||
      find('Присягнуть, что не дашь перетянуть') ||
      find('Подойти к Исаие у холодной колонны') ||
      find('Смыть соль насухо') ||
      find('Переступить порог Каменного клироса') ||
      find('Подняться на Каменный клирос') ||
      find('Пройти мимо пюпитра на Каменный клирос') ||
      find('Пройти дальше на Каменный клирос') ||
      find('Подняться на светлый круг Каменного клироса') ||
      find('Постучать костяшками в низкую дверцу кельи') ||
      find('Спросить прямо: зачем сто лет назад') ||
      find('Перейти к трём главным вопросам') ||
      find('я хочу найти меру') ||
      find('Выйти из кельи прямо к Вратам') ||
      find('Выйти к Вратам Седьмого Звона') ||
      find('Встать перед печами с петлёй Мирона') ||
      find('Перевести дыхание перед Вратами') ||
      find('Подвести итоги Главы VI') ||
      cur.choices[0];
    if (pick?.text.includes('Попросить приоткрыть ставень')) visitedShutter = true;
    if (pick?.text.includes('выдержит ли бронзовая тяга')) visitedFomaLoad = true;
    assert.ok(pick, `Dead end in Ch VI at step ${steps}`);
    s.ChooseChoiceIndex(pick.index);
  }

  assert.equal(reachedSummary, true);
  assert.equal(s.variablesState.ch6_visited_old_company, true);
  assert.equal(s.variablesState.ch6_visited_anchor, true);
  assert.equal(s.variablesState.has_outside_memory_token, true);
  assert.equal(s.variablesState.ch6_nafanael_wing_revealed, true);
  assert.equal(s.variablesState.has_nafanael_feather_seal, true);
  assert.equal(s.variablesState.ch6_bite_four_done, true);
  assert.equal(s.variablesState.ch6_ezrael_met, true);
  assert.equal(s.variablesState.has_ezrael_black_quill, true);
  assert.equal(s.variablesState.level_num, 7);
});

test('seventh octave: Ch VII unlocks and completes ALL 7 ENDINGS cleanly via finale replay', () => {
  const endings = [
    ['I · «Неровная Мера»', 'harmony_measure'],
    ['II · «Ровный Строй»', 'choir_silence'],
    ['III · «Железное Небо»', 'powers_rebuild'],
    ['IV · «Тайный Пересчёт»', 'college_secret'],
    ['V · «Пепел Чёрной Соли»', 'tainted_reckoning'],
    ['VI · «Ветер Снаружи»', 'open_gate_exodus'],
    ['VII · «Последняя Строка»', 'personal_departure'],
  ];

  for (const [label, expectedId] of endings) {
    const s = new Story(compiled);
    s.variablesState.ch7_memory_kept = 2;
    s.variablesState.has_ezrael_black_quill = true;
    s.variablesState.has_dome_blueprint = true;
    s.variablesState.has_outside_memory_token = true;
    s.variablesState.ch6_miron_spoke = true;
    s.variablesState.rank = 3;
    s.variablesState.taint = 3;
    s.variablesState.rep_tainted = 4;
    s.variablesState.debt_arch = 0;
    s.variablesState.debt_bell = 0;
    s.variablesState.debt_tainted = 0;
    s.ChoosePathString('oct_ch07_last_choice');

    let reachedCredits = false;
    for (let step = 0; step < 20; step++) {
      const cur = stepStory(s);
      if (cur.lines.some((l) => l.includes('Вы завершили «Седьмую Октаву»'))) {
        reachedCredits = true;
        break;
      }
      const pick = cur.choices.find((c) => c.text.includes(label)) || cur.choices[0];
      assert.ok(pick, `Missing choice for ending ${expectedId}`);
      s.ChooseChoiceIndex(pick.index);
    }
    assert.equal(reachedCredits, true, `Did not reach credits for ${expectedId}`);
    assert.equal(s.variablesState.ch7_book_complete, true);
    assert.equal(s.variablesState.ch7_ending, expectedId);
  }
});
