import {
  ArrowRight,
  BookOpen,
  Clock,
  Compass,
  Library,
  Lock,
  Maximize2,
  Minimize2,
  SlidersHorizontal,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { AssetManifest, GameSettings } from '../types/game';
import { LIBRARY_BOOKS, type BookDefinition } from './catalog';
import { LibrarySettingsPopover } from './LibrarySettingsPopover';
import { audioEngine } from '../engine/audioEngine';

interface LibraryScreenProps {
  manifest: AssetManifest;
  settings: GameSettings;
  hasAshesSave: boolean;
  muted: boolean;
  isFullscreen: boolean;
  settingsOpen: boolean;
  onChangeSettings: (next: GameSettings) => void;
  onOpenSettings: () => void;
  onCloseSettings: () => void;
  onToggleMute: () => void;
  onToggleFullscreen: () => void;
  onSelectBook: (book: BookDefinition) => void;
}

export function LibraryScreen({
  manifest,
  settings,
  hasAshesSave,
  muted,
  isFullscreen,
  settingsOpen,
  onChangeSettings,
  onOpenSettings,
  onCloseSettings,
  onToggleMute,
  onToggleFullscreen,
  onSelectBook,
}: LibraryScreenProps) {
  return (
    <div className="vault-theme relative z-20 flex h-full w-full flex-col justify-between px-7 py-6 md:px-14 md:py-8 lg:px-20 lg:py-9">
      {/* Мягкая лунно-сланцевая атмосфера поверх нейтрального фона */}
      <div className="vault-atmosphere pointer-events-none fixed inset-0 -z-10" aria-hidden="true" />

      {/* Деликатная внутренняя редакционная рамка (без рун и огня) */}
      <div
        className="pointer-events-none fixed inset-4 -z-10 rounded-2xl border border-[#9ab1d1]/12 md:inset-6"
        aria-hidden="true"
      />

      {/* Верхняя полоса */}
      <header className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#d4b483]/35 bg-[#121926]/75 text-[#d4b483]">
            <Library className="h-4 w-4" />
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-medium tracking-[0.22em] text-[#d5deec] uppercase">
              Story Vault
            </span>
            <span className="hidden text-[10px] tracking-[0.06em] text-[#8495ad] sm:inline">
              Библиотека интерактивных книг
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              onToggleFullscreen();
            }}
            className="vault-btn-ghost flex items-center gap-2 rounded-lg px-3 py-2 text-[11px] tracking-[0.1em] text-[#c5d1e2] uppercase"
            title={isFullscreen ? 'Выйти из полноэкранного режима (F)' : 'Открыть во весь экран (F)'}
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5 text-[#d4b483]" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5 text-[#9eb2ce]" />
            )}
            <span className="hidden md:inline">{isFullscreen ? 'Окно' : 'Весь экран'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              onToggleMute();
            }}
            className="vault-btn-ghost flex items-center gap-2 rounded-lg px-3 py-2 text-[11px] tracking-[0.1em] text-[#c5d1e2] uppercase"
            title={muted ? 'Включить музыку' : 'Выключить музыку'}
          >
            {muted ? (
              <VolumeX className="h-3.5 w-3.5 text-[#7f8fa8]" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-[#d4b483]" />
            )}
            <span className="hidden sm:inline">{muted ? 'Тихо' : 'Звук'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              if (settingsOpen) onCloseSettings();
              else onOpenSettings();
            }}
            className={[
              'vault-btn-ghost flex items-center gap-2 rounded-lg px-3 py-2 text-[11px] tracking-[0.1em] uppercase',
              settingsOpen ? 'border-[#d4b483]/60 text-[#f3dfba]' : 'text-[#c5d1e2]',
            ].join(' ')}
            title="Настройки меню"
            aria-label="Настройки меню"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#d4b483]" />
            <span className="hidden sm:inline">Настройки</span>
          </button>
        </div>
      </header>

      {/* Центр — спокойный редакционный заголовок и полка книг */}
      <main className="custom-scroll my-auto flex max-h-[calc(100vh-146px)] w-full flex-col items-center overflow-y-auto py-4">
        <div className="flex flex-col items-center text-center animate-fade-rise">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#9ab1d1]/22 bg-[#131b29]/70 px-3.5 py-1 text-[10px] tracking-[0.22em] text-[#b4c5de] uppercase backdrop-blur-md">
            <Compass className="h-3 w-3 text-[#d4b483]" />
            <span>Каталог историй</span>
          </div>

          <h1
            className="font-display text-4xl font-medium tracking-[0.12em] text-[#f3f6fa] uppercase sm:text-5xl lg:text-[62px] lg:leading-none"
            style={{
              textShadow: '0 4px 36px rgba(4, 8, 16, 0.85)',
            }}
          >
            Story Vault
          </h1>

          <p className="mt-3 max-w-[520px] font-serif text-[14.5px] italic leading-relaxed text-[#b5c2d6]">
            Общая полка интерактивных книг. Выбирай историю, сохраняй свои решения и возвращайся к любым главам.
          </p>

          <div className="my-6 flex w-full max-w-[360px] items-center gap-3">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#d4b483]/45" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#d4b483]/80 shadow-[0_0_10px_rgba(212,180,131,0.5)]" />
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#d4b483]/45" />
          </div>
        </div>

        {/* Сетка переплётов */}
        <div className="grid w-full max-w-[1160px] grid-cols-1 gap-5 md:grid-cols-3">
          {LIBRARY_BOOKS.map((book) => {
            const isReady = book.status === 'ready';
            const coverSrc = book.coverBgKey
              ? manifest.places[book.coverBgKey] ?? manifest.places.ruins_mist
              : null;
            const showSavedPill = book.id === 'ashes-of-inferno' && hasAshesSave;

            return (
              <button
                key={book.id}
                type="button"
                disabled={!isReady}
                onMouseEnter={() => isReady && audioEngine.playSfx('hover')}
                onClick={() => {
                  if (!isReady) return;
                  audioEngine.playSfx('turn');
                  onSelectBook(book);
                }}
                className={[
                  'group relative flex flex-col overflow-hidden rounded-xl text-left transition duration-300',
                  isReady
                    ? 'vault-card cursor-pointer hover:-translate-y-1.5'
                    : 'vault-card-locked cursor-not-allowed opacity-85',
                ].join(' ')}
              >
                {/* Обложка */}
                <div className="relative h-44 w-full overflow-hidden border-b border-[#9ab1d1]/14 bg-[#0b1019]">
                  {coverSrc ? (
                    <>
                      <img
                        src={coverSrc}
                        alt=""
                        className={[
                          'h-full w-full object-cover transition duration-700',
                          isReady
                            ? 'opacity-92 saturate-[0.9] group-hover:scale-105 group-hover:opacity-100'
                            : 'opacity-28 grayscale-[0.75]',
                        ].join(' ')}
                      />
                      <div
                        className={[
                          'absolute inset-0 bg-gradient-to-t',
                          isReady
                            ? 'from-[#101622] via-[#101622]/25 to-transparent'
                            : 'from-[#0d121c] via-[#0d121c]/70 to-[#0d121c]/35',
                        ].join(' ')}
                      />
                    </>
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_40%,rgba(142,168,204,0.14),rgba(10,14,22,0.95))]">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#9ab1d1]/20 bg-[#131b29]/80 text-[#7285a1]">
                        <BookOpen className="h-7 w-7 stroke-[1.4]" />
                      </div>
                    </div>
                  )}

                  {/* Верхний бейдж статуса */}
                  <div className="absolute left-3.5 right-3.5 top-3 flex items-center justify-between gap-2">
                    <span
                      className={[
                        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] tracking-[0.15em] uppercase backdrop-blur-md',
                        isReady
                          ? 'border-[#d4b483]/55 bg-[#111724]/75 text-[#ebd0a2]'
                          : 'border-[#9ab1d1]/20 bg-[#0d121c]/72 text-[#8d9eb5]',
                      ].join(' ')}
                    >
                      {isReady ? (
                        <BookOpen className="h-3 w-3" />
                      ) : (
                        <Lock className="h-3 w-3" />
                      )}
                      {book.statusLabel}
                    </span>

                    {book.version && (
                      <span className="rounded-full border border-white/14 bg-[#0e1420]/70 px-2.5 py-0.5 text-[10px] tracking-[0.1em] text-[#cad6e7] uppercase backdrop-blur-md">
                        {book.version}
                      </span>
                    )}
                  </div>

                  {/* Название */}
                  <div className="absolute bottom-3 left-4 right-4">
                    <div className="text-[10px] tracking-[0.15em] text-[#b4c2d6] uppercase">
                      {book.genre}
                    </div>
                    <h2
                      className={[
                        'mt-1 font-display text-2xl tracking-[0.06em] uppercase leading-tight',
                        isReady
                          ? 'text-[#f6f8fb] group-hover:text-[#f2dfc0]'
                          : 'text-[#8f9eb3]',
                      ].join(' ')}
                    >
                      {book.title}
                    </h2>
                  </div>
                </div>

                {/* Описание */}
                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <p
                    className={[
                      'font-serif text-[13.5px] leading-relaxed',
                      isReady ? 'text-[#c9d4e4]' : 'text-[#77879e]',
                    ].join(' ')}
                  >
                    {book.description}
                  </p>

                  <div className="flex flex-col gap-2 border-t border-[#9ab1d1]/12 pt-3">
                    {(book.meta || book.readTime) && (
                      <div
                        className={[
                          'flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[10.5px] tracking-[0.05em]',
                          isReady ? 'text-[#97abc6]' : 'text-[#637289]',
                        ].join(' ')}
                      >
                        {book.meta && <span>{book.meta}</span>}
                        {book.readTime && (
                          <span
                            className={[
                              'inline-flex items-center gap-1 whitespace-nowrap',
                              isReady ? 'text-[#c9b48d]' : 'text-[#6f7e95]',
                            ].join(' ')}
                          >
                            <Clock className="h-3 w-3 opacity-85" />
                            {book.readTime}
                          </span>
                        )}
                      </div>
                    )}

                    <div className="flex items-center justify-between text-[11px] tracking-[0.14em] uppercase">
                      {isReady ? (
                        <>
                          <span className="text-[#d4b483] group-hover:text-[#efd5a6]">
                            {showSavedPill ? 'Есть сохранение' : 'Начать'}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-[#eef2f7] transition-transform duration-300 group-hover:translate-x-1">
                            Открыть книгу
                            <ArrowRight className="h-3.5 w-3.5 text-[#d4b483]" />
                          </span>
                        </>
                      ) : (
                        <span className="text-[#69788f]">
                          {book.status === 'upcoming' ? 'В разработке позже' : 'Недоступно'}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </main>

      {/* Нижняя полоса */}
      <footer className="flex items-end justify-between text-[11px] tracking-[0.08em] text-[#7f90a8]">
        <div className="flex items-center gap-3.5">
          <span>Выберите книгу</span>
          <span className="hidden text-[#4c5b72] sm:inline">•</span>
          <span className="hidden sm:inline">F — полный экран</span>
          <span className="hidden text-[#4c5b72] sm:inline">•</span>
          <span className="hidden sm:inline">Satie · Gymnopédie No. 1</span>
        </div>
        <span className="uppercase tracking-[0.2em] text-[#8fa1b9]">Story Vault · v1.3</span>
      </footer>

      <LibrarySettingsPopover
        open={settingsOpen}
        settings={settings}
        muted={muted}
        isFullscreen={isFullscreen}
        onChange={onChangeSettings}
        onToggleMute={onToggleMute}
        onToggleFullscreen={onToggleFullscreen}
        onClose={onCloseSettings}
      />
    </div>
  );
}
