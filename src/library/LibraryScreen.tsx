import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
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
  savedBookIds: Record<string, boolean>;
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
  savedBookIds,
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
  const railRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ active: boolean; startX: number; scrollLeft: number; moved: boolean }>({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateEdges = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateEdges();
    const el = railRef.current;
    if (!el) return;
    const onResize = () => updateEdges();
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && el.scrollWidth > el.clientWidth + 4) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('resize', onResize);
    return () => {
      el.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);
    };
  }, [updateEdges]);

  const scrollByCard = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    audioEngine.playSfx('hover');
    el.scrollBy({ left: dir * 344, behavior: 'smooth' });
  };

  return (
    <div className="vault-theme relative z-20 flex h-full w-full flex-col justify-between px-7 py-4 md:px-12 md:py-6 lg:px-16 lg:py-7">
      {/* Сдержанное затемнение фона, без глянца и цветных пятен */}
      <div className="vault-scrim pointer-events-none fixed inset-0 -z-10" aria-hidden="true" />

      {/* Верхняя полоса: чистая монограмма SV без рамки + управление */}
      <header className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="flex flex-col items-center leading-[0.82] text-[#e7d4b3] select-none">
            <span className="font-display text-[17px] font-semibold tracking-[0.06em]">S</span>
            <span className="font-display text-[17px] font-semibold tracking-[0.06em] text-[#b8a586]">V</span>
          </div>
          <span className="hidden text-[11px] tracking-[0.22em] text-[#a7b0bd] uppercase sm:inline">
            Библиотека историй
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              onToggleFullscreen();
            }}
            className="vault-ctrl flex items-center gap-2 px-3 py-1.5 text-[11px] tracking-[0.12em] text-[#c7cfdb] uppercase"
            title={isFullscreen ? 'Выйти из полноэкранного режима (F)' : 'Открыть во весь экран (F)'}
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5 text-[#d6be96]" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5 text-[#98a2b0]" />
            )}
            <span className="hidden md:inline">{isFullscreen ? 'Окно' : 'Весь экран'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              onToggleMute();
            }}
            className="vault-ctrl flex items-center gap-2 px-3 py-1.5 text-[11px] tracking-[0.12em] text-[#c7cfdb] uppercase"
            title={muted ? 'Включить звук' : 'Выключить звук'}
          >
            {muted ? (
              <VolumeX className="h-3.5 w-3.5 text-[#7f8794]" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-[#d6be96]" />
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
              'vault-ctrl flex items-center gap-2 px-3 py-1.5 text-[11px] tracking-[0.12em] uppercase',
              settingsOpen ? 'border-[#d6be96]/70 text-[#f2e2c6]' : 'text-[#c7cfdb]',
            ].join(' ')}
            title="Настройки меню"
            aria-label="Настройки меню"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#d6be96]" />
            <span className="hidden sm:inline">Настройки</span>
          </button>
        </div>
      </header>

      {/* Центр: типографический двухстрочный логотип слева + полка изданий */}
      <main className="my-auto flex max-h-[calc(100vh-116px)] w-full flex-col justify-center overflow-y-auto overflow-x-clip py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="mb-5 flex flex-col items-start justify-between gap-4 border-b border-white/[0.12] pb-4 md:flex-row md:items-end max-[780px]:mb-3 max-[780px]:pb-3">
            <div>
              <h1
                className="flex flex-col pl-0.5 font-display font-medium uppercase leading-[0.88] tracking-[0.1em] text-[#f2f0ec]"
                style={{ textShadow: '0 4px 28px rgba(0,0,0,0.65)' }}
              >
                <span className="text-[40px] sm:text-[52px] lg:text-[64px]">Story</span>
                <span className="pl-[2px] text-[40px] text-[#d6be96] sm:text-[52px] lg:text-[64px]">
                  Vault
                </span>
              </h1>
            </div>

            <p className="max-w-[500px] font-serif text-[14.5px] leading-relaxed text-[#bcc3ce] md:text-right">
              Общая полка интерактивных книг. Выбирай историю,
              <br className="hidden md:inline" /> сохраняй решения и возвращайся к любым главам.
            </p>
          </div>

          {/* Горизонтальный слайдер книг: фиксированный комфортный размер карточки */}
          <div className="relative">
            {canPrev && (
              <button
                type="button"
                aria-label="Предыдущие книги"
                onClick={() => scrollByCard(-1)}
                className="vault-ctrl absolute left-2 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-[#e7d4b3] shadow-[0_8px_28px_rgba(0,0,0,0.65)] backdrop-blur-sm md:flex"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}
            {canNext && (
              <button
                type="button"
                aria-label="Следующие книги"
                onClick={() => scrollByCard(1)}
                className="vault-ctrl absolute right-2 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-[#e7d4b3] shadow-[0_8px_28px_rgba(0,0,0,0.65)] backdrop-blur-sm md:flex"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}

            {canPrev && (
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#090b0f]/90 to-transparent" />
            )}
            {canNext && (
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-[#090b0f]/95 to-transparent" />
            )}

            <div
              ref={railRef}
              onScroll={updateEdges}
              onPointerDown={(e) => {
                const el = railRef.current;
                if (!el) return;
                dragRef.current = {
                  active: true,
                  startX: e.clientX,
                  scrollLeft: el.scrollLeft,
                  moved: false,
                };
              }}
              onPointerMove={(e) => {
                const el = railRef.current;
                if (!el || !dragRef.current.active) return;
                const dx = e.clientX - dragRef.current.startX;
                if (Math.abs(dx) > 6) dragRef.current.moved = true;
                el.scrollLeft = dragRef.current.scrollLeft - dx;
              }}
              onPointerUp={() => {
                dragRef.current.active = false;
              }}
              onPointerLeave={() => {
                dragRef.current.active = false;
              }}
              className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 pt-1 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {LIBRARY_BOOKS.map((book) => {
                const isReady = book.status === 'ready';
                const coverSrc = book.coverBgKey
                  ? manifest.places[book.coverBgKey] ??
                    (book.id === 'ashes-of-inferno' ? manifest.places.menu_hero : undefined)
                  : undefined;
                const showSaved = Boolean(savedBookIds[book.id]);

                return (
                  <button
                    key={book.id}
                    type="button"
                    disabled={!isReady}
                    onMouseEnter={() => isReady && audioEngine.playSfx('hover')}
                    onClick={() => {
                      if (!isReady || dragRef.current.moved) return;
                      audioEngine.playSfx('turn');
                      onSelectBook(book);
                    }}
                    className={[
                      'group relative flex w-[285px] shrink-0 snap-start flex-col overflow-hidden text-left transition duration-300 sm:w-[312px] lg:w-[324px]',
                      isReady
                        ? 'vault-folio cursor-pointer hover:-translate-y-1'
                        : 'vault-folio-locked cursor-not-allowed',
                    ].join(' ')}
                  >
                    {/* Обложка издания */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#0b0d11]">
                      {coverSrc ? (
                        <>
                          <img
                            src={coverSrc}
                            alt=""
                            draggable={false}
                            className={[
                              'h-full w-full object-cover transition duration-700',
                              book.id === 'seventh-octave' ? 'octave-cover-art' : '',
                              book.id === 'first-descent' ? 'descent-cover-art' : '',
                              book.id === 'mezh-navi' ? 'nav-cover-art' : '',
                              book.id === 'right-to-sign' ? 'cobalt-cover-art' : '',
                              isReady
                                ? 'opacity-92 group-hover:scale-[1.03] group-hover:opacity-100'
                                : 'opacity-45 grayscale-[0.55]',
                            ].join(' ')}
                          />
                          {book.id === 'seventh-octave' && (
                            <div className="octave-cover-veil pointer-events-none absolute inset-0" />
                          )}
                          {book.id === 'first-descent' && (
                            <div className="descent-cover-veil pointer-events-none absolute inset-0" />
                          )}
                          {book.id === 'mezh-navi' && (
                            <div className="nav-cover-veil pointer-events-none absolute inset-0" />
                          )}
                          {book.id === 'right-to-sign' && (
                            <div className="cobalt-cover-veil pointer-events-none absolute inset-0" />
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1015]/85 via-[#0d1015]/15 to-transparent" />
                        </>
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#0e1116]">
                          <span className="font-display text-4xl tracking-[0.2em] text-[#3a404b]">
                            {book.romanIndex}
                          </span>
                        </div>
                      )}

                      {/* Статус справа без тяжёлой плашки номера слева */}
                      <div className="absolute right-3 top-3">
                        <span
                          className={[
                            'inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[10px] tracking-[0.18em] uppercase backdrop-blur-sm',
                            isReady
                              ? 'bg-[#d6be96]/92 font-medium text-[#14110c]'
                              : 'bg-black/60 text-[#9aa3b0]',
                          ].join(' ')}
                        >
                          {!isReady && <Lock className="h-2.5 w-2.5" />}
                          {book.statusLabel}
                        </span>
                      </div>
                    </div>

                    {/* Текстовый блок издания */}
                    <div className="flex flex-1 flex-col justify-between gap-3 p-4.5">
                      <div>
                        <div className="flex items-center gap-2 text-[10.5px] tracking-[0.16em] text-[#a39a8c] uppercase">
                          <span
                            className={[
                              'font-display text-[12px] font-semibold tracking-[0.12em]',
                              isReady ? 'text-[#d6be96]' : 'text-[#6c7582]',
                            ].join(' ')}
                          >
                            {book.romanIndex}
                          </span>
                          <span className="h-[1px] w-4 bg-current opacity-40" />
                          <span>{book.genre}</span>
                        </div>
                        <h2
                          className={[
                            'mt-1.5 font-display text-[25px] font-medium uppercase leading-[1.08] tracking-[0.04em]',
                            isReady
                              ? 'text-[#f3f1ed] group-hover:text-[#ebd7b5]'
                              : 'text-[#9ea6b2]',
                          ].join(' ')}
                        >
                          {book.title}
                        </h2>
                        <p
                          className={[
                            'mt-2 font-serif text-[13.5px] leading-relaxed',
                            isReady ? 'text-[#c3cad4]' : 'text-[#7c8491]',
                          ].join(' ')}
                        >
                          {book.description}
                        </p>
                      </div>

                      <div className="flex items-end justify-between gap-2 border-t border-white/[0.09] pt-3 text-[10.5px] tracking-[0.06em]">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[#9da6b3]">
                          {book.meta && <span className="whitespace-nowrap">{book.meta}</span>}
                          {book.readTime && (
                            <span className="inline-flex items-center gap-1 whitespace-nowrap text-[#c9b796]">
                              <Clock className="h-3 w-3 shrink-0" />
                              {book.readTime}
                            </span>
                          )}
                        </div>

                        {isReady && (
                          <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[10px] font-medium tracking-[0.14em] text-[#e7d4b3] uppercase">
                            {showSaved ? 'Продолжить' : 'Открыть'}
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      {/* Нижняя строка */}
      <footer className="flex items-end justify-between text-[10.5px] tracking-[0.14em] text-[#848d9b] uppercase">
        <span>F — полный экран</span>
        <span>Story Vault</span>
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
