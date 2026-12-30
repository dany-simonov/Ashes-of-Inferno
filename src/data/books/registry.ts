import type { BookTheme, CodexEntry, FactionDefinition, RuneDefinition } from '../../types/game';
import type { BookEngineSchema } from '../../engine/inkEngine';
import type { ChapterDefinition } from '../chapters';
import { CHAPTER_DEFINITIONS } from '../chapters';
import {
  BODY_STAGES,
  CODEX_ENTRIES,
  FACTION_DEFINITIONS,
  RUNE_DEFINITIONS,
  getMindStage,
} from '../lore';
import {
  OCTAVE_CHAPTERS,
  OCTAVE_CODEX_ENTRIES,
  OCTAVE_FACTION_DEFINITIONS,
  OCTAVE_RANK_STAGES,
  OCTAVE_SEAL_DEFINITIONS,
  getOctaveHarmonyStage,
} from './seventhOctave';

export interface BookUiLabels {
  tagline: string;
  menuEyebrow: string;
  menuSubtitle: string;
  menuTitleLines: string[];
  newGameHint: string;
  chaptersHint: string;
  codexHint: string;
  codexSubtitle: string;
  codexLockedText: string;
  levelPrefix: string;
  statPrimaryLabel: string;
  statSecondaryLabel: string;
  marksShortLabel: string;
  marksTitle: string;
  marksEmptyText: string;
  marksSectionLabel: string;
  factionsSectionLabel: string;
  factionsEmptyText: string;
  settingsSampleText: string;
  particlesLabel: string;
  particlesDesc: string;
  spreadRune: string;
  crestGlyphs: string;
  railGlyphsLeft: string[];
  railGlyphsRight: string[];
  choiceGlyphs: string[];
  menuRunes: string[];
  portraitFallbackLabel: string;
  dividerRunes: {
    narrative: string;
    dialogue: string;
    choice: string;
    camp: string;
    state: string;
    codex: string;
  };
  categoryLabels: Record<'all' | 'world' | 'faction' | 'place' | 'rune', string>;
  clearSavesDesc: string;
}

export interface BookConfig {
  id: string;
  title: string;
  theme: BookTheme;
  themeClass: string;
  particleVariant: 'ash' | 'incense';
  saveNamespace: string;
  menuHeroKey: string;
  menuMusicKey: string;
  fallbackBgKey: string;
  engineSchema: BookEngineSchema;
  loadCompiledStory: () => Promise<Record<string, unknown>>;
  chapters: ChapterDefinition[];
  lore: {
    bodyStages: Record<number, { label: string; hint: string; color: string }>;
    getMindStage: (value: number) => { label: string; hint: string };
    runes: RuneDefinition[];
    factions: FactionDefinition[];
    codex: CodexEntry[];
  };
  labels: BookUiLabels;
}

export const ASHES_BOOK: BookConfig = {
  id: 'ashes-of-inferno',
  title: 'Пепел Инферно',
  theme: 'inferno',
  themeClass: 'inferno-theme',
  particleVariant: 'ash',
  saveNamespace: 'ashes_of_inferno_saves_v04',
  menuHeroKey: 'menu_hero',
  menuMusicKey: 'ash_theme',
  fallbackBgKey: 'ruins_mist',
  engineSchema: {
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
  },
  loadCompiledStory: async () => {
    const mod = await import('../../story/compiled.json');
    return mod.default as Record<string, unknown>;
  },
  chapters: CHAPTER_DEFINITIONS,
  lore: {
    bodyStages: BODY_STAGES,
    getMindStage,
    runes: RUNE_DEFINITIONS,
    factions: FACTION_DEFINITIONS,
    codex: CODEX_ENTRIES,
  },
  labels: {
    tagline: 'Пепел Инферно',
    menuEyebrow: 'Интерактивная книга',
    menuSubtitle:
      'Здесь сначала теряют имя, долги и привычку жалеть себя. Всё остальное остаётся внутри тумана.',
    menuTitleLines: ['Пепел', 'Инферно'],
    newGameHint: 'Глава I · Пробуждение в пепле',
    chaptersHint: 'Главы I–VI · Переход к любому акту',
    codexHint: 'Устройство мира, руны и силы',
    codexSubtitle: 'Откроется в пути',
    codexLockedText:
      'Страница стёрта пеплом. Эта заметка проявится после встречи или выбора в глубине уровней.',
    levelPrefix: 'Ур.',
    statPrimaryLabel: 'Плоть',
    statSecondaryLabel: 'Пепел (стойкость)',
    marksShortLabel: 'рун',
    marksTitle: 'Клейма на коже',
    marksEmptyText: 'Ещё не выжжена на теле.',
    marksSectionLabel: 'Кодекс и руны',
    factionsSectionLabel: 'Нити сил',
    factionsEmptyText:
      'Нити ещё не сплетены. Пока за тобой никто не назвался — встречи и решения проявят чужие интересы.',
    settingsSampleText:
      'Ногами вперёд сюда не приходят, путник. Здесь сначала теряют всё, что тяжело тащить: имя, долги и привычку жалеть себя.',
    particlesLabel: 'Частицы пепла',
    particlesDesc: 'Медленно поднимающиеся искры и серая зола над иллюстрацией.',
    spreadRune: 'ᛟ',
    crestGlyphs: 'ᛟ ᛉ ᚲ',
    railGlyphsLeft: ['ᛉ', 'ᛟ', 'ᚲ', 'ᛃ', 'ᛞ', 'ᚦ', 'ᛇ'],
    railGlyphsRight: ['ᛇ', 'ᚦ', 'ᛞ', 'ᛃ', 'ᚲ', 'ᛟ', 'ᛉ'],
    choiceGlyphs: ['ᛉ', 'ᚲ', 'ᛃ', 'ᛞ'],
    menuRunes: ['ᛉ', 'ᚲ', 'ᛇ', 'ᛃ', 'ᛞ', 'ᚦ'],
    portraitFallbackLabel: 'Тень',
    dividerRunes: {
      narrative: 'ᛟ',
      dialogue: 'ᛞ',
      choice: 'ᛃ',
      camp: 'ᚲ',
      state: 'ᛉ',
      codex: 'ᛞ',
    },
    categoryLabels: {
      all: 'Всё',
      world: 'Мир',
      faction: 'Силы',
      place: 'Места',
      rune: 'Руны',
    },
    clearSavesDesc: 'Удалит автосохранение и все три ручных слота этой книги из браузера.',
  },
};

export const OCTAVE_BOOK: BookConfig = {
  id: 'seventh-octave',
  title: 'Седьмая Октава',
  theme: 'octave',
  themeClass: 'octave-theme',
  particleVariant: 'incense',
  saveNamespace: 'seventh_octave_saves_v01',
  menuHeroKey: 'octave_hero',
  menuMusicKey: 'octave_organ',
  fallbackBgKey: 'octave_hero',
  engineSchema: {
    defaultBg: 'octave_hero',
    defaultMusic: 'octave_organ',
    defaultChapterTitle: 'Седьмая Октава',
    bodyVar: 'rank',
    bodyMin: 1,
    bodyMax: 4,
    bodyDefault: 1,
    mindVar: 'harmony',
    mindMin: 0,
    mindMax: 100,
    mindDefault: 54,
    runes: OCTAVE_SEAL_DEFINITIONS,
    factions: OCTAVE_FACTION_DEFINITIONS,
    extraIntVars: [{ key: 'taint', defaultVal: 0, min: 0, max: 10 }],
  },
  loadCompiledStory: async () => {
    const mod = await import('../../story/books/seventh_octave/compiled.json');
    return mod.default as Record<string, unknown>;
  },
  chapters: OCTAVE_CHAPTERS,
  lore: {
    bodyStages: OCTAVE_RANK_STAGES,
    getMindStage: getOctaveHarmonyStage,
    runes: OCTAVE_SEAL_DEFINITIONS,
    factions: OCTAVE_FACTION_DEFINITIONS,
    codex: OCTAVE_CODEX_ENTRIES,
  },
  labels: {
    tagline: 'Седьмая Октава',
    menuEyebrow: 'Интерактивная книга',
    menuSubtitle:
      'Здесь свет взвешивают на свинцовых гирьках, утешают до тишины и наказывают за лишнюю паузу в голосе.',
    menuTitleLines: ['Седьмая', 'Октава'],
    newGameHint: 'Глава I · Первая Поправка',
    chaptersHint: 'Главы I–VII · Все 7 звонов и 7 финалов',
    codexHint: 'Чины, уставы, силы и апокрифы',
    codexSubtitle: 'Сокрыто в архиве',
    codexLockedText:
      'Строка выскоблена и залита белилами. Запись откроется после разговора, проверки или работы с запретными чернилами.',
    levelPrefix: 'Уст.',
    statPrimaryLabel: 'Чин',
    statSecondaryLabel: 'Согласие / Трещина',
    marksShortLabel: 'печ.',
    marksTitle: 'Печати и допуски',
    marksEmptyText: 'Ещё не проставлена в реестре.',
    marksSectionLabel: 'Архив и печати',
    factionsSectionLabel: 'Обеты и силы Свода',
    factionsEmptyText:
      'Книга Обетов пока чиста. Первая подпись, услуга или встреча с Осквернёнными внесут сюда настоящую цену.',
    settingsSampleText:
      'Не во гнев сказано, сверщик: лишняя тень на известняке хуже прямой ошибки. Всякий голос обязан знать свой чин и свою меру.',
    particlesLabel: 'Пыль и ладан',
    particlesDesc: 'Медленная меловая взвесь и светлые частицы над каменными сводами.',
    spreadRune: '✠',
    crestGlyphs: '✠ ◇ †',
    railGlyphsLeft: ['✠', '◇', '†', '◈', '∴', '⊹', '§'],
    railGlyphsRight: ['§', '⊹', '∴', '◈', '†', '◇', '✠'],
    choiceGlyphs: ['✠', '◇', '†', '◈'],
    menuRunes: ['✠', '◇', '†', '◈', '∴', '§'],
    portraitFallbackLabel: 'Лик',
    dividerRunes: {
      narrative: '✠',
      dialogue: '◇',
      choice: '†',
      camp: '∴',
      state: '§',
      codex: '◈',
    },
    categoryLabels: {
      all: 'Всё',
      world: 'Уставы',
      faction: 'Силы',
      place: 'Места',
      rune: 'Печати',
    },
    clearSavesDesc: 'Удалит автосохранение и все три ручных слота «Седьмой Октавы» из браузера.',
  },
};

export const PLAYABLE_BOOKS: Record<string, BookConfig> = {
  [ASHES_BOOK.id]: ASHES_BOOK,
  [OCTAVE_BOOK.id]: OCTAVE_BOOK,
};
