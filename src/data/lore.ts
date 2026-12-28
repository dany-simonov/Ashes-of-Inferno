import type { CodexEntry, FactionDefinition, RuneDefinition } from '../types/game';

export const BODY_STAGES: Record<number, { label: string; hint: string; color: string }> = {
  4: { label: 'Цел', hint: 'Тело держит удар и холод.', color: '#9ab09d' },
  3: { label: 'Потрёпан', hint: 'Усталость и ссадины сбивают дыхание.', color: '#c4a46a' },
  2: { label: 'Ранен', hint: 'Кровь мешает идти; тяжёлые решения закрываются.', color: '#c47a44' },
  1: { label: 'На краю', hint: 'Следующая ошибка уведёт прямо в Изнанку.', color: '#b54949' },
  0: { label: 'Сломан', hint: 'Плоть больше не держит душу.', color: '#7a2525' },
};

export const RUNE_DEFINITIONS: RuneDefinition[] = [
  {
    id: 'gatekeeper',
    varName: 'rune_gatekeeper',
    symbol: 'ᛉ',
    name: 'Вратарь',
    origin: 'Северное клеймо грани',
    gift: 'Пропускает сквозь стену Чёрного Тумана.',
    cost: 'Мёртвые чуют твой шаг за милю.',
  },
  {
    id: 'witness',
    varName: 'rune_witness',
    symbol: 'ᛟ',
    name: 'Свидетель',
    origin: 'Клинопись пепла',
    gift: 'Вытягивает обрывки чужой смерти из тёплых тел.',
    cost: 'Каждое видение съедает рассудок.',
  },
  {
    id: 'ember',
    varName: 'rune_ember',
    symbol: 'ᚲ',
    name: 'Уголь',
    origin: 'Первое пламя Ордена',
    gift: 'Открывает торг с пиромантами и ломает лёд.',
    cost: 'Ненавистен жрецам Чёрного Ангела.',
  },
  {
    id: 'nav',
    varName: 'rune_nav',
    symbol: 'ᛃ',
    name: 'Оболонь',
    origin: 'Знак Нави',
    gift: 'Позволяет говорить с тенями без боя.',
    cost: 'Тянет в сон чужие голоса.',
  },
  {
    id: 'mask',
    varName: 'rune_mask',
    symbol: 'ᛞ',
    name: 'Третья Маска',
    origin: 'Личина переправы',
    gift: 'Холодная ложь и доступ к закрытым вопросам.',
    cost: 'Союзники перестают тебе верить.',
  },
  {
    id: 'charon',
    varName: 'rune_charon',
    symbol: 'ᚦ',
    name: 'Медный Знак',
    origin: 'Монета Стикса',
    gift: 'Право сойти на Третий Уровень живым.',
    cost: 'Отбирает право вернуться прежним.',
  },
  {
    id: 'angel',
    varName: 'rune_angel',
    symbol: 'ᛇ',
    name: 'Шрам Ангела',
    origin: 'Ересь Гекаты',
    gift: 'Власть над «Душами» Секты.',
    cost: 'Обычные жители отступают в ужасе.',
  },
];

export const FACTION_DEFINITIONS: FactionDefinition[] = [
  {
    id: 'korvus',
    varName: 'debt_korvus',
    name: 'Долг Корвусу',
    leader: 'Корвус',
    description: 'Не дружба, а счёт. Чем выше долг — тем страшнее он потребует плату.',
    isDebt: true,
  },
  {
    id: 'kriptos',
    varName: 'rep_kriptos',
    name: '«Ржавый Гвоздь»',
    leader: 'Хельда и дно Криптоса',
    description: 'Уважение в городе без неба и право на перемирие под крышей таверны.',
  },
  {
    id: 'cult',
    varName: 'rep_cult',
    name: 'Культ Тёмного Ангела',
    leader: 'Геката и Закария',
    description: 'Те, кто торгует душами в переулках и держит руку на горле Криптоса.',
  },
  {
    id: 'pyro',
    varName: 'rep_pyro',
    name: 'Орден Угля',
    leader: 'Пироманты',
    description: 'Люди огня. Хотят выжечь гниль вместе с теми, кто в ней живёт.',
  },
  {
    id: 'ariel',
    varName: 'trust_ariel',
    name: 'Нить Ариэль',
    leader: 'Ариэль',
    description: 'Тонкое доверие между двумя людьми, которые не договаривают правду.',
  },
];

export const CODEX_ENTRIES: CodexEntry[] = [
  {
    id: 'world_three_levels',
    category: 'world',
    title: 'Три уровня пепла',
    subtitle: 'Устройство мира',
    body: 'Наверху — Пепелище: вымершие улицы, серый дождь и стальные заслоны, за которыми догнивают руины. Под ним — Криптос, подземный улей, где ссорятся секты, маги и наёмники. А ещё ниже лежит Изнанка — переправа, где вместо воздуха держится память.',
  },
  {
    id: 'faction_korvus',
    category: 'faction',
    title: 'Корвус',
    subtitle: 'Путник с тремя фонарями',
    body: 'Он не спасает и не убивает сам. Корвус появляется там, где только что остыло тело или треснул выбор. Его помощь всегда похожа на подачку — пока не придёт время расплачиваться.',
  },
  {
    id: 'place_kriptos',
    category: 'place',
    title: 'Криптос',
    subtitle: 'Уровень II · Город в камне',
    body: 'Сюда приходят беглецы, калеки и одержимые. Единого короля нет: кварталы рвут между собой сектанты, пироманты и наёмные дома. Единственный закон, который боятся нарушать, звучит просто: в городе за всё платят.',
  },
  {
    id: 'faction_helda',
    category: 'faction',
    title: '«Ржавый Гвоздь»',
    subtitle: 'Таверна Хельды',
    body: 'Низкий зал, где пахнет жареным жиром, сырой шерстью и старым дымом. За соседними столами сидят заклятые враги, но клинки здесь остаются в ножнах: перемирие держится на топоре и характере хозяйки.',
  },
  {
    id: 'rune_witness_lore',
    category: 'rune',
    title: 'Клеймо: Свидетель',
    subtitle: 'Отзвук мёртвых',
    body: 'Угловатая борозда, которая жжёт кожу рядом со свежим трупом. Даёт увидеть последние секунды чужого страха — и оставляет этот страх внутри.',
  },
];

export function getMindStage(ashMind: number): { label: string; hint: string } {
  if (ashMind >= 70) return { label: 'Ясен', hint: 'Держишь границу между собой и Туманом.' };
  if (ashMind >= 45) return { label: 'Надломлен', hint: 'Шёпот из тени становится громче.' };
  if (ashMind >= 20) return { label: 'Тонкий лёд', hint: 'Видишь чужую ложь, но теряешь обычные пути.' };
  return { label: 'На грани', hint: 'Туман уже говорит твоим голосом.' };
}
