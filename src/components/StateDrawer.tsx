import { Shield, X } from 'lucide-react';
import { ASHES_BOOK, type BookConfig } from '../data/books/registry';
import type { StorySceneState } from '../types/game';
import { audioEngine } from '../engine/audioEngine';
import { OrnamentalDivider } from './Ornaments';

interface StateDrawerProps {
  open: boolean;
  book?: BookConfig;
  scene: StorySceneState | null;
  onClose: () => void;
}

export function StateDrawer({ open, book = ASHES_BOOK, scene, onClose }: StateDrawerProps) {
  if (!open || !scene) return null;

  const isOctave = book.theme === 'octave';
  const isDescent = book.theme === 'descent';
  const isNav = book.theme === 'nav';
  const isCobalt = book.theme === 'cobalt';
  const tone = isOctave || isDescent || isNav || isCobalt ? 'brass' : 'ember';
  const accentText = isOctave
    ? 'text-[#c9b27a]'
    : isDescent
      ? 'text-[#d4a259]'
      : isNav
        ? 'text-[#c9a66b]'
        : isCobalt
          ? 'text-[#8fa6ba]'
          : 'text-[#c47a44]';
  const bodyStages = book.lore.bodyStages;
  const runeDefs = book.lore.runes;
  const factionDefs = book.lore.factions;
  const bodyInfo = bodyStages[scene.body] ?? bodyStages[isOctave ? 1 : isDescent || isNav || isCobalt ? 3 : 4];
  const mindInfo = book.lore.getMindStage(scene.ashMind);
  const activeRunes = runeDefs.filter((r) => scene.runes[r.id]).length;
  const taint = scene.extraStats?.taint ?? 0;
  const guilt = scene.extraStats?.guilt ?? 0;
  const treba = scene.extraStats?.treba ?? 0;
  const compromat = scene.extraStats?.compromat ?? 0;
  const bitA = scene.extraStats?.bit_a ?? 0;
  const bitB = scene.extraStats?.bit_b ?? 0;
  const bitC = scene.extraStats?.bit_c ?? 0;
  const bodySegments = isDescent ? [1, 2, 3] : [1, 2, 3, 4];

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
              <Shield className={`h-4 w-4 ${accentText}`} />
              <h2 className="font-display text-2xl tracking-[0.08em] text-[#f0e9dc] uppercase">
                Состояние
              </h2>
            </div>
            <p className="mt-0.5 text-[11px] tracking-[0.14em] text-[#80796e] uppercase">
              {book.labels.levelPrefix} {scene.levelNum} · {scene.locationName}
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
          {/* Основная пара показателей */}
          <section className="space-y-4">
            <h3 className="text-[11px] tracking-[0.22em] text-[#8b8477] uppercase">
              {isOctave
                ? 'Чин и согласие'
                : isDescent
                  ? 'Фонари и масло'
                  : isNav
                    ? 'Доля и граница'
                    : isCobalt
                      ? 'Мандат и стек'
                      : 'Плоть и рассудок'}
            </h3>

            <div className="stone-inset p-4">
              <div className="flex items-baseline justify-between">
                <span className="text-[13px] tracking-[0.06em] text-[#e7e0d3] uppercase">
                  {book.labels.statPrimaryLabel}
                </span>
                <span className="text-[13px] font-medium" style={{ color: bodyInfo.color }}>
                  {bodyInfo.label}
                </span>
              </div>
              <div className={`mt-2.5 grid gap-1.5 ${isDescent ? 'grid-cols-3' : 'grid-cols-4'}`}>
                {bodySegments.map((seg) => (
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
                  {book.labels.statSecondaryLabel}
                </span>
                <span className="tabular-nums text-[13px] text-[#9cb0c0]">
                  {mindInfo.label} · {scene.ashMind}%
                </span>
              </div>
              <div className="mt-2.5 h-1.5 w-full bg-white/[0.08]">
                <div
                  className={
                    isOctave
                      ? 'h-full bg-gradient-to-r from-[#7e8f9e] via-[#c9b27a] to-[#e6ecf2] transition-all duration-500'
                      : isDescent
                        ? 'h-full bg-gradient-to-r from-[#69463c] via-[#c48942] to-[#e6b86a] transition-all duration-500'
                        : isNav
                          ? 'h-full bg-gradient-to-r from-[#384d3f] via-[#c9a66b] to-[#a13d3b] transition-all duration-500'
                          : isCobalt
                            ? 'h-full bg-gradient-to-r from-[#2c3b49] via-[#8fa6ba] to-[#d48f3e] transition-all duration-500'
                            : 'h-full bg-gradient-to-r from-[#566b7c] to-[#a7bccd] transition-all duration-500'
                  }
                  style={{ width: `${scene.ashMind}%` }}
                />
              </div>
              <p className="mt-2 font-serif text-[12px] italic text-[#928a7d]">
                {mindInfo.hint}
              </p>
            </div>

            {isCobalt && (
              <div className="stone-inset space-y-3 p-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-[13px] tracking-[0.06em] text-[#e7e0d3] uppercase">
                    Вектор 2³ и компромат
                  </span>
                  <span className="font-mono text-[13px] tracking-[0.18em] text-[#8fa6ba]">
                    {bitA}{bitB}{bitC} · {compromat}/10
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1.5 font-mono text-[10px] tracking-[0.1em] uppercase">
                  <div className="border border-white/10 bg-black/30 px-2 py-1 text-center text-[#b7c7d4]">
                    A: {bitA === 0 ? 'SLA' : 'Хартия'}
                  </div>
                  <div className="border border-white/10 bg-black/30 px-2 py-1 text-center text-[#b7c7d4]">
                    B: {bitB === 0 ? 'Патч' : 'Дамп'}
                  </div>
                  <div className="border border-white/10 bg-black/30 px-2 py-1 text-center text-[#b7c7d4]">
                    C: {bitC === 0 ? 'Зенит' : 'Космос'}
                  </div>
                </div>
                <p className="font-serif text-[12px] italic text-[#929da8]">
                  {compromat > 0
                    ? 'Собранный компромат в досье Большой Пятёрки. Четыре удара ведут к импичменту.'
                    : 'Реестр пока чист: компромата на твой мандат TIER-1 не зафиксировано.'}
                </p>
              </div>
            )}

            {isNav && (
              <div className="stone-inset p-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-[13px] tracking-[0.06em] text-[#e7e0d3] uppercase">
                    Требный долг
                  </span>
                  <span className="tabular-nums text-[13px] text-[#b85652]">
                    {treba}
                  </span>
                </div>
                <p className="mt-1.5 font-serif text-[12px] italic text-[#928a7d]">
                  {treba > 0
                    ? 'Сорванные или отложенные требы. Духи и предки помнят каждую.'
                    : 'Перед межевым камнем пока чисто — ни одного невыплаченного зарока.'}
                </p>
              </div>
            )}

            {isDescent && (
              <div className="stone-inset p-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-[13px] tracking-[0.06em] text-[#e7e0d3] uppercase">
                    Тяжесть ключа
                  </span>
                  <span className="tabular-nums text-[13px] text-[#d4a259]">
                    {guilt}
                  </span>
                </div>
                <p className="mt-1.5 font-serif text-[12px] italic text-[#928a7d]">
                  {guilt > 0
                    ? 'Цена нарушенных запретов и сделок ради Эвы. Открывает жёсткие ходы, но сдвигает финал.'
                    : 'Замки ещё целы — совесть пока не тянет вниз.'}
                </p>
              </div>
            )}

            {isOctave && (
              <div className="stone-inset p-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-[13px] tracking-[0.06em] text-[#e7e0d3] uppercase">
                    Скверна на руках
                  </span>
                  <span className="tabular-nums text-[13px] text-[#b49494]">
                    {taint}
                  </span>
                </div>
                <p className="mt-1.5 font-serif text-[12px] italic text-[#8e98a6]">
                  {taint > 0
                    ? 'След осквернённого знания. Открывает скрытые строки, но заметен на досмотре.'
                    : 'Руки пока чисты — виден только обычный след железистых чернил.'}
                </p>
              </div>
            )}
          </section>

          {/* Печати / Клейма */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-[11px] tracking-[0.22em] text-[#8b8477] uppercase">
                {book.labels.marksTitle}
              </h3>
              <span className={`text-[11px] tabular-nums ${accentText}`}>
                {activeRunes} / {runeDefs.length}
              </span>
            </div>

            <div className="space-y-2">
              {runeDefs.map((rune) => {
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
                          ? isOctave
                            ? 'border-[#c9b27a]/65 bg-[#151a22] text-[#e3d0a0]'
                            : isDescent
                              ? 'border-[#d4a259]/65 bg-[#16130e] text-[#e6b86a]'
                              : isNav
                                ? 'border-[#a13d3b]/65 bg-[#121613] text-[#d9bd88]'
                                : isCobalt
                                  ? 'border-[#8fa6ba]/65 bg-[#0c1219] text-[#d48f3e]'
                                  : 'border-[#c47a44]/65 bg-[#1b1410] text-[#eaac76] rune-glow shadow-[inset_0_0_12px_rgba(196,122,68,0.22)]'
                          : 'border-white/10 text-[#575148] rune-carved',
                      ].join(' ')}
                    >
                      {rune.symbol}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[13px] font-medium text-[#ede6d9]">
                          {active ? rune.name : isDescent || isNav ? 'Не найдено' : isCobalt ? 'Не активирован' : 'Спящая печать'}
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
                          {book.labels.marksEmptyText}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Нити сил / Обеты */}
          <OrnamentalDivider rune={book.labels.dividerRunes.state} tone={tone} />
          <section className="space-y-3">
            <h3 className="text-[11px] tracking-[0.22em] text-[#8b8477] uppercase">
              {book.labels.factionsSectionLabel}
            </h3>
            {(() => {
              const revealed = factionDefs.filter(
                (fac) =>
                  (scene.factions[fac.id] ?? 0) !== 0 ||
                  (!isOctave &&
                    ((fac.id === 'korvus' && scene.codexUnlocked.includes('faction_korvus')) ||
                      (fac.id === 'kriptos' && scene.codexUnlocked.includes('place_kriptos'))))
              );
              if (revealed.length === 0) {
                return (
                  <div className="stone-inset px-4 py-4 font-serif text-[12.5px] italic text-[#8a8275]">
                    {book.labels.factionsEmptyText}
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
