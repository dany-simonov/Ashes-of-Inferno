export type BookStatus = 'ready' | 'upcoming' | 'planned';

export interface BookDefinition {
  id: string;
  title: string;
  genre: string;
  status: BookStatus;
  statusLabel: string;
  romanIndex: string;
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
    romanIndex: 'I',
    meta: 'Несколько концовок',
    readTime: '~2 ч',
    description:
      'Человек приходит в себя в сером пепле без имени и памяти. Вокруг — тишина, чужие следы и дорога, с которой не вернуться прежним.',
    coverBgKey: 'cover_ashes',
    saveNamespace: 'ashes_of_inferno_saves_v04',
  },
  {
    id: 'first-descent',
    title: 'Первый спуск',
    genre: 'Приквел · Скоро',
    status: 'upcoming',
    statusLabel: 'В замысле',
    romanIndex: 'II',
    meta: 'Скоро',
    readTime: '~1 ч',
    description:
      'События задолго до начала «Пепла Инферно». История о тех, кто первым спустился вниз — и заплатил за это.',
    coverBgKey: 'cover_first_descent',
  },
  {
    id: 'new-book',
    title: 'Новая книга',
    genre: 'Отдельная история',
    status: 'planned',
    statusLabel: 'Скоро',
    romanIndex: 'III',
    meta: 'Недоступно',
    description:
      'Новый мир, другие правила, свежие персонажи и собственная система выборов. Место на полке ждёт первой главы.',
    coverBgKey: 'cover_new_book',
  },
];
