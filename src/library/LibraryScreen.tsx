import {
  ArrowUpRight,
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
    <div className="vault-theme relative z-20 flex h-full w-full flex-col justify-between px-7 py-6 md:px-14 md:py-8 lg:px-20 lg:py-10">
      {/* Сдержанное затемнение фона, без глянца и цветных пятен */}
      <div className="vault-scrim pointer-events-none fixed inset-0 -z-10" aria-hidden="true" />

      {/* Верхняя полоса: слева минимальный логотип-монограмма, справа управление */}
      <header className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 flex-col items-center justify-center border border-[#d6be96]/45 bg-[#0e1116]/75 leading-none text-[#e7d4b3]">
            <span className="font-display text-[11px] font-semibold tracking-[0.06em]">S</span>
            <span className="font-display text-[11px] font-semibold tracking-[0.06em] -mt-0.5 text-[#a9987c]">V</span>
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
      <main className="custom-scroll my-auto flex max-h-[calc(100vh-146px)] w-full flex-col justify-center overflow-y-auto py-4">
        <div className="mx-auto w-full max-w-[1200px]">
          <div className="mb-8 flex flex-col items-start justify-between gap-5 border-b border-white/[0.12] pb-6 md:flex-row md:items-end">
            <div>
              <h1
                className="flex flex-col font-display font-medium uppercase leading-[0.88] tracking-[0.1em] text-[#f2f0ec]"
                style={{ textShadow: '0 4px 28px rgba(0,0,0,0.65)' }}
              >
                <span className="text-[48px] sm:text-[64px] lg:text-[76px]">Story</span>
                <span className="pl-[2px] text-[48px] text-[#d6be96] sm:text-[64px] lg:text-[76px]">
                  Vault
                </span>
              </h1>
            </div>

            <p className="max-w-[380px] font-serif text-[14.5px] leading-relaxed text-[#bcc3ce] md:text-right">
              Общая полка интерактивных книг. Выбирай историю, сохраняй свои решения и возвращайся к любым главам.
            </p>
          </div>

          {/* Редакционная полка книг — строгие прямые переплёты без ИИ-глянца */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {LIBRARY_BOOKS.map((book) => {
              const isReady = book.status === 'ready';
              const coverSrc = book.coverBgKey
                ? manifest.places[book.coverBgKey] ??
                  (book.id === 'ashes-of-inferno' ? manifest.places.menu_hero : undefined)
                : undefined;
              const showSaved = book.id === 'ashes-of-inferno' && hasAshesSave;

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
                          className={[
                            'h-full w-full object-cover transition duration-700',
                            isReady
                              ? 'opacity-92 group-hover:scale-[1.03] group-hover:opacity-100'
                              : 'opacity-45 grayscale-[0.55]',
                          ].join(' ')}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1015]/85 via-[#0d1015]/15 to-transparent" />
                      </>
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#0e1116]">
                        <span className="font-display text-4xl tracking-[0.2em] text-[#3a404b]">
                          {book.indexLabel}
                        </span>
                      </div>
                    )}

                    {/* Номер издания и статус без пухлых пилюль */}
                    <div className="absolute left-3.5 right-3.5 top-3 flex items-center justify-between text-[10px] tracking-[0.18em] uppercase">
                      <span className="bg-black/55 px-2 py-0.5 text-[#d7dbe3] backdrop-blur-sm">
                        № {book.indexLabel}
                      </span>

                      <span
                        className={[
                          'inline-flex items-center gap-1.5 px-2 py-0.5 backdrop-blur-sm',
                          isReady
                            ? 'bg-[#d6be96]/90 font-medium text-[#14110c]'
                            : 'bg-black/60 text-[#9aa3b0]',
                        ].join(' ')}
                      >
                        {!isReady && <Lock className="h-2.5 w-2.5" />}
                        {book.statusLabel}
                      </span>
                    </div>

                    {book.version && (
                      <span className="absolute bottom-2.5 right-3 text-[10px] tracking-[0.14em] text-[#e5ddd0]/85 uppercase">
                        {book.version}
                      </span>
                    )}
                  </div>

                  {/* Текстовый блок издания */}
                  <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                    <div>
                      <div className="text-[10.5px] tracking-[0.16em] text-[#a39a8c] uppercase">
                        {book.genre}
                      </div>
                      <h2
                        className={[
                          'mt-1.5 font-display text-[26px] font-medium uppercase leading-[1.08] tracking-[0.04em]',
                          isReady
                            ? 'text-[#f3f1ed] group-hover:text-[#ebd7b5]'
                            : 'text-[#9ea6b2]',
                        ].join(' ')}
                      >
                        {book.title}
                      </h2>
                      <p
                        className={[
                          'mt-2.5 font-serif text-[13.5px] leading-relaxed',
                          isReady ? 'text-[#c3cad4]' : 'text-[#7c8491]',
                        ].join(' ')}
                      >
                        {book.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-white/[0.09] pt-3 text-[11px] tracking-[0.08em]">
                      <div className="flex items-center gap-3 text-[#9da6b3]">
                        {book.meta && <span>{book.meta}</span>}
                        {book.readTime && (
                          <span className="inline-flex items-center gap-1 text-[#c9b796]">
                            <Clock className="h-3 w-3" />
                            {book.readTime}
                          </span>
                        )}
                      </div>

                      {isReady && (
                        <span className="inline-flex shrink-0 items-center gap-1 text-[10.5px] font-medium tracking-[0.16em] text-[#e7d4b3] uppercase">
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
      </main>

      {/* Нижняя строка */}
      <footer className="flex items-end justify-between text-[10.5px] tracking-[0.14em] text-[#848d9b] uppercase">
        <span>F — полный экран</span>
        <span>Story Vault · v1.4</span>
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
