export type BookStatus = 'ready' | 'upcoming' | 'planned';

export interface BookDefinition {
  id: string;
  title: string;
  genre: string;
  status: BookStatus;
  statusLabel: string;
  rune: string;
  version?: string;
  meta?: string;
  readTime?: string;
  description: string;
  coverBgKey?: string;
  accentHex?: string;
  saveNamespace?: string;
}

export const LIBRARY_BOOKS: BookDefinition[] = [
  {
    id: 'ashes-of-inferno',
    title: 'Пепел Инферно',
    genre: 'Тёмное фэнтези · Завершена',
    status: 'ready',
    statusLabel: 'Открыта',
    rune: 'ᛉ',
    version: 'v1.1',
    meta: '6 глав · 5 концовок · 34 100 слов',
    readTime: '~1.5–2 ч прохождения',
    description:
      'Пробуждение в пепле без имени, три подземных уровня, семь клейм и цена старых долгов перед Третьей Дверью.',
    coverBgKey: 'menu_hero',
    accentHex: '#d8894c',
    saveNamespace: 'ashes_of_inferno_saves_v04',
  },
  {
    id: 'first-descent',
    title: 'Первый спуск',
    genre: 'Приквел · Во вселенной Инферно',
    status: 'upcoming',
    statusLabel: 'Скоро',
    rune: 'ᚲ',
    meta: 'Этап замысла',
    readTime: '~45–60 мин (план)',
    description:
      'За сто лет до опрокинутой телеги: как зажглись три фонаря, кто держал порог до нас и почему под городом застыл лёд.',
    coverBgKey: 'hall_of_names',
    accentHex: '#7fa1c9',
  },
  {
    id: 'new-book',
    title: 'Новая книга',
    genre: 'Отдельная история',
    status: 'planned',
    statusLabel: 'Скоро',
    rune: 'ᛟ',
    meta: 'Свободный слот полки',
    readTime: 'Время уточняется',
    description:
      'Новый мир, другие правила, свежие персонажи и собственная система выборов. Место на полке ждёт первой главы.',
  },
];
