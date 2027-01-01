import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { Story } from 'inkjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const compiledPath = path.join(rootDir, 'src/story/books/mezh_navi/compiled.json');

function loadStory() {
  return new Story(fs.readFileSync(compiledPath, 'utf8'));
}

function drain(story) {
  const lines = [];
  const tags = [];
  while (story.canContinue) {
    lines.push(story.Continue());
    tags.push(...(story.currentTags || []));
  }
  return { text: lines.join('\n'), tags };
}

test('mezh-navi: starts cleanly in Chapter I with Slavic vars and codex_unlocked', () => {
  const story = loadStory();
  assert.equal(story.variablesState.dola, 3);
  assert.equal(story.variablesState.prav, 52);
  assert.equal(story.variablesState.treba, 0);
  assert.equal(story.variablesState.codex_unlocked, '');
  const { text, tags } = drain(story);
  assert.ok(text.includes('Берёзовым Бором'));
  assert.ok(tags.some((t) => t.startsWith('unlock_codex:')));
  assert.equal(story.currentChoices.length, 1);
});

test('mezh-navi: ChoosePathString opens all 7 chapters cleanly', () => {
  const openings = [
    'nav_ch01_opening',
    'nav_ch02_opening',
    'nav_ch03_opening',
    'nav_ch04_opening',
    'nav_ch05_opening',
    'nav_ch06_opening',
    'nav_ch07_opening',
  ];
  for (const knot of openings) {
    const story = loadStory();
    story.ChoosePathString(knot);
    const { text } = drain(story);
    assert.ok(text.length > 80, `Chapter knot ${knot} produced too little text`);
    assert.ok(story.currentChoices.length >= 1, `Chapter knot ${knot} has no choices`);
  }
});

test('mezh-navi: full playthrough Ch I -> Ch II -> Ch III -> Ch IV -> Ch V -> Ch VI -> Ch VII -> Ending', () => {
  const story = loadStory();
  drain(story);
  // Ch I opening -> izba -> read bark -> Dobrynya -> open stance -> hub (via automatic divert)
  for (let i = 0; i < 5; i++) {
    story.ChooseChoiceIndex(0);
    drain(story);
  }
  // Ch I hub: hearth (0), smith (2), milada (2), then exit stone
  story.ChooseChoiceIndex(0); drain(story); // hearth
  story.ChooseChoiceIndex(0); drain(story); // light & mark_domovoy
  story.ChooseChoiceIndex(0); drain(story); // back to hub
  story.ChooseChoiceIndex(2); drain(story); // smith
  story.ChooseChoiceIndex(0); drain(story); // nail
  story.ChooseChoiceIndex(0); drain(story); // back to hub
  story.ChooseChoiceIndex(2); drain(story); // milada
  story.ChooseChoiceIndex(0); drain(story); // Bryachislav name
  story.ChooseChoiceIndex(0); drain(story); // back to hub
  let idx = story.currentChoices.findIndex((c) => c.text.includes('межевому камню'));
  story.ChooseChoiceIndex(idx); drain(story);
  story.ChooseChoiceIndex(1); drain(story); // ember krada
  story.ChooseChoiceIndex(0); drain(story); // zalozhny
  idx = story.currentChoices.findIndex((c) => c.text.includes('Брячислав'));
  story.ChooseChoiceIndex(idx); drain(story);
  story.ChooseChoiceIndex(0); drain(story); // bite 1
  story.ChooseChoiceIndex(0); drain(story); // pay blood
  story.ChooseChoiceIndex(0); drain(story); // summary
  story.ChooseChoiceIndex(0); drain(story); // forest trail -> Ch II!
  assert.equal(story.variablesState.level_num, 2);

  // Ch II: reverse coat -> hub entry -> hub -> visit 3 -> Leshy -> summary -> Ch III
  story.ChooseChoiceIndex(0); drain(story);
  story.ChooseChoiceIndex(0); drain(story);
  for (let i = 0; i < 3; i++) {
    story.ChooseChoiceIndex(0); drain(story);
    story.ChooseChoiceIndex(0); drain(story);
    story.ChooseChoiceIndex(0); drain(story);
  }
  idx = story.currentChoices.findIndex((c) => c.text.includes('Лешему'));
  story.ChooseChoiceIndex(idx); drain(story); // camp
  story.ChooseChoiceIndex(0); drain(story); // leshy
  story.ChooseChoiceIndex(0); drain(story); // salt bread -> mark_leshy
  assert.equal(story.variablesState.mark_leshy, true);
  story.ChooseChoiceIndex(0); drain(story); // summary
  story.ChooseChoiceIndex(0); drain(story); // open gate -> Ch III!
  assert.equal(story.variablesState.level_num, 3);

  // Ch III: visit court, shrine, cell -> bite 2 -> summary -> Ch IV
  for (let i = 0; i < 3; i++) {
    story.ChooseChoiceIndex(0); drain(story);
    story.ChooseChoiceIndex(0); drain(story);
    story.ChooseChoiceIndex(0); drain(story);
  }
  assert.equal(story.variablesState.mark_veles, true);
  idx = story.currentChoices.findIndex((c) => c.text.includes('вечевое било'));
  story.ChooseChoiceIndex(idx); drain(story);
  story.ChooseChoiceIndex(0); drain(story); // confess
  story.ChooseChoiceIndex(0); drain(story); // summary
  story.ChooseChoiceIndex(0); drain(story); // Ch IV!
  assert.equal(story.variablesState.level_num, 4);

  // Ch IV: mill (3 steps), reeds (3 steps, Mlada -> mark_nav), dam (2 steps) -> Vodyanoy -> summary -> Ch V
  story.ChooseChoiceIndex(0); drain(story); // mill
  story.ChooseChoiceIndex(0); drain(story); // restart
  story.ChooseChoiceIndex(0); drain(story); // back to hub
  story.ChooseChoiceIndex(0); drain(story); // reeds
  story.ChooseChoiceIndex(0); drain(story); // free Mlada -> mark_nav
  story.ChooseChoiceIndex(0); drain(story); // back to hub
  story.ChooseChoiceIndex(0); drain(story); // dam
  story.ChooseChoiceIndex(0); drain(story); // back to hub
  assert.equal(story.variablesState.mark_nav, true);
  idx = story.currentChoices.findIndex((c) => c.text.includes('Водяного'));
  story.ChooseChoiceIndex(idx); drain(story);
  story.ChooseChoiceIndex(0); drain(story); // bread ring
  story.ChooseChoiceIndex(0); drain(story); // summary
  story.ChooseChoiceIndex(0); drain(story); // Ch V!
  assert.equal(story.variablesState.level_num, 5);

  // Ch V: Yaga -> hub -> likho + bones (mark_khor) -> flashback -> bite 3 -> summary -> Ch VI
  story.ChooseChoiceIndex(0); drain(story);
  story.ChooseChoiceIndex(0); drain(story);
  story.ChooseChoiceIndex(0); drain(story); // likho
  story.ChooseChoiceIndex(0); drain(story); // outwit
  story.ChooseChoiceIndex(0); drain(story); // hub
  idx = story.currentChoices.findIndex((c) => c.text.includes('костяной ларец'));
  story.ChooseChoiceIndex(idx); drain(story);
  story.ChooseChoiceIndex(0); drain(story); // mark_khor
  assert.equal(story.variablesState.mark_khor, true);
  story.ChooseChoiceIndex(0); drain(story); // hub
  idx = story.currentChoices.findIndex((c) => c.text.includes('веретено Мокоши'));
  story.ChooseChoiceIndex(idx); drain(story);
  story.ChooseChoiceIndex(0); drain(story); // bite 3
  story.ChooseChoiceIndex(0); drain(story); // memory
  story.ChooseChoiceIndex(0); drain(story); // summary
  story.ChooseChoiceIndex(0); drain(story); // Ch VI!
  assert.equal(story.variablesState.level_num, 6);

  // Ch VI: council -> camp -> oak + bite 4 (mark_perun) -> bridge -> summary -> Ch VII
  story.ChooseChoiceIndex(0); drain(story); // council ally
  story.ChooseChoiceIndex(0); drain(story); // camp
  story.ChooseChoiceIndex(0); drain(story); // oak
  story.ChooseChoiceIndex(0); drain(story); // bite 4 blood -> mark_perun
  assert.equal(story.variablesState.mark_perun, true);
  story.ChooseChoiceIndex(0); drain(story); // bridge
  story.ChooseChoiceIndex(0); drain(story); // thunder
  story.ChooseChoiceIndex(0); drain(story); // summary
  story.ChooseChoiceIndex(0); drain(story); // Ch VII!
  assert.equal(story.variablesState.level_num, 7);

  // Ch VII: reconcile -> Yaromir last talk -> choice hub -> verify majority of endings unlocked!
  story.ChooseChoiceIndex(0); drain(story); // reconcile
  story.ChooseChoiceIndex(0); drain(story); // last talk
  assert.ok(story.currentChoices.length >= 6, `Expected at least 6 endings unlocked, got ${story.currentChoices.length}`);
  story.ChooseChoiceIndex(0); drain(story); // border 1
  story.ChooseChoiceIndex(0); drain(story); // border 2
  story.ChooseChoiceIndex(0); drain(story); // border 3
  assert.equal(story.variablesState.game_completed, true);
  story.ChooseChoiceIndex(1); // close book -> nav_book_done
  const { text: endText } = drain(story);
  assert.ok(endText.includes('Книга IV «Межа Нави» завершена'));
  assert.equal(story.canContinue, false);
  assert.equal(story.currentChoices.length, 0);
});

test('mezh-navi: ALL 7 endings reachable via finale replay', () => {
  const expected = ['border', 'forest', 'cross', 'oak', 'veles', 'bridge', 'root'];
  const story = loadStory();
  story.ChoosePathString('nav_ch07_choice_hub');
  story.variablesState.prav = 50;
  story.variablesState.treba = 1;
  story.variablesState.rep_les = 4;
  story.variablesState.rep_knyaz = 4;
  story.variablesState.rep_predki = 5;
  story.variablesState.mark_leshy = true;
  story.variablesState.mark_perun = true;
  story.variablesState.mark_veles = true;
  story.variablesState.mark_khor = true;
  drain(story);
  assert.equal(story.currentChoices.length, 7);

  for (let i = 0; i < 7; i++) {
    story.ChooseChoiceIndex(i); drain(story);
    story.ChooseChoiceIndex(0); drain(story);
    story.ChooseChoiceIndex(0); drain(story);
    assert.equal(story.variablesState.ending_id, expected[i]);
    assert.equal(story.variablesState.game_completed, true);
    story.ChooseChoiceIndex(0); // replay hub
    drain(story);
  }
});

test('mezh-navi: save/load state roundtrip mid-Chapter I', () => {
  const story = loadStory();
  drain(story);
  story.ChooseChoiceIndex(0); drain(story);
  story.ChooseChoiceIndex(0); drain(story);
  const saved = story.state.toJson();

  const restored = loadStory();
  restored.state.LoadJson(saved);
  assert.equal(restored.variablesState.ch1_yaromir_note_read, true);
  assert.equal(restored.currentChoices.length, 1);
  restored.ChooseChoiceIndex(0);
  const { text } = drain(restored);
  assert.ok(text.includes('Добрыня'));
});
