import { useState } from 'react';
import { BookOpen, Lock, X } from 'lucide-react';
import { CODEX_ENTRIES } from '../data/lore';
import type { CodexEntry } from '../types/game';
import { audioEngine } from '../engine/audioEngine';
import { OrnamentalDivider } from './Ornaments';

interface CodexDrawerProps {
  open: boolean;
  unlockedIds: string[];
  onClose: () => void;
}

const CATEGORIES: { id: 'all' | CodexEntry['category']; label: string }[] = [
  { id: 'all', label: 'Всё' },
  { id: 'world', label: 'Мир' },
  { id: 'faction', label: 'Силы' },
  { id: 'place', label: 'Места' },
  { id: 'rune', label: 'Руны' },
];

export function CodexDrawer({ open, unlockedIds, onClose }: CodexDrawerProps) {
  const [cat, setCat] = useState<'all' | CodexEntry['category']>('all');

  if (!open) return null;

  const unlockedSet = new Set(unlockedIds);
  const filtered = CODEX_ENTRIES.filter((entry) => cat === 'all' || entry.category === cat);
  const unlockedCount = CODEX_ENTRIES.filter((e) => unlockedSet.has(e.id)).length;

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
              <BookOpen className="h-4 w-4 text-[#c47a44]" />
              <h2 className="font-display text-2xl tracking-[0.08em] text-[#f0e9dc] uppercase">
                Кодекс
              </h2>
            </div>
            <p className="mt-0.5 text-[11px] tracking-[0.14em] text-[#80796e] uppercase">
              Открыто записей: {unlockedCount} / {CODEX_ENTRIES.length}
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
          {CATEGORIES.map((c) => (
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

        <OrnamentalDivider rune="ᛞ" className="px-6 pt-3" />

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
                    <div className="text-[10px] tracking-[0.18em] text-[#c47a44]/85 uppercase">
                      {isUnlocked ? entry.subtitle : 'Откроется в пути'}
                    </div>
                  </div>
                  {!isUnlocked && <Lock className="mt-1 h-3.5 w-3.5 shrink-0 text-[#5d574f]" />}
                </div>

                <p className="mt-3 font-serif text-[14px] leading-relaxed text-[#bdb5a7]">
                  {isUnlocked
                    ? entry.body
                    : 'Страница стёрта пеплом. Эта заметка проявится после встречи или выбора в глубине уровней.'}
                </p>
              </article>
            );
          })}
        </div>
      </aside>
    </div>
  );
}
