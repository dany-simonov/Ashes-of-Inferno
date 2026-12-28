import { ArrowRight, Lock } from 'lucide-react';
import type { StoryChoice } from '../types/game';
import { audioEngine } from '../engine/audioEngine';

interface ChoiceCardProps {
  choice: StoryChoice;
  shortcutNum?: number;
  onSelect: (index: number) => void;
}

export function ChoiceCard({ choice, shortcutNum, onSelect }: ChoiceCardProps) {
  const locked = Boolean(choice.lockedReason);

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
        'group relative flex w-full items-center justify-between gap-4 border px-5 py-4 text-left transition-all duration-300',
        locked
          ? 'cursor-not-allowed border-white/[0.06] bg-[#0a0b0e]/50 text-[#666057]'
          : 'border-white/12 bg-[#0e1014]/75 text-[#ece5d8] hover:border-[#c47a44]/70 hover:bg-[#161311]/90 hover:pl-6',
      ].join(' ')}
    >
      {!locked && (
        <span className="absolute left-0 top-1/2 h-0 w-[2px] -translate-y-1/2 bg-[#c47a44] transition-all duration-300 group-hover:h-3/4" />
      )}

      <div className="flex items-start gap-3.5">
        <span
          className={[
            'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border text-[10px] tabular-nums',
            locked
              ? 'border-white/8 text-[#4c4740]'
              : 'border-white/15 text-[#9c9487] transition group-hover:border-[#c47a44]/65 group-hover:text-[#d8935c]',
          ].join(' ')}
        >
          {locked ? <Lock className="h-2.5 w-2.5" /> : (shortcutNum ?? '•')}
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
            <span className="mt-1 text-[11px] tracking-[0.06em] text-[#8d6d58]">
              Недоступно: {choice.lockedReason}
            </span>
          )}
        </div>
      </div>

      {!locked && (
        <ArrowRight className="h-4 w-4 shrink-0 text-[#6d665c] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#c47a44]" />
      )}
    </button>
  );
}
