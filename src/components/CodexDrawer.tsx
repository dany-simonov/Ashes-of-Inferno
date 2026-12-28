import { useState } from 'react';
import { BookOpen, Lock, X } from 'lucide-react';
import { CODEX_ENTRIES } from '../data/lore';
import type { CodexEntry } from '../types/game';
import { audioEngine } from '../engine/audioEngine';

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
      className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-sm animate-fade-slow"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-[460px] flex-col border-l border-white/10 bg-[#0b0d10]/97 shadow-[-25px_0_80px_rgba(0,0,0,0.85)]"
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
            className="p-1.5 text-[#8c8578] transition hover:text-[#f0e9dc]"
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
                'border px-3 py-1 text-[11px] tracking-[0.12em] uppercase transition',
                cat === c.id
                  ? 'border-[#c47a44]/65 bg-[#c47a44]/15 text-[#f2ebe0]'
                  : 'border-white/8 text-[#857e72] hover:border-white/20 hover:text-[#cfc7b9]',
              ].join(' ')}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="custom-scroll flex-1 space-y-4 overflow-y-auto px-6 py-5">
          {filtered.map((entry) => {
            const isUnlocked = unlockedSet.has(entry.id);
            return (
              <article
                key={entry.id}
                className={[
                  'border p-4 transition',
                  isUnlocked
                    ? 'border-white/10 bg-white/[0.025]'
                    : 'border-white/5 bg-black/25 opacity-60',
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
