import { Story } from 'inkjs';
import type { SceneFormat, StoryChoice, StorySceneState } from '../types/game';
import { FACTION_DEFINITIONS, RUNE_DEFINITIONS } from '../data/lore';

const VALID_FORMATS = new Set<SceneFormat>([
  'narrative',
  'spread',
  'choice',
  'dialogue',
  'camp',
]);

function parseTagPairs(tags: string[] | null): Record<string, string> {
  const map: Record<string, string> = {};
  if (!tags) return map;
  for (const raw of tags) {
    const idx = raw.indexOf(':');
    if (idx === -1) {
      map[raw.trim().toLowerCase()] = 'true';
    } else {
      const key = raw.slice(0, idx).trim().toLowerCase();
      const val = raw.slice(idx + 1).trim();
      if (map[key]) {
        map[key] = `${map[key]},${val}`;
      } else {
        map[key] = val;
      }
    }
  }
  return map;
}

export class InkEngine {
  private story: Story;
  private lastBg = 'menu_hero';
  private lastMusic = 'ash_theme';

  constructor(compiledJson: Record<string, unknown>) {
    this.story = new Story(compiledJson);
  }

  public getStateJson(): string {
    return this.story.state.ToJson();
  }

  public loadStateJson(json: string): void {
    this.story.state.LoadJson(json);
  }

  public reset(compiledJson: Record<string, unknown>): void {
    this.story = new Story(compiledJson);
    this.lastBg = 'menu_hero';
    this.lastMusic = 'ash_theme';
  }

  public choose(choiceIndex: number): StorySceneState {
    this.story.ChooseChoiceIndex(choiceIndex);
    return this.advance();
  }

  public advance(): StorySceneState {
    const paragraphs: string[] = [];
    const collectedTags: string[] = [];

    while (this.story.canContinue) {
      const line = this.story.Continue();
      const trimmed = (line ?? '').trim();
      if (trimmed.length > 0) {
        paragraphs.push(trimmed);
      }
      if (this.story.currentTags && this.story.currentTags.length > 0) {
        collectedTags.push(...this.story.currentTags);
      }
    }

    const tags = parseTagPairs(collectedTags);
    if (tags.bg) this.lastBg = tags.bg;
    if (tags.music) this.lastMusic = tags.music;

    // Если в теге есть unlock_codex — добавляем в переменную Ink, чтобы сохранилось в сейве
    if (tags.unlock_codex) {
      const currentRaw = String(this.story.variablesState['codex_unlocked'] ?? '');
      const set = new Set(
        currentRaw
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      );
      for (const id of tags.unlock_codex.split(',').map((s) => s.trim()).filter(Boolean)) {
        set.add(id);
      }
      this.story.variablesState['codex_unlocked'] = Array.from(set).join(',');
    }

    const choices: StoryChoice[] = this.story.currentChoices.map((choice) => {
      const cTags = parseTagPairs(choice.tags);
      const lockedReason = cTags.locked || cTags.lock || undefined;
      const cleanText = choice.text.trim();
      const isContinue =
        this.story.currentChoices.length === 1 &&
        !lockedReason &&
        ['дальше', 'продолжить', 'далее'].includes(cleanText.toLowerCase());
      return {
        index: choice.index,
        text: cleanText,
        lockedReason,
        isContinue,
      };
    });

    const rawFormat = (tags.format ?? '').toLowerCase() as SceneFormat;
    let format: SceneFormat = VALID_FORMATS.has(rawFormat) ? rawFormat : 'narrative';
    if (!VALID_FORMATS.has(rawFormat) && choices.length > 1) {
      format = 'choice';
    }

    const bodyRaw = Number(this.story.variablesState['body'] ?? 4);
    const body = Math.max(0, Math.min(4, Number.isFinite(bodyRaw) ? bodyRaw : 4));
    const mindRaw = Number(this.story.variablesState['ash_mind'] ?? 75);
    const ashMind = Math.max(0, Math.min(100, Number.isFinite(mindRaw) ? mindRaw : 75));

    const runes: Record<string, boolean> = {};
    for (const def of RUNE_DEFINITIONS) {
      runes[def.id] = Number(this.story.variablesState[def.varName] ?? 0) > 0;
    }

    const factions: Record<string, number> = {};
    for (const def of FACTION_DEFINITIONS) {
      factions[def.id] = Number(this.story.variablesState[def.varName] ?? 0);
    }

    const codexUnlocked = String(this.story.variablesState['codex_unlocked'] ?? '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    return {
      format,
      paragraphs,
      choices,
      bgKey: this.lastBg,
      musicKey: this.lastMusic,
      portraitKey: tags.portrait,
      speaker: tags.speaker,
      speakerRole: tags.speaker_role,
      spreadTitle: tags.chapter,
      spreadSubtitle: tags.subtitle,
      toast: tags.toast,
      canEnd: choices.length === 0 && !this.story.canContinue,
      body,
      ashMind,
      chapterTitle: String(this.story.variablesState['chapter_title'] ?? 'Пепел Инферно'),
      locationName: String(this.story.variablesState['location_name'] ?? 'Неизвестное место'),
      levelNum: Number(this.story.variablesState['level_num'] ?? 1),
      runes,
      factions,
      codexUnlocked,
    };
  }
}
