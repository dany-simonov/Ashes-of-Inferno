import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { Story } from 'inkjs';

const compiledPath = path.resolve('src/story/books/right_to_sign/compiled.json');
const loadStory = () => new Story(fs.readFileSync(compiledPath, 'utf8'));

test('Право Подписи: начальное состояние переменных и лимиты', () => {
  const story = loadStory();
  assert.equal(story.variablesState['stability'], 3);
  assert.equal(story.variablesState['stack'], 68);
  assert.equal(story.variablesState['compromat'], 0);
  assert.equal(story.variablesState['bit_a'], 0);
  assert.equal(story.variablesState['bit_b'], 0);
  assert.equal(story.variablesState['bit_c'], 0);
  assert.equal(story.variablesState['codex_unlocked'], '');
});

test('Право Подписи: все 8 глав 000..111 доступны через ChoosePathString', () => {
  const story = loadStory();
  for (let i = 1; i <= 8; i++) {
    const knot = `rts_ch0${i}_start`;
    story.ChoosePathString(knot);
    const text = story.ContinueMaximally();
    assert.ok(text.trim().length > 20, `Пустой текст в узле ${knot}`);
    assert.equal(story.variablesState['level_num'], i);
  }
});

test('Право Подписи: вектор 2³ честно маршрутизирует во все 8 финалов 000..111', () => {
  for (let mask = 0; mask < 8; mask++) {
    const bitA = (mask >> 2) & 1;
    const bitB = (mask >> 1) & 1;
    const bitC = mask & 1;
    const expected = `${bitA}${bitB}${bitC}`;

    const story = loadStory();
    story.variablesState['bit_a'] = bitA;
    story.variablesState['bit_b'] = bitB;
    story.variablesState['bit_c'] = bitC;
    story.ChoosePathString('rts_route_ending');
    const text = story.ContinueMaximally();

    assert.equal(story.variablesState['ending_id'], expected, `Ожидался финал ${expected}`);
    assert.equal(story.variablesState['game_completed'], true);
    assert.ok(text.includes(expected), `Текст финала не содержит код ${expected}`);
    // Проверяем все 3 экрана финала (Экран 1 -> Часть II -> Эпилог -> DONE)
    assert.equal(story.currentChoices.length, 1, `Финал ${expected}: ожидался переход к Части II`);
    story.ChooseChoiceIndex(0);
    const part2 = story.ContinueMaximally();
    assert.ok(part2.trim().length > 80, `Пустая Часть II в финале ${expected}`);
    assert.equal(story.currentChoices.length, 1, `Финал ${expected}: ожидался переход к Эпилогу`);
    story.ChooseChoiceIndex(0);
    const epilogue = story.ContinueMaximally();
    assert.ok(epilogue.includes(expected), `Эпилог финала ${expected} не содержит код ${expected}`);
    assert.equal(story.currentChoices.length, 0, `Финал ${expected}: после эпилога должен быть DONE`);
  }
});

test('Право Подписи: полное прохождение Главы I с Укусом Компромата № 1 и roundtrip', () => {
  const story = loadStory();
  story.ContinueMaximally();
  // Вход и получение токена от Елены
  story.ChooseChoiceIndex(0);
  story.ContinueMaximally();
  assert.equal(story.variablesState['key_sig'], true);

  // Выбор молча принять токен -> хаб утра
  story.ChooseChoiceIndex(1);
  story.ContinueMaximally();
  story.ChooseChoiceIndex(0); // Посмотреть направления
  story.ContinueMaximally();

  // Ветка 2: Шлюз «В-04» (через транзитный вагон)
  story.ChooseChoiceIndex(1);
  story.ContinueMaximally();
  story.ChooseChoiceIndex(0); // Выйти у перехода
  story.ContinueMaximally();
  story.ChooseChoiceIndex(1); // Снять буфер осторожно
  story.ContinueMaximally();
  assert.equal(story.variablesState['key_dump'], true);
  story.ChooseChoiceIndex(0); // Разобрать кривую
  story.ContinueMaximally();
  story.ChooseChoiceIndex(0); // Вернуться в хаб
  story.ContinueMaximally();

  // Идём в предбанник -> Артур Бланш -> Зал Совета -> Перерыв -> Раунд 2 -> Укус № 1
  let steps = 0;
  while (story.currentChoices.length > 0 && steps < 18) {
    const ch = story.currentChoices;
    const goBoardroom = ch.findIndex((c) => /залу заседаний|Довольно/i.test(c.text));
    story.ChooseChoiceIndex(goBoardroom >= 0 ? goBoardroom : 0);
    story.ContinueMaximally();
    if (story.variablesState['compromat'] === 1) break;
    steps++;
  }

  assert.equal(story.variablesState['compromat'], 1, 'Должен сработать Укус Компромата № 1');
  assert.equal(story.variablesState['debt_compromat'], 1);

  const saved = story.state.ToJson();
  const restored = loadStory();
  restored.state.LoadJson(saved);
  assert.equal(restored.variablesState['compromat'], 1);
  assert.equal(restored.variablesState['key_sig'], true);
  assert.equal(restored.variablesState['key_dump'], true);
});

function chooseBy(story, re) {
  const idx = story.currentChoices.findIndex((c) => re.test(c.text));
  assert.ok(idx >= 0, `Не найден выбор по ${re}; доступны: ${story.currentChoices.map((c) => c.text).join(' | ')}`);
  story.ChooseChoiceIndex(idx);
  story.ContinueMaximally();
}

test('Право Подписи: полное прохождение Главы II (токены key_rad, key_shaper, лидар Хаген и выбор bit_a)', () => {
  const story = loadStory();
  story.variablesState['key_sig'] = true;
  story.variablesState['key_dump'] = true;
  story.ChoosePathString('rts_ch02_start');
  story.ContinueMaximally();
  chooseBy(story, /шагнуть на ось/i);
  chooseBy(story, /осмотреть маршруты|Выбрать направление/i);
  if (/Выбрать направление/i.test(story.currentChoices[0]?.text || '')) chooseBy(story, /Выбрать направление/i);

  // Ветка 1: южные радиаторы и Давид Коэн -> key_rad
  chooseBy(story, /южным радиаторам/i);
  chooseBy(story, /техническому рукаву/i);
  chooseBy(story, /мастерскую «Шеврон-0»/i);
  chooseBy(story, /решению о ключе/i);
  chooseBy(story, /Обещать не трогать/i);
  assert.equal(story.variablesState['key_rad'], true);
  chooseBy(story, /Вернуться к центральному/i);

  // Ветка 2: Тимур Асадов -> key_shaper + разбор дампа В-04
  chooseBy(story, /клетку Фарадея/i);
  chooseBy(story, /Постучать/i);
  chooseBy(story, /Принять шейпер/i);
  assert.equal(story.variablesState['key_shaper'], true);
  chooseBy(story, /буфера? «В-04»/i);
  chooseBy(story, /сырого буфера/i);
  assert.equal(story.variablesState['ch02_dump_analyzed'], true);
  chooseBy(story, /Вернуться к коридору/i);

  // Ветка 3: Нора Хаген -> ch02_hagen_debris
  chooseBy(story, /Норе Хаген/i);
  chooseBy(story, /Понаблюдать/i);
  chooseBy(story, /Задать вопрос/i);
  chooseBy(story, /не давить/i);
  assert.equal(story.variablesState['ch02_hagen_debris'], true);
  chooseBy(story, /Вернуться к коридору/i);

  // Переход к учебному сбою в секторе 4 -> встреча и bit_a = 1
  chooseBy(story, /учебному сбою/i);
  chooseBy(story, /аварийный ключ радиаторов/i);
  chooseBy(story, /с Давидом/i);
  chooseBy(story, /переборке экранированной/i);
  chooseBy(story, /Войти в экранированную/i);
  chooseBy(story, /bit_a = 1/i);
  assert.equal(story.variablesState['bit_a'], 1);
  chooseBy(story, /Подняться обратно/i);
  chooseBy(story, /торцевого иллюминатора/i);
  chooseBy(story, /Подвести итог/i);
  chooseBy(story, /Трафик и Лобби/i);
  assert.equal(story.variablesState['level_num'], 3);
});

test('Право Подписи: полное прохождение Главы III (оптика, Арбитраж, салоны, голосование SLA и вызов Кляйна)', () => {
  const story = loadStory();
  story.variablesState['bit_a'] = 1;
  story.variablesState['key_sig'] = true;
  story.variablesState['key_dump'] = true;
  story.variablesState['key_shaper'] = true;
  story.variablesState['key_rad'] = true;
  story.ChoosePathString('rts_ch03_start');
  story.ContinueMaximally();
  chooseBy(story, /стеклянной балки/i);
  chooseBy(story, /Осмотреть направления/i);
  chooseBy(story, /первый шаг/i);

  // Ветка 1: оптика -> зеркало -> шейпер
  chooseBy(story, /Оптический зал/i);
  chooseBy(story, /досье «Комплаенса»/i);
  chooseBy(story, /прогнать шейпер/i);
  assert.equal(story.variablesState['ch03_shaper_used'], true);
  chooseBy(story, /Выйти из оптического/i);

  // Ветка 2: Арбитраж -> Бланш отказ
  chooseBy(story, /Антимонопольный Арбитраж/i);
  chooseBy(story, /задержку лечения Варгаса/i);
  chooseBy(story, /Выйти в коридор к Артуру/i);
  chooseBy(story, /Отказать и прямо предупредить/i);
  chooseBy(story, /Вернуться к развилке/i);

  // Голосование -> пинг Кляйна -> Елена -> итог -> Глава IV
  chooseBy(story, /голосованию по меморандуму/i);
  assert.equal(story.variablesState['ch03_vote_result'], 'charter');
  chooseBy(story, /Выйти в коридор сразу после/i);
  chooseBy(story, /уведомление «Вектор-Мед»/i);
  chooseBy(story, /Найти Елену/i);
  chooseBy(story, /последние указания Елены/i);
  chooseBy(story, /Подвести итог/i);
  chooseBy(story, /Лизинг Тела/i);
  assert.equal(story.variablesState['level_num'], 4);
});

test('Право Подписи: полное прохождение Главы IV (Лидия Грей, key_bypass, Кляйн, Укус № 2 и bit_b)', () => {
  const story = loadStory();
  story.variablesState['bit_a'] = 1;
  story.variablesState['compromat'] = 1;
  story.variablesState['debt_compromat'] = 1;
  story.variablesState['key_sig'] = true;
  story.variablesState['key_dump'] = true;
  story.variablesState['key_shaper'] = true;
  story.variablesState['key_rad'] = true;
  story.ChoosePathString('rts_ch04_start');
  story.ContinueMaximally();
  chooseBy(story, /главной дуге/i);
  chooseBy(story, /Осмотреть второй сектор/i);
  chooseBy(story, /первый шаг/i);

  // Ветка 1: Лидия Грей -> био-байпас key_bypass
  chooseBy(story, /Лидии Грей/i);
  chooseBy(story, /стерильным металлом/i);
  chooseBy(story, /байпасе/i);
  chooseBy(story, /Поставить био-байпас/i);
  assert.equal(story.variablesState['key_bypass'], true);
  chooseBy(story, /проверить руку/i);
  chooseBy(story, /Поблагодарить Лидию/i);
  chooseBy(story, /Вернуться к развилке/i);

  // Ветка 2: Клиника Кляйна
  chooseBy(story, /Клиника «Вектор-Мед»/i);
  chooseBy(story, /биопечатный зал/i);
  chooseBy(story, /архивных цилиндров/i);
  chooseBy(story, /диагностический кабинет/i);
  chooseBy(story, /невозмутимое лицо/i);
  chooseBy(story, /Вернуться к развилке/i);

  // Развязка -> Укус Компромата № 2 -> bit_b = 1 -> Луна (Глава V)
  chooseBy(story, /развязке в клинике/i);
  assert.equal(story.variablesState['compromat'], 2);
  assert.equal(story.variablesState['debt_compromat'], 2);
  chooseBy(story, /стальной колонне/i);
  chooseBy(story, /защищённый канал Тимура/i);
  chooseBy(story, /bit_b = 1/i);
  assert.equal(story.variablesState['bit_b'], 1);
  chooseBy(story, /входящее уведомление/i);
  chooseBy(story, /грузовому доку/i);
  chooseBy(story, /Подвести итог/i);
  chooseBy(story, /Кратер Шеклтон/i);
  assert.equal(story.variablesState['level_num'], 5);
});

test('Право Подписи: полное прохождение Главы V (Олег Савин, key_shackleton, Коваль, реверс В-04 -> Глава VI)', () => {
  const story = loadStory();
  story.variablesState['bit_a'] = 1;
  story.variablesState['bit_b'] = 1;
  story.variablesState['compromat'] = 2;
  story.variablesState['debt_compromat'] = 2;
  story.variablesState['key_sig'] = true;
  story.variablesState['key_dump'] = true;
  story.variablesState['key_shaper'] = true;
  story.variablesState['key_rad'] = true;
  story.variablesState['key_bypass'] = true;
  story.ChoosePathString('rts_ch05_start');
  story.ContinueMaximally();
  chooseBy(story, /электростатическую рамку/i);
  chooseBy(story, /первый шаг на Луне/i);

  // Ветка 1: Катапульта и Олег Савин -> key_shackleton
  chooseBy(story, /Электромагнитная катапульта/i);
  chooseBy(story, /капсулу льда/i);
  chooseBy(story, /Олегу Савину/i);
  chooseBy(story, /key_shackleton = true/i);
  assert.equal(story.variablesState['key_shackleton'], true);
  chooseBy(story, /Запомнить слова Олега/i);

  // Ветка 2: Башня «Перигея» и Ирина Коваль
  chooseBy(story, /Башня «Перигея»/i);
  chooseBy(story, /башн[ию] «Перигея»/i);
  chooseBy(story, /не доверяет Земле/i);
  chooseBy(story, /главному вопросу/i);
  chooseBy(story, /негласный союз/i);
  assert.equal(story.variablesState['ch05_koval_pact'], true);
  chooseBy(story, /Вернуться к маршрутам/i);

  // Реверсивный разбор ночи В-04 (5 шагов назад: 02:14 -> 23:40)
  chooseBy(story, /реверсивный разбор/i);
  chooseBy(story, /01:58/i);
  chooseBy(story, /01:20/i);
  chooseBy(story, /00:15/i);
  chooseBy(story, /23:40/i);
  assert.equal(story.variablesState['ch05_reverse_done'], true);
  chooseBy(story, /Перевести дыхание/i);
  chooseBy(story, /тишину диспетчерской/i);
  chooseBy(story, /приёму пакета DTN/i);
  chooseBy(story, /Подвести итог/i);
  chooseBy(story, /Пакет с Марса/i);
  assert.equal(story.variablesState['level_num'], 6);
});

test('Право Подписи: полное прохождение Главы VI (София Морено, key_mars, Укус № 3 и bit_c -> Глава VII)', () => {
  const story = loadStory();
  story.variablesState['bit_a'] = 1;
  story.variablesState['bit_b'] = 1;
  story.variablesState['compromat'] = 2;
  story.variablesState['debt_compromat'] = 2;
  story.variablesState['key_sig'] = true;
  story.variablesState['key_dump'] = true;
  story.variablesState['key_shaper'] = true;
  story.variablesState['key_rad'] = true;
  story.variablesState['key_bypass'] = true;
  story.variablesState['key_shackleton'] = true;
  story.ChoosePathString('rts_ch06_start');
  story.ContinueMaximally();
  chooseBy(story, /оглавление пакета/i);
  chooseBy(story, /первый раздел/i);

  // Сегмент 1: София Морено и кварцевый ключ key_mars
  chooseBy(story, /Софии Морено/i);
  chooseBy(story, /кадры жизни/i);
  chooseBy(story, /пылевой бури/i);
  chooseBy(story, /кварцевый архив/i);
  chooseBy(story, /key_mars = true/i);
  assert.equal(story.variablesState['key_mars'], true);
  chooseBy(story, /Вернуться к разделам/i);

  // Сегмент 2: 4 байта 2219-го + дамп + письмо родителей
  chooseBy(story, /Исходный дамп/i);
  chooseBy(story, /кто именно отправил/i);
  chooseBy(story, /обновления «Комплаенса»/i);
  chooseBy(story, /личное письмо/i);
  assert.equal(story.variablesState['ch06_memo_read'], true);
  chooseBy(story, /жестяной банкой чая/i);
  chooseBy(story, /Вернуться к разделам/i);

  // Ожидание ответа -> Укус Компромата № 3 -> bit_c = 1 -> Глава VII
  chooseBy(story, /ожиданию обратного пакета/i);
  chooseBy(story, /кабину пилота/i);
  chooseBy(story, /ответ д-ра Софии/i);
  chooseBy(story, /стыковки/i);
  assert.equal(story.variablesState['compromat'], 3);
  assert.equal(story.variablesState['debt_compromat'], 3);
  chooseBy(story, /Елены Сторм/i);
  chooseBy(story, /сообщения поддержки/i);
  chooseBy(story, /бит C/i);
  chooseBy(story, /bit_c = 1/i);
  assert.equal(story.variablesState['bit_c'], 1);
  chooseBy(story, /Подвести итог/i);
  chooseBy(story, /Шлюз Перекрыт/i);
  assert.equal(story.variablesState['level_num'], 7);
});

test('Право Подписи: полное прохождение Главы VII (3 кризиса, все новые сцены, Укус № 4 -> Глава VIII)', () => {
  const story = loadStory();
  story.variablesState['bit_a'] = 1;
  story.variablesState['bit_b'] = 1;
  story.variablesState['bit_c'] = 1;
  story.variablesState['compromat'] = 3;
  story.variablesState['debt_compromat'] = 3;
  story.variablesState['key_sig'] = true;
  story.variablesState['key_dump'] = true;
  story.variablesState['key_shaper'] = true;
  story.variablesState['key_rad'] = true;
  story.variablesState['key_bypass'] = true;
  story.variablesState['key_shackleton'] = true;
  story.variablesState['key_mars'] = true;
  story.ChoosePathString('rts_ch07_start');
  story.ContinueMaximally();
  chooseBy(story, /аварийному коридору/i);
  chooseBy(story, /распределителю оси/i);
  chooseBy(story, /очаги кризиса/i);

  // Ветка 1: южные радиаторы + сбросной клапан Миры
  chooseBy(story, /Южные радиаторы/i);
  chooseBy(story, /ключ радиаторов/i);
  assert.equal(story.variablesState['ch07_rad_saved'], true);
  chooseBy(story, /стравить давление/i);
  chooseBy(story, /Выслушать Давида/i);
  chooseBy(story, /пожатием рук/i);
  chooseBy(story, /Вернуться к центральному/i);

  // Ветка 2: внешний периметр Норы Хаген + вызов Ирины Коваль
  chooseBy(story, /Внешний периметр/i);
  chooseBy(story, /протокол катапульты/i);
  assert.equal(story.variablesState['ch07_hagen_blocked'], true);
  chooseBy(story, /цене этого шага/i);
  chooseBy(story, /стекло поста/i);
  chooseBy(story, /Ирины Коваль/i);
  chooseBy(story, /Вернуться к центральному/i);

  // Ветка 3: тёмный обход + Варгас + лекарства Лидии + зачистка Тимура
  chooseBy(story, /Тёмный обход/i);
  chooseBy(story, /датчиков Чена/i);
  chooseBy(story, /шейпер Тимура/i);
  assert.equal(story.variablesState['ch07_tunnel_clean'], true);
  chooseBy(story, /служебной лестнице/i);
  chooseBy(story, /тонометр и лекарства/i);
  chooseBy(story, /чёрного входа/i);
  chooseBy(story, /Тимуру стереть/i);
  chooseBy(story, /Вернуться к центральному/i);

  // Зал Хартии: делегаты земных дамб -> 19:57 -> Укус № 4 -> контрудар -> Елена -> Глава VIII
  chooseBy(story, /Залу Хартии/i);
  chooseBy(story, /делегатов земных дамб/i);
  chooseBy(story, /смотровое окно/i);
  chooseBy(story, /Распахнуть двери/i);
  chooseBy(story, /Укус Компромата № 4/i);
  assert.equal(story.variablesState['compromat'], 4);
  assert.equal(story.variablesState['debt_compromat'], 4);
  chooseBy(story, /семью аппаратными ключами/i);
  chooseBy(story, /дамп 2219 года/i);
  assert.equal(story.variablesState['ch07_impeachment_stand'], 'dump');
  chooseBy(story, /вердикт зала/i);
  chooseBy(story, /напутствие Елены/i);
  chooseBy(story, /последний вечер родителей/i);
  chooseBy(story, /Подвести итог/i);
  chooseBy(story, /Коммит в Прод/i);
  assert.equal(story.variablesState['level_num'], 8);
});

test('Право Подписи: полное прохождение Главы VIII (Фаза 1, сводка, тихая пауза -> финал 111 из 3 экранов)', () => {
  const story = loadStory();
  story.variablesState['bit_a'] = 1;
  story.variablesState['bit_b'] = 1;
  story.variablesState['bit_c'] = 1;
  story.ChoosePathString('rts_ch08_start');
  story.ContinueMaximally();
  chooseBy(story, /Запустить Фазу 1/i);
  chooseBy(story, /технической сводкой/i);
  chooseBy(story, /тихой стены памяти/i);
  chooseBy(story, /Зафиксировать коммит/i);
  assert.equal(story.variablesState['ending_id'], '111');
  assert.equal(story.variablesState['game_completed'], true);
  chooseBy(story, /Часть II/i);
  chooseBy(story, /личный эпилог/i);
  assert.equal(story.currentChoices.length, 0);
});
