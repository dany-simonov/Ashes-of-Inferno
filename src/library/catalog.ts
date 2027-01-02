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
    readTime: '~3 ч',
    description:
      'Человек приходит в себя в сером пепле без имени и памяти. Вокруг — тишина, чужие следы и дорога, с которой не вернуться прежним.',
    coverBgKey: 'cover_ashes',
    saveNamespace: 'ashes_of_inferno_saves_v04',
  },
  {
    id: 'first-descent',
    title: 'Первый спуск',
    genre: 'Приквел · Экспедиция',
    status: 'ready',
    statusLabel: 'Доступна',
    romanIndex: 'II',
    meta: 'Несколько концовок',
    readTime: '~1,5 ч',
    description:
      'События задолго до начала «Пепла Инферно». История о тех, кто первым спустился вниз — и заплатил за это.',
    coverBgKey: 'cover_first_descent',
    saveNamespace: 'first_descent_saves_v01',
  },
  {
    id: 'seventh-octave',
    title: 'Седьмая Октава',
    genre: 'Сакральный нуар',
    status: 'ready',
    statusLabel: 'Доступна',
    romanIndex: 'III',
    meta: 'Несколько концовок',
    readTime: '~5–6 ч',
    description:
      'Холодный свет взвешивают на свинцовых весах, а в реестре пропала одна строка. Младшему сверщику дан срок до седьмого звона.',
    coverBgKey: 'cover_octave',
    saveNamespace: 'seventh_octave_saves_v01',
  },
  {
    id: 'mezh-navi',
    title: 'Межа Нави',
    genre: 'Славянский фольклор',
    status: 'ready',
    statusLabel: 'Доступна',
    romanIndex: 'IV',
    meta: 'Несколько концовок',
    readTime: '~2 ч',
    description:
      'Поздний X век, канун Осенних Дедов. На межевом камне сорвана треба, старый волхв исчез, и лес впервые не отвечает на зов.',
    coverBgKey: 'cover_mezh_navi',
    saveNamespace: 'mezh_navi_saves_v01',
  },
  {
    id: 'right-to-sign',
    title: 'Право Подписи',
    genre: 'Hard Sci-Fi · 2222',
    status: 'ready',
    statusLabel: 'Доступна',
    romanIndex: 'V',
    meta: 'Несколько концовок',
    readTime: '~4–5 ч',
    description:
      'Орбитальная столица «Зенит-0», 2222 год. После внезапного инцидента временное правление переходит к вам — вместе с закрытыми архивами и тишиной зала совета.',
    coverBgKey: 'cover_right_to_sign',
    saveNamespace: 'right_to_sign_saves_v01',
  },
];
