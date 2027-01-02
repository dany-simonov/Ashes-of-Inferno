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
  DESCENT_CHAPTERS,
  DESCENT_CODEX_ENTRIES,
  DESCENT_FACTION_DEFINITIONS,
  DESCENT_LANTERN_STAGES,
  DESCENT_RELIC_DEFINITIONS,
  getDescentOilStage,
} from './firstDescent';
import {
  NAV_CHAPTERS,
  NAV_CODEX_ENTRIES,
  NAV_DOLA_STAGES,
  NAV_FACTION_DEFINITIONS,
  NAV_MARK_DEFINITIONS,
  getNavPravStage,
} from './mezhNavi';
import {
  RTS_CHAPTERS,
  RTS_CODEX_ENTRIES,
  RTS_FACTION_DEFINITIONS,
  RTS_KEY_DEFINITIONS,
  RTS_STABILITY_STAGES,
  getRtsStackStage,
} from './rightToSign';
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
  particleVariant: 'ash' | 'incense' | 'lantern' | 'forest' | 'grid';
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
    chaptersHint: 'Главы I–VII · Все 7 звонов',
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

export const DESCENT_BOOK: BookConfig = {
  id: 'first-descent',
  title: 'Первый спуск',
  theme: 'descent',
  themeClass: 'descent-theme',
  particleVariant: 'lantern',
  saveNamespace: 'first_descent_saves_v01',
  menuHeroKey: 'cover_first_descent',
  menuMusicKey: 'ash_theme',
  fallbackBgKey: 'descent_gate_surface',
  engineSchema: {
    defaultBg: 'descent_gate_surface',
    defaultMusic: 'ash_theme',
    defaultChapterTitle: 'Первый спуск',
    bodyVar: 'lanterns',
    bodyMin: 0,
    bodyMax: 3,
    bodyDefault: 3,
    mindVar: 'oil',
    mindMin: 0,
    mindMax: 100,
    mindDefault: 78,
    runes: DESCENT_RELIC_DEFINITIONS,
    factions: DESCENT_FACTION_DEFINITIONS,
    extraIntVars: [{ key: 'guilt', defaultVal: 0, min: 0, max: 10 }],
  },
  loadCompiledStory: async () => {
    const mod = await import('../../story/books/first_descent/compiled.json');
    return mod.default as Record<string, unknown>;
  },
  chapters: DESCENT_CHAPTERS,
  lore: {
    bodyStages: DESCENT_LANTERN_STAGES,
    getMindStage: getDescentOilStage,
    runes: DESCENT_RELIC_DEFINITIONS,
    factions: DESCENT_FACTION_DEFINITIONS,
    codex: DESCENT_CODEX_ENTRIES,
  },
  labels: {
    tagline: 'Первый спуск',
    menuEyebrow: 'Интерактивная книга · Приквел',
    menuSubtitle:
      'Три живых фонаря, ещё чистая осень наверху и одна трещина, которую честный человек не смог запереть вовремя.',
    menuTitleLines: ['Первый', 'спуск'],
    newGameHint: 'Глава I · Первый фонарь: Устье',
    chaptersHint: 'Главы I–III · Три фонаря',
    codexHint: 'Экспедиция, люди до пепла и ключи',
    codexSubtitle: 'Откроется в спуске',
    codexLockedText:
      'Страница залита маслом и сажей. Запись проявится после встречи, находки или выбора внутри колодца.',
    levelPrefix: 'Фон.',
    statPrimaryLabel: 'Фонари',
    statSecondaryLabel: 'Масло и жар',
    marksShortLabel: 'ключ.',
    marksTitle: 'Ключи и улики',
    marksEmptyText: 'Ещё не найдено в экспедиции.',
    marksSectionLabel: 'Ключи и находки',
    factionsSectionLabel: 'Нити экспедиции',
    factionsEmptyText:
      'Нити ещё не натянуты. Первые разговоры и жертвы на Устье свяжут тебя с людьми города.',
    settingsSampleText:
      'Не жалей масла у арки, Корвус. Погасишь первый фонарь слишком рано — потеряешь не дорогу, а того, кого обещал вынести наверх.',
    particlesLabel: 'Искры фонаря',
    particlesDesc: 'Редкие тёплые янтарные искры, поднимающиеся от масла над камнем.',
    spreadRune: '△',
    crestGlyphs: '△ ⟡ ⊕',
    railGlyphsLeft: ['△', '⟡', '⊕', '◬', '⧖', '◈', '△'],
    railGlyphsRight: ['△', '◈', '⧖', '◬', '⊕', '⟡', '△'],
    choiceGlyphs: ['△', '⟡', '⊕', '◈'],
    menuRunes: ['△', '⟡', '⊕', '◬', '⧖', '◈'],
    portraitFallbackLabel: 'Тень',
    dividerRunes: {
      narrative: '△',
      dialogue: '⟡',
      choice: '⊕',
      camp: '◬',
      state: '⧖',
      codex: '◈',
    },
    categoryLabels: {
      all: 'Всё',
      world: 'Мир',
      faction: 'Люди',
      place: 'Места',
      rune: 'Ключи',
    },
    clearSavesDesc: 'Удалит автосохранение и все три ручных слота «Первого спуска» из браузера.',
  },
};

export const NAV_BOOK: BookConfig = {
  id: 'mezh-navi',
  title: 'Межа Нави',
  theme: 'nav',
  themeClass: 'nav-theme',
  particleVariant: 'forest',
  saveNamespace: 'mezh_navi_saves_v01',
  menuHeroKey: 'cover_mezh_navi',
  menuMusicKey: 'nav_gusli',
  fallbackBgKey: 'nav_village',
  engineSchema: {
    defaultBg: 'nav_village',
    defaultMusic: 'nav_gusli',
    defaultChapterTitle: 'Межа Нави',
    bodyVar: 'dola',
    bodyMin: 1,
    bodyMax: 4,
    bodyDefault: 3,
    mindVar: 'prav',
    mindMin: 0,
    mindMax: 100,
    mindDefault: 52,
    runes: NAV_MARK_DEFINITIONS,
    factions: NAV_FACTION_DEFINITIONS,
    extraIntVars: [{ key: 'treba', defaultVal: 0, min: 0, max: 10 }],
  },
  loadCompiledStory: async () => {
    const mod = await import('../../story/books/mezh_navi/compiled.json');
    return mod.default as Record<string, unknown>;
  },
  chapters: NAV_CHAPTERS,
  lore: {
    bodyStages: NAV_DOLA_STAGES,
    getMindStage: getNavPravStage,
    runes: NAV_MARK_DEFINITIONS,
    factions: NAV_FACTION_DEFINITIONS,
    codex: NAV_CODEX_ENTRIES,
  },
  labels: {
    tagline: 'Межа Нави',
    menuEyebrow: 'Интерактивная книга · Славянский фольклор',
    menuSubtitle:
      'Поздняя осень X века. На межевом камне сорвана треба, старый волхв исчез, и лес впервые не отвечает на человеческий зов.',
    menuTitleLines: ['Межа', 'Нави'],
    newGameHint: 'Глава I · Осенние Деды',
    chaptersHint: 'Главы I–VII · Погост, пуща и Навь',
    codexHint: 'Духи дома и леса, обряды, резы и боги',
    codexSubtitle: 'Сокрыто в бересте',
    codexLockedText:
      'Рез залит мокрой смолой. Запись откроется после встречи у печи, на перекрёстке или в глубине пущи.',
    levelPrefix: 'Бер.',
    statPrimaryLabel: 'Доля',
    statSecondaryLabel: 'Явь ↔ Навь',
    marksShortLabel: 'знак.',
    marksTitle: 'Знаки Межи',
    marksEmptyText: 'Ещё не обретено на пути.',
    marksSectionLabel: 'Береста и знаки',
    factionsSectionLabel: 'Силы и требы',
    factionsEmptyText:
      'Требы ещё не начаты. Первая миска у порога, разговор со старостой или шаг за межевой камень свяжут твою долю.',
    settingsSampleText:
      'Не туши краду, Олесь. Уйдёшь слишком глубоко в Навь — собаки завоют на твой след. Захлопнешь уши в Яви — лес сам постучится в волоковое окно.',
    particlesLabel: 'Хвоя и искры',
    particlesDesc: 'Медленная северная взвесь, берестяная пыль и редкие алые искры крады.',
    spreadRune: '☼',
    crestGlyphs: '⌂ ⋔ ❀',
    railGlyphsLeft: ['⌂', '⋔', '❀', '☽', '↯', '☤', '☼'],
    railGlyphsRight: ['☼', '☤', '↯', '☽', '❀', '⋔', '⌂'],
    choiceGlyphs: ['⌂', '⋔', '❀', '☽'],
    menuRunes: ['⌂', '⋔', '❀', '☽', '↯', '☤'],
    portraitFallbackLabel: 'Лик',
    dividerRunes: {
      narrative: '⌂',
      dialogue: '❀',
      choice: '⋔',
      camp: '☼',
      state: '☤',
      codex: '☽',
    },
    categoryLabels: {
      all: 'Всё',
      world: 'Обряды',
      faction: 'Лица и духи',
      place: 'Места',
      rune: 'Знаки',
    },
    clearSavesDesc: 'Удалит автосохранение и все три ручных слота «Межи Нави» из браузера.',
  },
};

export const RTS_BOOK: BookConfig = {
  id: 'right-to-sign',
  title: 'Право Подписи',
  theme: 'cobalt',
  themeClass: 'cobalt-theme',
  particleVariant: 'grid',
  saveNamespace: 'right_to_sign_saves_v01',
  menuHeroKey: 'cover_right_to_sign',
  menuMusicKey: 'rts_menu',
  fallbackBgKey: 'rts_ring_a_atrium',
  engineSchema: {
    defaultBg: 'library_hero',
    defaultMusic: 'rts_menu',
    defaultChapterTitle: 'Право Подписи',
    bodyVar: 'stability',
    bodyMin: 1,
    bodyMax: 4,
    bodyDefault: 3,
    mindVar: 'stack',
    mindMin: 0,
    mindMax: 100,
    mindDefault: 68,
    runes: RTS_KEY_DEFINITIONS,
    factions: RTS_FACTION_DEFINITIONS,
    extraIntVars: [
      { key: 'compromat', defaultVal: 0, min: 0, max: 10 },
      { key: 'bit_a', defaultVal: 0, min: 0, max: 1 },
      { key: 'bit_b', defaultVal: 0, min: 0, max: 1 },
      { key: 'bit_c', defaultVal: 0, min: 0, max: 1 },
    ],
  },
  loadCompiledStory: async () => {
    const mod = await import('../../story/books/right_to_sign/compiled.json');
    return mod.default as Record<string, unknown>;
  },
  chapters: RTS_CHAPTERS,
  lore: {
    bodyStages: RTS_STABILITY_STAGES,
    getMindStage: getRtsStackStage,
    runes: RTS_KEY_DEFINITIONS,
    factions: RTS_FACTION_DEFINITIONS,
    codex: RTS_CODEX_ENTRIES,
  },
  labels: {
    tagline: 'Право Подписи',
    menuEyebrow: 'Интерактивная книга · Hard Sci-Fi 2222',
    menuSubtitle:
      'Орбитальная столица «Зенит-0», 2222 год. После внезапного инцидента временное правление переходит к вам — вместе с закрытыми архивами и тишиной зала совета.',
    menuTitleLines: ['Право', 'Подписи'],
    newGameHint: 'Глава I · Исполняющий обязанности',
    chaptersHint: 'Главы I–VIII · Переход к любому акту',
    codexHint: 'Хартия, физика орбиты, станции и корпорации',
    codexSubtitle: 'Закрытый сектор реестра',
    codexLockedText:
      'Сектор зашифрован по протоколу SLA. Запись раскроется в ходе расследования или после доступа к холодному архиву.',
    levelPrefix: 'Бит',
    statPrimaryLabel: 'Стабильность',
    statSecondaryLabel: 'Белый стек ↔ Офлайн',
    marksShortLabel: 'ток.',
    marksTitle: 'Аппаратные токены',
    marksEmptyText: 'Ещё не активирован в реестре.',
    marksSectionLabel: 'Кодекс и токены',
    factionsSectionLabel: 'Пятёрка и компромат',
    factionsEmptyText:
      'Линии лобби пока пусты. Первое голосование, сбой или сделка с «Шеврон-0» проявят настоящую цену подписи.',
    settingsSampleText:
      'Пинг до «Шеклтона» — секунда двадцать восемь в одну сторону. За это время совет директоров успевает трижды решить, нужна ли им твоя фамилия в протоколе.',
    particlesLabel: 'Орбитальная взвесь',
    particlesDesc: 'Тихая цинковая и редкая натриево-янтарная телеметрическая пыль.',
    spreadRune: '◇',
    crestGlyphs: '◇ ⊞ ⊘',
    railGlyphsLeft: ['◇', '⊞', '⊘', '⟁', '⊗', '⌘', '◉'],
    railGlyphsRight: ['◉', '⌘', '⊗', '⟁', '⊘', '⊞', '◇'],
    choiceGlyphs: ['◇', '⊞', '⊘', '⟁'],
    menuRunes: ['◇', '⊞', '⊘', '⟁', '⊗', '⌘'],
    portraitFallbackLabel: 'ID',
    dividerRunes: {
      narrative: '◇',
      dialogue: '⊞',
      choice: '⊘',
      camp: '⟁',
      state: '⌘',
      codex: '◉',
    },
    categoryLabels: {
      all: 'Всё',
      world: 'Хартия и мир',
      faction: 'Силы и лица',
      place: 'Станции',
      rune: 'Токены и стек',
    },
    clearSavesDesc: 'Удалит автосохранение и все три ручных слота «Права Подписи» из браузера.',
  },
};

export const PLAYABLE_BOOKS: Record<string, BookConfig> = {
  [ASHES_BOOK.id]: ASHES_BOOK,
  [DESCENT_BOOK.id]: DESCENT_BOOK,
  [OCTAVE_BOOK.id]: OCTAVE_BOOK,
  [NAV_BOOK.id]: NAV_BOOK,
  [RTS_BOOK.id]: RTS_BOOK,
};
