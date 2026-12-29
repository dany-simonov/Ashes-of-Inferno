import { Story } from 'inkjs';
import type {
  FactionDefinition,
  RuneDefinition,
  SceneFormat,
  StoryChoice,
  StorySceneState,
} from '../types/game';
import { FACTION_DEFINITIONS, RUNE_DEFINITIONS } from '../data/lore';

const VALID_FORMATS = new Set<SceneFormat>([
  'narrative',
  'spread',
  'choice',
  'dialogue',
  'camp',
]);

export interface BookEngineSchema {
  defaultBg: string;
  defaultMusic: string;
  defaultChapterTitle: string;
  bodyVar: string;
  bodyMin: number;
  bodyMax: number;
  bodyDefault: number;
  mindVar: string;
  mindMin: number;
  mindMax: number;
  mindDefault: number;
  runes: RuneDefinition[];
  factions: FactionDefinition[];
  extraIntVars?: { key: string; defaultVal: number; min?: number; max?: number }[];
}

export const DEFAULT_INFERNO_SCHEMA: BookEngineSchema = {
  defaultBg: 'menu_hero',
  defaultMusic: 'ash_theme',
  defaultChapterTitle: 'Пепел Инферно',
  bodyVar: 'body',
  bodyMin: 0,
  bodyMax: 4,
  bodyDefault: 4,
  mindVar: 'ash_mind',
  mindMin: 0,
  mindMax: 100,
  mindDefault: 75,
  runes: RUNE_DEFINITIONS,
  factions: FACTION_DEFINITIONS,
};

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
  private schema: BookEngineSchema;
  private lastBg: string;
  private lastMusic: string;

  constructor(
    compiledJson: Record<string, unknown>,
    schema: BookEngineSchema = DEFAULT_INFERNO_SCHEMA
  ) {
    this.schema = schema;
    this.story = new Story(compiledJson);
    this.lastBg = schema.defaultBg;
    this.lastMusic = schema.defaultMusic;
  }

  public getStateJson(): string {
    return this.story.state.ToJson();
  }

  public loadStateJson(
    json: string,
    restoreMeta?: { bgKey?: string; musicKey?: string }
  ): void {
    this.story.state.LoadJson(json);
    if (restoreMeta?.bgKey) this.lastBg = restoreMeta.bgKey;
    if (restoreMeta?.musicKey) this.lastMusic = restoreMeta.musicKey;
  }

  public syncMedia(bgKey?: string, musicKey?: string): void {
    if (bgKey) this.lastBg = bgKey;
    if (musicKey) this.lastMusic = musicKey;
  }

  public reset(
    compiledJson: Record<string, unknown>,
    schema?: BookEngineSchema
  ): void {
    if (schema) this.schema = schema;
    this.story = new Story(compiledJson);
    this.lastBg = this.schema.defaultBg;
    this.lastMusic = this.schema.defaultMusic;
  }

  public jumpToKnot(
    knotName: string,
    preset?: Record<string, string | number | boolean>
  ): StorySceneState {
    if (preset) {
      for (const [key, val] of Object.entries(preset)) {
        this.story.variablesState[key] = val;
      }
    }
    this.story.ChoosePathString(knotName);
    return this.advance();
  }

  public choose(choiceIndex: number): StorySceneState {
    const choice = this.story.currentChoices.find((c) => c.index === choiceIndex);
    if (!choice) {
      throw new Error(`Несуществующий индекс выбора: ${choiceIndex}`);
    }
    const cTags = parseTagPairs(choice.tags);
    if (cTags.locked || cTags.lock) {
      throw new Error(`Выбор заблокирован: ${cTags.locked || cTags.lock}`);
    }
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
      for (const id of tags.unlock_codex
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)) {
        set.add(id);
      }
      this.story.variablesState['codex_unlocked'] = Array.from(set).join(',');
    }

    const rawBody = Number(
      this.story.variablesState[this.schema.bodyVar] ?? this.schema.bodyDefault
    );
    const clampedBody = Math.max(
      this.schema.bodyMin,
      Math.min(
        this.schema.bodyMax,
        Number.isFinite(rawBody) ? Math.round(rawBody) : this.schema.bodyDefault
      )
    );

    const rawMind = Number(
      this.story.variablesState[this.schema.mindVar] ?? this.schema.mindDefault
    );
    const clampedMind = Math.max(
      this.schema.mindMin,
      Math.min(
        this.schema.mindMax,
        Number.isFinite(rawMind) ? Math.round(rawMind) : this.schema.mindDefault
      )
    );

    this.story.variablesState[this.schema.bodyVar] = clampedBody;
    this.story.variablesState[this.schema.mindVar] = clampedMind;

    const extraStats: Record<string, number> = {};
    if (this.schema.extraIntVars) {
      for (const spec of this.schema.extraIntVars) {
        const raw = Number(this.story.variablesState[spec.key] ?? spec.defaultVal);
        let val = Number.isFinite(raw) ? Math.round(raw) : spec.defaultVal;
        if (spec.min !== undefined) val = Math.max(spec.min, val);
        if (spec.max !== undefined) val = Math.min(spec.max, val);
        this.story.variablesState[spec.key] = val;
        extraStats[spec.key] = val;
      }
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

    const runes: Record<string, boolean> = {};
    for (const def of this.schema.runes) {
      runes[def.id] = Number(this.story.variablesState[def.varName] ?? 0) > 0;
    }

    const factions: Record<string, number> = {};
    for (const def of this.schema.factions) {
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
      body: clampedBody,
      ashMind: clampedMind,
      chapterTitle: String(
        this.story.variablesState['chapter_title'] ?? this.schema.defaultChapterTitle
      ),
      locationName: String(
        this.story.variablesState['location_name'] ?? 'Неизвестное место'
      ),
      levelNum: Number(this.story.variablesState['level_num'] ?? 1),
      runes,
      factions,
      codexUnlocked,
      extraStats,
    };
  }
}
