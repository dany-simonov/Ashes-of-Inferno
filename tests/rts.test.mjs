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
  }
});

test('Право Подписи: сквозное прохождение и roundtrip сохранения', () => {
  const story = loadStory();
  story.ContinueMaximally();
  assert.ok(story.currentChoices.length >= 1);
  story.ChooseChoiceIndex(0);
  story.ContinueMaximally();
  assert.equal(story.variablesState['compromat'], 1);

  const saved = story.state.ToJson();
  const restored = loadStory();
  restored.state.LoadJson(saved);
  assert.equal(restored.variablesState['compromat'], 1);
  assert.equal(restored.variablesState['key_sig'], true);
  assert.equal(restored.variablesState['key_dump'], true);
});
