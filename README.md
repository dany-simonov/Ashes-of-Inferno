# Пепел Инферно (Ashes of Inferno)

Интерактивная литературная книга в духе «Тумана» (The Fog). Старая Python/Pygame-версия сохранена без изменений в папке `legacy/`.

## Стек

- **Сюжетный движок:** [Ink](https://www.inklestudios.com/ink/) (`inkjs` + встроенный компилятор `scripts/compile-ink.mjs`)
- **Интерфейс:** React 19 + TypeScript + Vite + Tailwind CSS v4
- **Хранение:** `localStorage` (настройки, автосохранение и 3 ручных слота с полным снимком сцены)

## Запуск

```bash
npm install
npm run dev
```

Открыть в браузере адрес, который покажет Vite (обычно `http://localhost:5173`).

Проверка типов и продакшен-сборка:

```bash
npm run compile:story
npm run typecheck
npm run build
```

## Как писать новые главы (модульно)

1. Создай файл в `story/chapters/`, например `story/chapters/01_ashfield.ink`.
2. Подключи его в `story/main.ink` строкой `INCLUDE chapters/01_ashfield.ink`.
3. Внутри сцены используй теги для оформления:
   - `# format: narrative | spread | choice | dialogue | camp`
   - `# bg: ruins_mist` (ключ из `public/assets/manifest.json`)
   - `# music: ash_theme | kriptos_theme`
   - `# portrait: korvus` (для `dialogue` и `choice`)
   - `# speaker: Корвус` и `# speaker_role: Путник-стервятник`
   - `# chapter: Название` и `# subtitle: Уровень I` (для `spread`)
   - `# unlock_codex: id_записи` и `# toast: Короткое уведомление`
   - На варианте выбора (внутри квадратных скобок!): `+ [Текст # locked: Нужна Печать Угля]`

## Горячие клавиши

- `Пробел` / `Enter` — дальше (когда один доступный переход)
- `1–4` — выбор варианта
- `C` / `С` — открыть Кодекс
- `R` / `К` — открыть Состояние и клейма
- `Esc` — закрыть панель или выйти в меню

## Структура проекта

- `story/` — исходники книги на Ink (переменные + главы по отдельным файлам)
- `scripts/compile-ink.mjs` — сборка `story/main.ink` → `src/story/compiled.json`
- `public/assets/` — отобранные фоны, портреты, музыка и `manifest.json`
- `src/engine/` — обёртка над `inkjs`, аудиодвижок с кроссфейдом, сейвы и настройки
- `src/components/` — главное меню, 5 форматов чтения, настройки, закладки, кодекс, состояние
- `legacy/` — архив старого Python-проекта
