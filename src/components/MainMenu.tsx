import { ArrowLeft, BookOpen, Bookmark, Compass, Feather, Maximize2, Minimize2, Settings, Volume2, VolumeX } from 'lucide-react';
import type { SaveSlot } from '../types/game';
import { ASHES_BOOK, type BookConfig } from '../data/books/registry';
import { formatSaveDate } from '../engine/saveStore';
import { audioEngine } from '../engine/audioEngine';
import {
  OrnamentalDivider,
  RuneCrest,
  StoneButtonCorners,
  VerticalRuneRail,
} from './Ornaments';

interface MainMenuProps {
  book?: BookConfig;
  latestSave: SaveSlot | null;
  muted: boolean;
  isFullscreen: boolean;
  onToggleMute: () => void;
  onToggleFullscreen: () => void;
  onBackToLibrary: () => void;
  onNewGame: () => void;
  onContinue: () => void;
  onOpenSaves: () => void;
  onOpenChapters: () => void;
  onOpenCodex: () => void;
  onOpenSettings: () => void;
}

interface MenuButtonProps {
  label: string;
  hint?: string;
  rune: string;
  primary?: boolean;
  disabled?: boolean;
  icon: React.ReactNode;
  onClick: () => void;
}

function MenuButton({ label, hint, rune, primary, disabled, icon, onClick }: MenuButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onMouseEnter={() => !disabled && audioEngine.playSfx('hover')}
      onClick={() => {
        if (disabled) return;
        audioEngine.playSfx('click');
        onClick();
      }}
      className={[
        'group relative flex w-full max-w-[360px] items-center justify-between gap-4 px-5 py-2.5 text-left',
        disabled
          ? 'cursor-not-allowed stone-choice-locked text-[#59534b]'
          : primary
            ? 'stone-btn-primary text-[#f5ede0] hover:pl-6'
            : 'stone-btn text-[#e2dacb] hover:text-[#f8f1e4] hover:pl-6',
      ].join(' ')}
    >
      {!disabled && <StoneButtonCorners active={primary} />}

      {/* Скользящая медная руна-прожилка слева */}
      {!disabled && (
        <span
          className={[
            'absolute left-0 top-1/2 h-0 w-[2px] -translate-y-1/2 bg-[#d8894c] shadow-[0_0_8px_rgba(216,137,76,0.7)] transition-all duration-300 group-hover:h-3/5',
            primary ? 'h-2/5' : '',
          ].join(' ')}
        />
      )}

      <div className="flex items-center gap-3.5">
        <span
          className={[
            'flex h-7 w-7 shrink-0 items-center justify-center border text-[13px] transition-all duration-300',
            disabled
              ? 'border-white/8 text-[#4a443d]'
              : primary
                ? 'border-[#c47a44]/60 bg-[#120d0a]/75 text-[#e4a36a] rune-glow'
                : 'border-white/12 bg-black/35 text-[#9c8c78] rune-carved group-hover:border-[#c47a44]/55 group-hover:text-[#e09d63]',
          ].join(' ')}
          aria-hidden="true"
        >
          {rune}
        </span>

        <div className="flex flex-col">
          <span
            className={[
              'font-display text-[19px] tracking-[0.08em] uppercase leading-tight',
              primary ? 'font-semibold' : 'font-medium',
            ].join(' ')}
          >
            {label}
          </span>
          {hint && (
            <span className="mt-0.5 text-[10.5px] tracking-[0.03em] text-[#968d80] group-hover:text-[#bfb19b]">
              {hint}
            </span>
          )}
        </div>
      </div>

      <span
        className={[
          'transition-all duration-300',
          disabled
            ? 'text-[#48433c]'
            : primary
              ? 'text-[#d89054] group-hover:translate-x-0.5'
              : 'text-[#847c70] group-hover:translate-x-0.5 group-hover:text-[#d89054]',
        ].join(' ')}
      >
        {icon}
      </span>
    </button>
  );
}

export function MainMenu({
  book = ASHES_BOOK,
  latestSave,
  muted,
  isFullscreen,
  onToggleMute,
  onToggleFullscreen,
  onBackToLibrary,
  onNewGame,
  onContinue,
  onOpenSaves,
  onOpenChapters,
  onOpenCodex,
  onOpenSettings,
}: MainMenuProps) {
  const tone = book.theme === 'inferno' ? 'ember' : 'brass';
  const accentText =
    book.theme === 'octave'
      ? 'text-[#c9b27a]'
      : book.theme === 'descent'
        ? 'text-[#d4a259]'
        : book.theme === 'nav'
          ? 'text-[#c9a66b]'
          : book.theme === 'cobalt'
            ? 'text-[#8fa6ba]'
            : 'text-[#c47a44]';
  const [m0, m1, m2, m3, m4, m5] = book.labels.menuRunes;
  return (
    <div className="main-menu-shell relative z-20 flex h-full w-full flex-col justify-between px-10 py-6 md:px-16 md:py-8 lg:px-24 lg:py-10">
      <VerticalRuneRail side="right" glyphs={book.labels.railGlyphsRight} tone={tone} />

      {/* Верхняя тихая полоса */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              onBackToLibrary();
            }}
            className="stone-btn-ghost flex items-center gap-2 px-3 py-1.5 text-[11px] tracking-[0.14em] text-[#c2b8a8] uppercase hover:text-[#f3ece0]"
            title="Вернуться на полку книг (Esc)"
          >
            <ArrowLeft className={`h-3.5 w-3.5 ${accentText}`} />
            <span>Библиотека</span>
          </button>

          <div className="hidden items-center gap-3 text-[11px] tracking-[0.26em] text-[#a09585] uppercase sm:flex">
            <span className={`inline-block h-[1px] w-6 ${book.theme === 'octave' ? 'bg-[#c9b27a]/50' : 'bg-[#c47a44]/50'}`} />
            <span className={`${accentText}/85`}>{m0}</span>
            <span>{book.labels.menuEyebrow}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              onToggleFullscreen();
            }}
            className="stone-btn-ghost flex items-center gap-2 px-3.5 py-2 text-[11px] tracking-[0.14em] text-[#c2b8a8] uppercase hover:text-[#f3ece0]"
            title={isFullscreen ? 'Выйти из полноэкранного режима (F)' : 'Открыть во весь экран (F)'}
          >
            {isFullscreen ? (
              <Minimize2 className={`h-3.5 w-3.5 ${accentText}`} />
            ) : (
              <Maximize2 className="h-3.5 w-3.5 text-[#9b9386]" />
            )}
            <span className="hidden sm:inline">{isFullscreen ? 'Окно' : 'Весь экран'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              onToggleMute();
            }}
            className="stone-btn-ghost flex items-center gap-2 px-3.5 py-2 text-[11px] tracking-[0.14em] text-[#c2b8a8] uppercase hover:text-[#f3ece0]"
            title={muted ? 'Включить музыку' : 'Выключить музыку'}
          >
            {muted ? <VolumeX className="h-3.5 w-3.5 text-[#8a8275]" /> : <Volume2 className={`h-3.5 w-3.5 ${accentText}`} />}
            <span>{muted ? 'Тишина' : 'Звук'}</span>
          </button>
        </div>
      </div>

      {/* Центральный блок — Заголовок и меню */}
      <div className="my-auto max-w-[540px] animate-fade-rise">
        <RuneCrest glyphs={book.labels.crestGlyphs} tone={tone} className="mb-3" />

        <h1
          className="main-menu-title font-display text-5xl font-medium tracking-[0.08em] text-[#f2ebe0] uppercase sm:text-6xl lg:text-[78px] lg:leading-[0.96]"
          style={{
            textShadow: '0 2px 0 rgba(0,0,0,0.95), 0 10px 44px rgba(0, 0, 0, 0.9)',
          }}
        >
          {book.labels.menuTitleLines.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </h1>

        <p className="main-menu-sub mt-5 max-w-[420px] font-serif text-[15px] italic leading-relaxed text-[#b2a898]">
          {book.labels.menuSubtitle}
        </p>

        {/* Резной разделитель с вензелями и знаком */}
        <OrnamentalDivider rune={book.labels.spreadRune} tone={tone} align="left" className="main-menu-div my-5 max-w-[360px]" />

        <nav className="main-menu-nav flex flex-col gap-2" aria-label="Главное меню">
          {latestSave && (
            <MenuButton
              label="Продолжить"
              rune={m0}
              hint={`${latestSave.chapterTitle} · ${formatSaveDate(latestSave.timestamp)}`}
              primary
              icon={<BookOpen className="h-4 w-4" />}
              onClick={onContinue}
            />
          )}

          <MenuButton
            label={latestSave ? 'Новая книга' : 'Начать чтение'}
            rune={m1}
            hint={book.labels.newGameHint}
            primary={!latestSave}
            icon={<Feather className="h-4 w-4" />}
            onClick={onNewGame}
          />

          <MenuButton
            label="Выбор главы"
            rune={m2}
            hint={book.labels.chaptersHint}
            icon={<Compass className="h-4 w-4" />}
            onClick={onOpenChapters}
          />

          <MenuButton
            label="Сохранения"
            rune={m3}
            hint="Автосохранение и 3 слота"
            icon={<Bookmark className="h-4 w-4" />}
            onClick={onOpenSaves}
          />

          <MenuButton
            label="Кодекс"
            rune={m4}
            hint={book.labels.codexHint}
            icon={<BookOpen className="h-4 w-4" />}
            onClick={onOpenCodex}
          />

          <MenuButton
            label="Настройки"
            rune={m5}
            hint="Шрифт, контраст, звук и атмосфера"
            icon={<Settings className="h-4 w-4" />}
            onClick={onOpenSettings}
          />
        </nav>
      </div>

      {/* Нижняя строка */}
      <div className="flex items-end justify-between text-[11px] tracking-[0.12em] text-[#7c7569]">
        <div className="flex items-center gap-4">
          <span>Пробел / Enter — дальше</span>
          <span className="hidden text-[#4c4740] sm:inline">◆</span>
          <span className="hidden sm:inline">1–4 — выбор</span>
          <span className="hidden text-[#4c4740] sm:inline">◆</span>
          <span className="hidden sm:inline">F — полный экран</span>
          <span className="hidden text-[#4c4740] sm:inline">◆</span>
          <span className="hidden sm:inline">Esc — меню</span>
        </div>
        <span className="uppercase tracking-[0.22em] text-[#7b7164]">{m0} Story Vault</span>
      </div>
    </div>
  );
}
