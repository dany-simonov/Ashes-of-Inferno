import { Compass, X } from 'lucide-react';
import type { AssetManifest } from '../types/game';
import type { ChapterDefinition } from '../data/chapters';
import { ASHES_BOOK, type BookConfig } from '../data/books/registry';
import { audioEngine } from '../engine/audioEngine';
import { CornerFlourishes, StoneButtonCorners } from './Ornaments';

interface ChaptersModalProps {
  open: boolean;
  book?: BookConfig;
  manifest: AssetManifest | null;
  onSelectChapter: (chapter: ChapterDefinition) => void;
  onClose: () => void;
}

export function ChaptersModal({
  open,
  book = ASHES_BOOK,
  manifest,
  onSelectChapter,
  onClose,
}: ChaptersModalProps) {
  if (!open) return null;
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-md animate-fade-panel"
      onClick={onClose}
    >
      <div
        className="stone-panel-solid relative flex max-h-[88vh] w-full max-w-[860px] flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <CornerFlourishes size="md" tone={tone} />

        <div className="flex items-center justify-between border-b border-white/10 px-9 py-5">
          <div className="flex items-center gap-3">
            <Compass className={`h-4 w-4 ${accentText}`} />
            <div>
              <h2 className="font-display text-2xl tracking-[0.08em] text-[#f0e9dc] uppercase">
                Выбор главы
              </h2>
              <p className="mt-0.5 text-[11px] tracking-[0.04em] text-[#8f877b]">
                {book.chapters.length > 1
                  ? `Прыжок к началу любой главы (${book.chapters[0].numeral}–${book.chapters[book.chapters.length - 1].numeral}) с готовым состоянием прошлых решений`
                  : `Доступная глава книги «${book.title}»`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              onClose();
            }}
            className="stone-btn-ghost p-1.5 text-[#a9a092] hover:text-[#f0e9dc]"
            aria-label="Закрыть выбор главы"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="custom-scroll grid flex-1 auto-rows-max grid-cols-1 gap-3.5 overflow-y-auto px-7 py-6 sm:grid-cols-2">
          {book.chapters.map((ch) => {
            const thumb =
              manifest?.places[ch.bgKey] ??
              manifest?.places[book.fallbackBgKey] ??
              './assets/books/ashes-of-inferno/places/ruins_mist.jpg';

            return (
              <button
                key={ch.id}
                type="button"
                onMouseEnter={() => audioEngine.playSfx('hover')}
                onClick={() => {
                  audioEngine.playSfx('turn');
                  onSelectChapter(ch);
                }}
                className="group stone-inset relative flex shrink-0 flex-col overflow-hidden text-left transition duration-300 hover:border-[#c47a44]/55"
              >
                <StoneButtonCorners />

                <div className="relative h-28 w-full shrink-0 overflow-hidden border-b border-white/10 bg-[#07080a]">
                  <img
                    src={thumb}
                    alt=""
                    className="octave-thumb-art h-full w-full object-cover opacity-75 saturate-[0.8] transition duration-500 group-hover:scale-105 group-hover:opacity-90"
                  />
                  <div className="octave-thumb-veil pointer-events-none absolute inset-0" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0e11] via-[#0d0e11]/35 to-transparent" />
                  <div className="absolute left-3.5 top-3 flex items-center gap-2">
                    <span className="border border-[#c47a44]/55 bg-black/65 px-2 py-0.5 text-[10px] tracking-[0.18em] text-[#e4a36a] uppercase">
                      Глава {ch.numeral}
                    </span>
                    <span className="text-[10px] tracking-[0.16em] text-[#b9afa0] uppercase drop-shadow">
                      {ch.levelLabel}
                    </span>
                  </div>
                  <div className="absolute bottom-2.5 left-3.5 right-3.5">
                    <div className="font-display text-lg tracking-[0.06em] text-[#f3ece0] uppercase group-hover:text-[#ffd8b3]">
                      {ch.title}
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-2 p-4">
                  <p className="font-serif text-[13px] italic leading-relaxed text-[#a89e8f]">
                    {ch.teaser}
                  </p>
                  <div className="flex items-center justify-between pt-1 text-[10.5px] tracking-[0.14em] text-[#c47a44]/90 uppercase">
                    <span>{ch.subtitle}</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      Открыть →
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
