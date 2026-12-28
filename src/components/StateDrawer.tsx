import { Shield, X } from 'lucide-react';
import {
  BODY_STAGES,
  FACTION_DEFINITIONS,
  RUNE_DEFINITIONS,
  getMindStage,
} from '../data/lore';
import type { StorySceneState } from '../types/game';
import { audioEngine } from '../engine/audioEngine';
import { OrnamentalDivider } from './Ornaments';

interface StateDrawerProps {
  open: boolean;
  scene: StorySceneState | null;
  onClose: () => void;
}

export function StateDrawer({ open, scene, onClose }: StateDrawerProps) {
  if (!open || !scene) return null;

  const bodyInfo = BODY_STAGES[scene.body] ?? BODY_STAGES[4];
  const mindInfo = getMindStage(scene.ashMind);
  const activeRunes = RUNE_DEFINITIONS.filter((r) => scene.runes[r.id]).length;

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
              <Shield className="h-4 w-4 text-[#c47a44]" />
              <h2 className="font-display text-2xl tracking-[0.08em] text-[#f0e9dc] uppercase">
                Состояние
              </h2>
            </div>
            <p className="mt-0.5 text-[11px] tracking-[0.14em] text-[#80796e] uppercase">
              Уровень {scene.levelNum} · {scene.locationName}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              onClose();
            }}
            className="stone-btn-ghost p-1.5 text-[#a9a092] hover:text-[#f0e9dc]"
            aria-label="Закрыть состояние"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="custom-scroll flex-1 space-y-7 overflow-y-auto px-6 py-6">
          {/* Плоть и Пепел */}
          <section className="space-y-4">
            <h3 className="text-[11px] tracking-[0.22em] text-[#8b8477] uppercase">
              Плоть и рассудок
            </h3>

            <div className="stone-inset p-4">
              <div className="flex items-baseline justify-between">
                <span className="text-[13px] tracking-[0.06em] text-[#e7e0d3] uppercase">
                  Плоть
                </span>
                <span className="text-[13px] font-medium" style={{ color: bodyInfo.color }}>
                  {bodyInfo.label}
                </span>
              </div>
              <div className="mt-2.5 grid grid-cols-4 gap-1.5">
                {[1, 2, 3, 4].map((seg) => (
                  <div
                    key={seg}
                    className="h-1.5 transition-all duration-300"
                    style={{
                      backgroundColor:
                        seg <= scene.body ? bodyInfo.color : 'rgba(255,255,255,0.08)',
                    }}
                  />
                ))}
              </div>
              <p className="mt-2 font-serif text-[12px] italic text-[#928a7d]">
                {bodyInfo.hint}
              </p>
            </div>

            <div className="stone-inset p-4">
              <div className="flex items-baseline justify-between">
                <span className="text-[13px] tracking-[0.06em] text-[#e7e0d3] uppercase">
                  Пепел (стойкость)
                </span>
                <span className="tabular-nums text-[13px] text-[#9cb0c0]">
                  {mindInfo.label} · {scene.ashMind}%
                </span>
              </div>
              <div className="mt-2.5 h-1.5 w-full bg-white/[0.08]">
                <div
                  className="h-full bg-gradient-to-r from-[#566b7c] to-[#a7bccd] transition-all duration-500"
                  style={{ width: `${scene.ashMind}%` }}
                />
              </div>
              <p className="mt-2 font-serif text-[12px] italic text-[#928a7d]">
                {mindInfo.hint}
              </p>
            </div>
          </section>

          {/* Клейма */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-[11px] tracking-[0.22em] text-[#8b8477] uppercase">
                Клейма на коже
              </h3>
              <span className="text-[11px] tabular-nums text-[#c47a44]">
                {activeRunes} / {RUNE_DEFINITIONS.length}
              </span>
            </div>

            <div className="space-y-2">
              {RUNE_DEFINITIONS.map((rune) => {
                const active = Boolean(scene.runes[rune.id]);
                return (
                  <div
                    key={rune.id}
                    className={[
                      'flex gap-3.5 p-3 transition',
                      active
                        ? 'stone-option-active border'
                        : 'stone-choice-locked opacity-55',
                    ].join(' ')}
                  >
                    <div
                      className={[
                        'flex h-10 w-10 shrink-0 items-center justify-center border text-xl',
                        active
                          ? 'border-[#c47a44]/65 bg-[#1b1410] text-[#eaac76] rune-glow shadow-[inset_0_0_12px_rgba(196,122,68,0.22)]'
                          : 'border-white/10 text-[#575148] rune-carved',
                      ].join(' ')}
                    >
                      {rune.symbol}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[13px] font-medium text-[#ede6d9]">
                          {active ? rune.name : 'Спящая печать'}
                        </span>
                        <span className="text-[10px] tracking-[0.1em] text-[#837b6f] uppercase">
                          {rune.origin}
                        </span>
                      </div>
                      {active ? (
                        <div className="mt-1 space-y-0.5 text-[11px] leading-snug">
                          <p className="text-[#bfb6a7]">{rune.gift}</p>
                          <p className="text-[#a86a5e]">Цена: {rune.cost}</p>
                        </div>
                      ) : (
                        <p className="mt-1 text-[11px] text-[#666057]">
                          Ещё не выжжена на теле.
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Нити сил */}
          <OrnamentalDivider rune="ᛉ" />
          <section className="space-y-3">
            <h3 className="text-[11px] tracking-[0.22em] text-[#8b8477] uppercase">
              Нити сил
            </h3>
            {(() => {
              const revealed = FACTION_DEFINITIONS.filter(
                (fac) =>
                  (scene.factions[fac.id] ?? 0) !== 0 ||
                  (fac.id === 'korvus' && scene.codexUnlocked.includes('faction_korvus')) ||
                  (fac.id === 'kriptos' && scene.codexUnlocked.includes('place_kriptos'))
              );
              if (revealed.length === 0) {
                return (
                  <div className="stone-inset px-4 py-4 font-serif text-[12.5px] italic text-[#8a8275]">
                    Нити ещё не сплетены. Пока за тобой никто не назвался — встречи и решения проявят чужие интересы.
                  </div>
                );
              }
              return (
                <div className="space-y-2.5">
                  {revealed.map((fac) => {
                    const value = scene.factions[fac.id] ?? 0;
                    return (
                      <div key={fac.id} className="stone-inset px-4 py-3">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-[13px] text-[#e7e0d3]">{fac.name}</span>
                          <span
                            className={[
                              'text-[12px] tabular-nums font-medium',
                              fac.isDebt
                                ? value > 0
                                  ? 'text-[#c47a44]'
                                  : 'text-[#8c8578]'
                                : value > 0
                                  ? 'text-[#9ab09d]'
                                  : value < 0
                                    ? 'text-[#b55e5e]'
                                    : 'text-[#8c8578]',
                            ].join(' ')}
                          >
                            {fac.isDebt ? `Долг: ${value}` : value > 0 ? `+${value}` : `${value}`}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-[#7f786d]">{fac.description}</p>
                      </div>
                    );
                  })}
                </div>
              );
            })()}
          </section>
        </div>
      </aside>
    </div>
  );
}
