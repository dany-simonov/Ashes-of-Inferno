export type BookStatus = 'ready' | 'upcoming' | 'planned';

export interface BookDefinition {
  id: string;
  title: string;
  genre: string;
  status: BookStatus;
  statusLabel: string;
  indexLabel: string;
  version?: string;
  meta?: string;
  readTime?: string;
  description: string;
  coverBgKey?: string;
  saveNamespace?: string;
}

export const LIBRARY_BOOKS: BookDefinition[] = [
  {
    id: 'ashes-of-inferno',
    title: 'Пепел Инферно',
    genre: 'Тёмное фэнтези',
    status: 'ready',
    statusLabel: 'Доступна',
    indexLabel: '01',
    version: 'v1.1',
    meta: '6 глав · 5 концовок',
    readTime: '~2 ч',
    description:
      'Пробуждение в пепле без имени, три подземных уровня, семь клейм и цена старых долгов перед Третьей Дверью.',
    coverBgKey: 'menu_hero',
    saveNamespace: 'ashes_of_inferno_saves_v04',
  },
  {
    id: 'first-descent',
    title: 'Первый спуск',
    genre: 'Приквел · Скоро',
    status: 'upcoming',
    statusLabel: 'В замысле',
    indexLabel: '02',
    meta: 'Скоро',
    readTime: '~1 ч',
    description:
      'За сто лет до опрокинутой телеги: как зажглись три фонаря, кто держал порог до нас и почему под городом застыл лёд.',
    coverBgKey: 'cover_first_descent',
  },
  {
    id: 'new-book',
    title: 'Новая книга',
    genre: 'Отдельная история',
    status: 'planned',
    statusLabel: 'Скоро',
    indexLabel: '03',
    meta: 'Недоступно',
    description:
      'Новый мир, другие правила, свежие персонажи и собственная система выборов. Место на полке ждёт первой главы.',
    coverBgKey: 'cover_new_book',
  },
];
