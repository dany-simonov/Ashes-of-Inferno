import { useState } from 'react';
import { BookOpen, Lock, X } from 'lucide-react';
import { ASHES_BOOK, type BookConfig } from '../data/books/registry';
import type { CodexEntry } from '../types/game';
import { audioEngine } from '../engine/audioEngine';
import { OrnamentalDivider } from './Ornaments';

interface CodexDrawerProps {
  open: boolean;
  book?: BookConfig;
  unlockedIds: string[];
  onClose: () => void;
}

export function CodexDrawer({
  open,
  book = ASHES_BOOK,
  unlockedIds,
  onClose,
}: CodexDrawerProps) {
  const [cat, setCat] = useState<'all' | CodexEntry['category']>('all');

  if (!open) return null;

  const entries = book.lore.codex;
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
  const categories: { id: 'all' | CodexEntry['category']; label: string }[] = [
    { id: 'all', label: book.labels.categoryLabels.all },
    { id: 'world', label: book.labels.categoryLabels.world },
    { id: 'faction', label: book.labels.categoryLabels.faction },
    { id: 'place', label: book.labels.categoryLabels.place },
    { id: 'rune', label: book.labels.categoryLabels.rune },
  ];

  const unlockedSet = new Set(unlockedIds);
  const filtered = entries.filter((entry) => cat === 'all' || entry.category === cat);
  const unlockedCount = entries.filter((e) => unlockedSet.has(e.id)).length;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm animate-fade-panel"
      onClick={onClose}
    >
      <aside
        className="stone-panel-solid flex h-full w-full max-w-[460px] flex-col border-l border-[#c47a44]/25 shadow-[-25px_0_80px_rgba(0,0,0,0.92)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/8 px-6 py-5">
          <div>
            <div className="flex items-center gap-2.5">
              <BookOpen className={`h-4 w-4 ${accentText}`} />
              <h2 className="font-display text-2xl tracking-[0.08em] text-[#f0e9dc] uppercase">
                Кодекс
              </h2>
            </div>
            <p className="mt-0.5 text-[11px] tracking-[0.14em] text-[#80796e] uppercase">
              Открыто записей: {unlockedCount} / {entries.length}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              onClose();
            }}
            className="stone-btn-ghost p-1.5 text-[#a9a092] hover:text-[#f0e9dc]"
            aria-label="Закрыть кодекс"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 border-b border-white/8 px-6 py-3">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                audioEngine.playSfx('hover');
                setCat(c.id);
              }}
              className={[
                'px-3 py-1 text-[11px] tracking-[0.12em] uppercase transition',
                cat === c.id
                  ? 'stone-btn-primary text-[#f5ede0]'
                  : 'stone-btn-ghost text-[#9a9285] hover:text-[#dfd7c9]',
              ].join(' ')}
            >
              {c.label}
            </button>
          ))}
        </div>

        <OrnamentalDivider rune={book.labels.dividerRunes.codex} tone={tone} className="px-6 pt-3" />

        <div className="custom-scroll flex-1 space-y-4 overflow-y-auto px-6 py-5">
          {filtered.map((entry) => {
            const isUnlocked = unlockedSet.has(entry.id);
            return (
              <article
                key={entry.id}
                className={[
                  'p-4 transition',
                  isUnlocked
                    ? 'stone-inset border-[#c47a44]/20'
                    : 'stone-choice-locked opacity-65',
                ].join(' ')}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl tracking-[0.04em] text-[#eee7da]">
                      {isUnlocked ? entry.title : 'Неизвестная запись'}
                    </h3>
                    <div className={`text-[10px] tracking-[0.18em] ${accentText}/85 uppercase`}>
                      {isUnlocked ? entry.subtitle : book.labels.codexSubtitle}
                    </div>
                  </div>
                  {!isUnlocked && <Lock className="mt-1 h-3.5 w-3.5 shrink-0 text-[#5d574f]" />}
                </div>

                <p className="mt-3 font-serif text-[14px] leading-relaxed text-[#bdb5a7]">
                  {isUnlocked ? entry.body : book.labels.codexLockedText}
                </p>
              </article>
            );
          })}
        </div>
      </aside>
    </div>
  );
}
