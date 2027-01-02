import type { CodexEntry, FactionDefinition, RuneDefinition } from '../../types/game';
import type { ChapterDefinition } from '../chapters';
import { RTS_CODEX_CHARTER } from './rts/codexCharter';
import { RTS_CODEX_FACTIONS } from './rts/codexFactions';
import { RTS_CODEX_PLACES } from './rts/codexPlaces';
import { RTS_CODEX_TECH } from './rts/codexTech';
import { RTS_CODEX_WORLD } from './rts/codexWorld';

export const RTS_STABILITY_STAGES: Record<number, { label: string; hint: string; color: string }> = {
  1: {
    label: 'Аварийный режим',
    hint: 'Мандат почти отозван: ещё один срыв кворума или утечка — и токен TIER-1 аннулируют.',
    color: '#c0504a',
  },
  2: {
    label: 'Троттлинг',
    hint: 'Допуск урезан: шлюзы отвечают с задержкой, юристы корпораций уже держат проект импичмента.',
    color: '#d48f3e',
  },
  3: {
    label: 'Номинал',
    hint: 'Штатная работа мандата. Совет директоров тебя не уважает, но формально обязан отвечать.',
    color: '#8fa6ba',
  },
  4: {
    label: 'Номинал+',
    hint: 'Резервный канал подтверждён. Есть запас времени и веса, чтобы навязать свою повестку.',
    color: '#7fb59d',
  },
};

export function getRtsStackStage(stack: number): { label: string; hint: string } {
  if (stack >= 75) {
    return {
      label: 'Белый стек',
      hint: 'Президиум и «Кворум-Нет» видят каждое обращение — взамен ты получаешь быстрый пинг и полный SLA.',
    };
  }
  if (stack >= 30) {
    return {
      label: 'Прокси-канал',
      hint: 'Баланс между официальной шиной и теневыми шлюзами: достаточно прав, чтобы действовать без следа.',
    };
  }
  return {
    label: 'Офлайн / Блэк-аут',
    hint: 'Сектор «Нулевых» и техников доверяет тебе — но в реестре Конфедерации твой сигнал гаснет.',
  };
}

export const RTS_KEY_DEFINITIONS: RuneDefinition[] = [
  {
    id: 'key_sig',
    varName: 'key_sig',
    symbol: '◇',
    name: 'Временный токен TIER-1',
    origin: 'Статья 14 Хартии',
    gift: 'Даёт право созывать закрытый совет Пятёрки и подписывать запросы аудита.',
    cost: 'Каждая подпись фиксируется в корневом журнале «Кворум-Нет».',
  },
  {
    id: 'key_dump',
    varName: 'key_dump',
    symbol: '⊞',
    name: 'Кэш телеметрии «В-04»',
    origin: 'Зеркало стыковочного шлюза',
    gift: 'Хранит нестыковку по давлению в шаттле родителей — главный рычаг в торге.',
    cost: 'Если попадёт к юристам раньше времени, след сотрут как «артефакт датчика».',
  },
  {
    id: 'key_shaper',
    varName: 'key_shaper',
    symbol: '⊘',
    name: 'Шейпер трафика',
    origin: 'Сектор «Нулевых»',
    gift: 'Обрезает метаданные и позволяет открывать «глухой слот» мимо Комплаенса.',
    cost: 'Постоянный сдвиг в сторону офлайн-стека снижает доверие Президиума.',
  },
  {
    id: 'key_rad',
    varName: 'key_rad',
    symbol: '⟁',
    name: 'Аварийный ключ радиаторов',
    origin: 'Профсоюз «Шеврон-0»',
    gift: 'Открывает доступ к южным теплоотводам оси 0 g и ручному сбросу питания.',
    cost: 'Ответственность за перегрев жилых колец ляжет прямо на тебя.',
  },
  {
    id: 'key_bypass',
    varName: 'key_bypass',
    symbol: '⊗',
    name: 'Био-байпас «Тихий шов»',
    origin: 'Нижний пояс Кольца B',
    gift: 'Отвязывает нейромост НМ-6 от квартальной телеметрии «Вектор-Мед».',
    cost: 'Лишает официальной страховки и включает риск фиброза без ферментов.',
  },
  {
    id: 'key_shackleton',
    varName: 'key_shackleton',
    symbol: '⌘',
    name: 'Протокол катапульты',
    origin: 'Диспетчерская «Шеклтона»',
    gift: 'Даёт голос в управлении лунным mass driver и квотами на водяной лёд.',
    cost: 'Задержка 2,56 с туда-обратно не прощает поспешных приказов.',
  },
  {
    id: 'key_mars',
    varName: 'key_mars',
    symbol: '◉',
    name: 'Кварцевый ключ 2222-M4',
    origin: 'Форпост «Меридиан-4»',
    gift: 'Открывает холодный бэкап Хартии и настоящий план родителей.',
    cost: 'Единственная попытка коммита: отмотать её после передачи нельзя.',
  },
];

export const RTS_FACTION_DEFINITIONS: FactionDefinition[] = [
  {
    id: 'rep_helios',
    varName: 'rep_helios',
    name: 'Гелиос-Грид',
    leader: 'Виктор Лауренс',
    description: 'Энергия, термоядерные узлы и радиаторные крылья «Зенита-0».',
  },
  {
    id: 'rep_aqua',
    varName: 'rep_aqua',
    name: 'АкваСинтез',
    leader: 'Наоко Танака',
    description: 'Водяной цикл, скрубберы кислорода, агробашни и прибрежные дамбы.',
  },
  {
    id: 'rep_vector',
    varName: 'rep_vector',
    name: 'Вектор-Мед',
    leader: 'д-р Маркус Кляйн',
    description: 'Биопечать органов, нейромосты НМ-6 и лизинг человеческой биологии.',
  },
  {
    id: 'rep_quorum',
    varName: 'rep_quorum',
    name: 'Кворум-Нет',
    leader: 'Саймон Чен',
    description: 'Лазерная оптика, корневые сертификаты и узкий ИИ «Комплаенс».',
  },
  {
    id: 'rep_perigee',
    varName: 'rep_perigee',
    name: 'Перигей',
    leader: 'Ирина Коваль',
    description: 'Луна «Шеклтон», mass driver, орбитальные буксиры и страхование Δv.',
  },
  {
    id: 'debt_compromat',
    varName: 'debt_compromat',
    name: 'Компромат',
    leader: 'Юридический контур',
    description: 'Собранные против тебя досье, утечки, логи НМ-6 и поводы к импичменту.',
    isDebt: true,
  },
];

export const RTS_CODEX_ENTRIES: CodexEntry[] = [
  ...RTS_CODEX_WORLD,
  ...RTS_CODEX_PLACES,
  ...RTS_CODEX_FACTIONS,
  ...RTS_CODEX_TECH,
  ...RTS_CODEX_CHARTER,
];

export const RTS_CHAPTERS: ChapterDefinition[] = [
  {
    id: 'rts_ch01',
    numeral: 'I',
    title: 'Исполняющий обязанности',
    subtitle: 'Бит 000 · Зенит-0, Кольцо A',
    levelLabel: 'Бит 000',
    knot: 'rts_ch01_start',
    bgKey: 'rts_ring_a_atrium',
    teaser: 'Совет директоров, холодное унижение и первый лог нестыковки в кэше шлюза «В-04».',
    preset: { stability: 3, stack: 68, compromat: 0, debt_compromat: 0, bit_a: 0, bit_b: 0, bit_c: 0 },
  },
  {
    id: 'rts_ch02',
    numeral: 'II',
    title: 'Теневая Сторона',
    subtitle: 'Бит 001 · Ось 0 g и радиаторы',
    levelLabel: 'Бит 001',
    knot: 'rts_ch02_start',
    bgKey: 'rts_zero_g_hub',
    teaser: 'Профсоюз «Шеврон-0», Тимур Асадов и первые инструменты вне официального реестра.',
    preset: { stability: 3, stack: 64, compromat: 1, debt_compromat: 1, key_sig: true, key_dump: true },
  },
  {
    id: 'rts_ch03',
    numeral: 'III',
    title: 'Трафик и Лобби',
    subtitle: 'Бит 010 · Стек Кворум-Нет',
    levelLabel: 'Бит 010',
    knot: 'rts_ch03_start',
    bgKey: 'rts_quorum_stack',
    teaser: 'Закрытый торг SLA с Большой Пятёркой и борьба за голоса Антимонопольного Арбитража.',
    preset: { stability: 3, stack: 60, compromat: 1, debt_compromat: 1, key_sig: true, key_dump: true, key_shaper: true, key_rad: true },
  },
  {
    id: 'rts_ch04',
    numeral: 'IV',
    title: 'Лизинг Тела',
    subtitle: 'Бит 011 · Кольцо B, Вектор-Мед',
    levelLabel: 'Бит 011',
    knot: 'rts_ch04_start',
    bgKey: 'rts_ring_b_corridor',
    teaser: 'Нейромост НМ-6, клиника Маркуса Кляйна, био-байпас Лидии Грей и второй удар компромата.',
    preset: { stability: 3, stack: 55, compromat: 1, debt_compromat: 1, key_sig: true, key_dump: true, key_shaper: true, key_rad: true },
  },
  {
    id: 'rts_ch05',
    numeral: 'V',
    title: 'Кратер Шеклтон',
    subtitle: 'Бит 100 · Луна, 0,165 g',
    levelLabel: 'Бит 100',
    knot: 'rts_ch05_start',
    bgKey: 'rts_shackleton_rim',
    teaser: 'Пинг 1,28 с, mass driver и реверсивный разбор телеметрии ночи инцидента «В-04».',
    preset: { stability: 3, stack: 52, compromat: 2, debt_compromat: 2, key_sig: true, key_dump: true, key_shaper: true, key_rad: true, key_bypass: true },
  },
  {
    id: 'rts_ch06',
    numeral: 'VI',
    title: 'Пакет с Марса',
    subtitle: 'Бит 101 · Задержка 14 мин 18 с',
    levelLabel: 'Бит 101',
    knot: 'rts_ch06_start',
    bgKey: 'rts_meridian_mars',
    teaser: 'Кварцевый ключ «Меридиана-4», правда об уходе родителей в холодный цикл и третий удар.',
    preset: { stability: 3, stack: 50, compromat: 2, debt_compromat: 2, key_sig: true, key_dump: true, key_shaper: true, key_rad: true, key_bypass: true, key_shackleton: true },
  },
  {
    id: 'rts_ch07',
    numeral: 'VII',
    title: 'Шлюз Перекрыт',
    subtitle: 'Бит 110 · ЧП на «Зените-0»',
    levelLabel: 'Бит 110',
    knot: 'rts_ch07_start',
    bgKey: 'rts_radiator_wing',
    teaser: 'Тепловой кризис радиаторов, буксиры ОрбДозора Норы Хаген и попытка импичмента.',
    preset: { stability: 2, stack: 46, compromat: 3, debt_compromat: 3, key_sig: true, key_dump: true, key_shaper: true, key_rad: true, key_bypass: true, key_shackleton: true, key_mars: true },
  },
  {
    id: 'rts_ch08',
    numeral: 'VIII',
    title: 'Коммит в Прод',
    subtitle: 'Бит 111 · Зал Хартии',
    levelLabel: 'Бит 111',
    knot: 'rts_ch08_start',
    bgKey: 'rts_charter_hall',
    teaser: 'Двухфазное голосование Пятого Пересмотра и необратимое решение в Зале Хартии.',
    preset: { stability: 2, stack: 45, compromat: 4, debt_compromat: 4, key_sig: true, key_dump: true, key_shaper: true, key_rad: true, key_bypass: true, key_shackleton: true, key_mars: true },
  },
];
