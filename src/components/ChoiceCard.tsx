import { ArrowRight, Lock } from 'lucide-react';
import type { StoryChoice } from '../types/game';
import { audioEngine } from '../engine/audioEngine';
import { StoneButtonCorners } from './Ornaments';

interface ChoiceCardProps {
  choice: StoryChoice;
  shortcutNum?: number;
  glyphs?: string[];
  lockGlyph?: string;
  onSelect: (index: number) => void;
}

const CHOICE_RUNES = ['ᛉ', 'ᚲ', 'ᛃ', 'ᛞ'];

export function ChoiceCard({
  choice,
  shortcutNum,
  glyphs = CHOICE_RUNES,
  lockGlyph = 'ᛇ',
  onSelect,
}: ChoiceCardProps) {
  const locked = Boolean(choice.lockedReason);
  const rune = glyphs[choice.index % glyphs.length];

  return (
    <button
      type="button"
      disabled={locked}
      onMouseEnter={() => !locked && audioEngine.playSfx('hover')}
      onClick={() => {
        if (locked) {
          audioEngine.playSfx('lock');
          return;
        }
        audioEngine.playSfx('turn');
        onSelect(choice.index);
      }}
      className={[
        'group relative flex w-full items-center justify-between gap-4 px-5 py-4 text-left',
        locked
          ? 'cursor-not-allowed stone-choice-locked text-[#666057]'
          : 'stone-choice text-[#ece5d8] hover:pl-6',
      ].join(' ')}
    >
      {!locked && <StoneButtonCorners />}
      {!locked && (
        <span className="absolute left-0 top-1/2 h-0 w-[2px] -translate-y-1/2 bg-[#d8894c] shadow-[0_0_8px_rgba(216,137,76,0.7)] transition-all duration-300 group-hover:h-3/4" />
      )}

      <div className="flex items-start gap-3.5">
        <span
          className={[
            'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border text-[11px] tabular-nums transition-all duration-300',
            locked
              ? 'border-white/8 bg-black/30 text-[#4c4740]'
              : 'border-white/15 bg-black/40 text-[#a59988] group-hover:border-[#c47a44]/65 group-hover:text-[#e29f64] rune-carved',
          ].join(' ')}
        >
          {locked ? <Lock className="h-3 w-3" /> : (shortcutNum ?? rune)}
        </span>

        <div className="flex flex-col">
          <span
            className={[
              'font-serif text-[16px] leading-snug',
              locked ? 'line-through decoration-white/15' : 'group-hover:text-[#faf4ea]',
            ].join(' ')}
          >
            {choice.text}
          </span>
          {locked && (
            <span className="mt-1 flex items-center gap-1.5 text-[11px] tracking-[0.06em] text-[#97745d] octave-locked-reason">
              <span className="rune-carved">{lockGlyph}</span>
              <span>Недоступно: {choice.lockedReason}</span>
            </span>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {!locked && (
          <>
            <span className="hidden text-[12px] text-[#7a6c5d]/45 transition-all duration-300 group-hover:text-[#d89054]/80 sm:inline rune-carved">
              {rune}
            </span>
            <ArrowRight className="h-4 w-4 text-[#787065] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#d89054]" />
          </>
        )}
      </div>
    </button>
  );
}
