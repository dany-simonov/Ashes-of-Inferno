import { ArrowRight, BookOpen, Lock, Maximize2, Minimize2, Volume2, VolumeX } from 'lucide-react';
import type { AssetManifest } from '../types/game';
import { LIBRARY_BOOKS, type BookDefinition } from './catalog';
import { audioEngine } from '../engine/audioEngine';
import {
  OrnamentalDivider,
  RuneCrest,
  StoneButtonCorners,
  VerticalRuneRail,
} from '../components/Ornaments';

interface LibraryScreenProps {
  manifest: AssetManifest;
  hasAshesSave: boolean;
  muted: boolean;
  isFullscreen: boolean;
  onToggleMute: () => void;
  onToggleFullscreen: () => void;
  onSelectBook: (book: BookDefinition) => void;
}

export function LibraryScreen({
  manifest,
  hasAshesSave,
  muted,
  isFullscreen,
  onToggleMute,
  onToggleFullscreen,
  onSelectBook,
}: LibraryScreenProps) {
  return (
    <div className="relative z-20 flex h-full w-full flex-col justify-between px-8 py-6 md:px-14 md:py-8 lg:px-20 lg:py-9">
      <VerticalRuneRail side="left" />
      <VerticalRuneRail side="right" />

      {/* Верхняя полоса */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3 text-[11px] tracking-[0.26em] text-[#a09585] uppercase">
          <span className="inline-block h-[1px] w-7 bg-[#c47a44]/60" />
          <span className="text-[#c47a44]/85 rune-carved">ᛉ</span>
          <span>Библиотека интерактивных книг</span>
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
              <Minimize2 className="h-3.5 w-3.5 text-[#c47a44]" />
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
            {muted ? (
              <VolumeX className="h-3.5 w-3.5 text-[#8a8275]" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-[#c47a44]" />
            )}
            <span>{muted ? 'Тишина' : 'Звук'}</span>
          </button>
        </div>
      </header>

      {/* Центр — заголовок и полка книг */}
      <main className="custom-scroll my-auto flex max-h-[calc(100vh-140px)] w-full flex-col items-center overflow-y-auto py-4">
        <div className="flex flex-col items-center text-center animate-fade-rise">
          <RuneCrest className="mb-2.5" />

          <h1
            className="font-display text-4xl font-medium tracking-[0.12em] text-[#f2ebe0] uppercase sm:text-5xl lg:text-[62px] lg:leading-none"
            style={{
              textShadow: '0 2px 0 rgba(0,0,0,0.95), 0 10px 44px rgba(0, 0, 0, 0.9)',
            }}
          >
            Story Vault
          </h1>

          <p className="mt-3 max-w-[500px] font-serif text-[14.5px] italic leading-relaxed text-[#b2a898]">
            Общая полка интерактивных книг. Выбирай историю, сохраняй свои решения и возвращайся к любым главам.
          </p>

          <OrnamentalDivider rune="ᛟ" align="center" className="my-6 w-full max-w-[420px]" />
        </div>

        {/* Сетка книг */}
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
                  'group relative flex flex-col overflow-hidden text-left transition duration-300',
                  isReady
                    ? 'stone-panel cursor-pointer border-[#c47a44]/40 hover:-translate-y-1 hover:border-[#d8894c]/80 hover:shadow-[0_18px_50px_rgba(0,0,0,0.75),0_0_24px_rgba(196,122,68,0.18)]'
                    : 'stone-choice-locked cursor-not-allowed opacity-75',
                ].join(' ')}
              >
                {isReady && <StoneButtonCorners active />}

                {/* Обложка */}
                <div className="relative h-44 w-full overflow-hidden border-b border-white/10 bg-[#0a0b0e]">
                  {coverSrc ? (
                    <>
                      <img
                        src={coverSrc}
                        alt=""
                        className={[
                          'h-full w-full object-cover transition duration-700',
                          isReady
                            ? 'opacity-90 saturate-[0.88] group-hover:scale-105 group-hover:opacity-100'
                            : 'opacity-28 grayscale-[0.85]',
                        ].join(' ')}
                      />
                      <div
                        className={[
                          'absolute inset-0 bg-gradient-to-t',
                          isReady
                            ? 'from-[#0d0e11] via-[#0d0e11]/30 to-transparent'
                            : 'from-[#0b0c0e] via-[#0b0c0e]/70 to-[#0b0c0e]/45',
                        ].join(' ')}
                      />
                    </>
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.035),rgba(7,8,10,0.92))]">
                      <span
                        className="font-display text-6xl text-[#4b453d] rune-carved select-none"
                        aria-hidden="true"
                      >
                        {book.rune}
                      </span>
                    </div>
                  )}

                  {/* Верхний бейдж статуса */}
                  <div className="absolute left-3.5 right-3.5 top-3 flex items-center justify-between gap-2">
                    <span
                      className={[
                        'inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[10px] tracking-[0.18em] uppercase backdrop-blur-sm',
                        isReady
                          ? 'border-[#c47a44]/65 bg-[#120d0a]/75 text-[#ebb178]'
                          : 'border-white/12 bg-black/60 text-[#867e72]',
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
                      <span className="border border-white/12 bg-black/55 px-2 py-0.5 text-[10px] tracking-[0.14em] text-[#b9afa0] uppercase">
                        {book.version}
                      </span>
                    )}
                  </div>

                  {/* Название прямо на нижней кромке обложки */}
                  <div className="absolute bottom-3 left-4 right-4">
                    <div className="text-[10px] tracking-[0.16em] text-[#b5a998] uppercase">
                      {book.genre}
                    </div>
                    <h2
                      className={[
                        'mt-1 font-display text-2xl tracking-[0.06em] uppercase leading-tight',
                        isReady
                          ? 'text-[#f6efe3] group-hover:text-[#ffd9b5]'
                          : 'text-[#8e8679]',
                      ].join(' ')}
                    >
                      {book.title}
                    </h2>
                  </div>
                </div>

                {/* Описание и низ карточки */}
                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <p
                    className={[
                      'font-serif text-[13.5px] leading-relaxed',
                      isReady ? 'text-[#c2b8a8]' : 'text-[#6e675e]',
                    ].join(' ')}
                  >
                    {book.description}
                  </p>

                  <div className="flex flex-col gap-2 border-t border-white/[0.07] pt-3">
                    {book.meta && (
                      <div
                        className={[
                          'text-[10.5px] tracking-[0.08em]',
                          isReady ? 'text-[#9e9484]' : 'text-[#5b554d]',
                        ].join(' ')}
                      >
                        {book.meta}
                      </div>
                    )}

                    <div className="flex items-center justify-between text-[11px] tracking-[0.16em] uppercase">
                      {isReady ? (
                        <>
                          <span className="text-[#d8894c] group-hover:text-[#f0ae72]">
                            {showSavedPill ? 'Есть сохранение' : 'Начать'}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-[#f2ebe0] transition-transform duration-300 group-hover:translate-x-1">
                            Открыть книгу
                            <ArrowRight className="h-3.5 w-3.5 text-[#d8894c]" />
                          </span>
                        </>
                      ) : (
                        <span className="text-[#5e584f]">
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

      {/* Нижняя строка */}
      <footer className="flex items-end justify-between text-[11px] tracking-[0.12em] text-[#7c7569]">
        <div className="flex items-center gap-4">
          <span>Выберите книгу</span>
          <span className="hidden text-[#4c4740] sm:inline">◆</span>
          <span className="hidden sm:inline">F — полный экран</span>
        </div>
        <span className="uppercase tracking-[0.22em] text-[#7b7164]">ᛉ v1.2 · Story Vault</span>
      </footer>
    </div>
  );
}
