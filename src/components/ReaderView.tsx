import { useEffect, useRef } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Flame,
  Home,
  Settings,
  Shield,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type {
  AssetManifest,
  GameSettings,
  StorySceneState,
} from '../types/game';
import { BODY_STAGES, RUNE_DEFINITIONS, getMindStage } from '../data/lore';
import { ChoiceCard } from './ChoiceCard';
import { audioEngine } from '../engine/audioEngine';

interface ReaderViewProps {
  scene: StorySceneState;
  manifest: AssetManifest;
  settings: GameSettings;
  muted: boolean;
  sceneNonce: number;
  onChoose: (index: number) => void;
  onReturnMenu: () => void;
  onOpenSaves: () => void;
  onOpenCodex: () => void;
  onOpenState: () => void;
  onOpenSettings: () => void;
  onToggleMute: () => void;
}

export function ReaderView({
  scene,
  manifest,
  settings,
  muted,
  sceneNonce,
  onChoose,
  onReturnMenu,
  onOpenSaves,
  onOpenCodex,
  onOpenState,
  onOpenSettings,
  onToggleMute,
}: ReaderViewProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [sceneNonce]);

  const widthClass =
    settings.readingWidth === 'narrow'
      ? 'max-w-[580px]'
      : settings.readingWidth === 'wide'
        ? 'max-w-[820px]'
        : 'max-w-[680px]';

  const contrastClass =
    settings.contrast === 'high'
      ? 'theme-high-contrast'
      : settings.contrast === 'sepia'
        ? 'theme-sepia-dark'
        : '';

  const proseStyle: React.CSSProperties = {
    fontFamily: settings.fontFamily === 'serif' ? 'var(--font-serif)' : 'var(--font-sans)',
    fontSize: `${settings.fontSize}px`,
    lineHeight: settings.lineHeight,
  };

  const portrait = scene.portraitKey ? manifest.portraits[scene.portraitKey] : undefined;
  const bodyInfo = BODY_STAGES[scene.body] ?? BODY_STAGES[4];
  const mindInfo = getMindStage(scene.ashMind);
  const unlockedRunes = RUNE_DEFINITIONS.filter((r) => scene.runes[r.id]);

  const singleContinue =
    scene.choices.length === 1 && !scene.choices[0].lockedReason ? scene.choices[0] : null;

  let unlockedCounter = 0;

  return (
    <div className={`relative z-20 flex h-full w-full flex-col ${contrastClass}`}>
      {/* Верхняя тихая панель чтения */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-white/[0.07] bg-[#08090c]/65 px-5 backdrop-blur-md md:px-8">
        <div className="flex min-w-0 items-center gap-4">
          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              onReturnMenu();
            }}
            className="flex items-center gap-2 text-[11px] tracking-[0.16em] text-[#9b9386] uppercase transition hover:text-[#f2ebe0]"
            title="В главное меню (Esc)"
          >
            <Home className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Меню</span>
          </button>

          <span className="h-3.5 w-[1px] bg-white/10" />

          <div className="flex min-w-0 items-center gap-2.5 truncate">
            <span className="text-[10px] tracking-[0.2em] text-[#c47a44] uppercase">
              Ур. {scene.levelNum}
            </span>
            <span className="truncate font-serif text-[13px] text-[#ccc4b6]">
              {scene.locationName}
            </span>
          </div>
        </div>

        {/* Компактные индикаторы справа */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              onOpenState();
            }}
            className="hidden items-center gap-2 border border-white/10 bg-white/[0.025] px-2.5 py-1.5 text-[11px] text-[#b9b0a1] transition hover:border-[#c47a44]/50 hover:text-[#f2ebe0] md:flex"
            title="Состояние и клейма (R)"
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: bodyInfo.color }}
            />
            <span>{bodyInfo.label}</span>
            <span className="text-white/20">·</span>
            <span className="tabular-nums text-[#9eb2c2]">{scene.ashMind}%</span>
            <span className="text-white/20">·</span>
            <span className="text-[#c47a44]">{unlockedRunes.length} рун</span>
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              onOpenState();
            }}
            className="border border-white/10 p-2 text-[#9b9386] transition hover:border-[#c47a44]/50 hover:text-[#f2ebe0] md:hidden"
            title="Состояние"
          >
            <Shield className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              onOpenCodex();
            }}
            className="flex items-center gap-1.5 border border-white/10 px-2.5 py-1.5 text-[11px] tracking-[0.1em] text-[#a9a092] uppercase transition hover:border-[#c47a44]/50 hover:text-[#f2ebe0]"
            title="Кодекс (C)"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Кодекс</span>
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              onOpenSaves();
            }}
            className="border border-white/10 p-2 text-[#9b9386] transition hover:border-[#c47a44]/50 hover:text-[#f2ebe0]"
            title="Сохранения"
          >
            <Bookmark className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              onToggleMute();
            }}
            className="border border-white/10 p-2 text-[#9b9386] transition hover:border-[#c47a44]/50 hover:text-[#f2ebe0]"
            title={muted ? 'Включить музыку' : 'Тишина'}
          >
            {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5 text-[#c47a44]" />}
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              onOpenSettings();
            }}
            className="border border-white/10 p-2 text-[#9b9386] transition hover:border-[#c47a44]/50 hover:text-[#f2ebe0]"
            title="Настройки"
          >
            <Settings className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      {/* Всплывающее уведомление (новая руна / запись) */}
      {scene.toast && (
        <div
          key={`toast-${sceneNonce}`}
          className="pointer-events-none fixed left-1/2 top-20 z-30 -translate-x-1/2 border border-[#c47a44]/55 bg-[#120f0c]/92 px-5 py-2.5 text-[12px] tracking-[0.14em] text-[#f0d9bc] uppercase shadow-[0_12px_40px_rgba(0,0,0,0.75)] backdrop-blur-md animate-fade-rise"
        >
          <span className="mr-2 text-[#c47a44]">ᛟ</span>
          {scene.toast}
        </div>
      )}

      {/* Основное поле чтения — 5 форматов */}
      <main
        ref={scrollRef}
        className="custom-scroll flex-1 overflow-y-auto px-6 py-10 md:px-10 md:py-12"
      >
        <div key={sceneNonce} className={`mx-auto w-full ${settings.textRevealEnabled ? 'animate-fade-rise' : ''}`}>
          {/* === ФОРМАТ 2: ИЛЛЮСТРИРОВАННЫЙ РАЗВОРОТ === */}
          {scene.format === 'spread' && (
            <div className="mx-auto flex min-h-[68vh] max-w-[760px] flex-col items-center justify-center text-center">
              <div className="mb-4 flex items-center gap-3 text-[11px] tracking-[0.32em] text-[#c47a44] uppercase">
                <span className="h-[1px] w-10 bg-[#c47a44]/55" />
                <span>{scene.spreadSubtitle || `Уровень ${scene.levelNum}`}</span>
                <span className="h-[1px] w-10 bg-[#c47a44]/55" />
              </div>

              <h1
                className="font-display text-4xl font-medium tracking-[0.06em] text-[#f3ece0] uppercase sm:text-5xl lg:text-6xl"
                style={{ textShadow: '0 8px 36px rgba(0,0,0,0.9)' }}
              >
                {scene.spreadTitle || scene.chapterTitle}
              </h1>

              <div className="my-7 h-1.5 w-1.5 rotate-45 border border-[#c47a44]/75 bg-[#c47a44]/25" />

              <div className="mx-auto max-w-[580px] space-y-4">
                {scene.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="prose-ink font-serif text-[#dfd7c9]"
                    style={{
                      ...proseStyle,
                      fontSize: `${Math.max(17, settings.fontSize - 1)}px`,
                    }}
                  >
                    {p}
                  </p>
                ))}
              </div>

              {singleContinue && (
                <button
                  type="button"
                  onMouseEnter={() => audioEngine.playSfx('hover')}
                  onClick={() => {
                    audioEngine.playSfx('turn');
                    onChoose(singleContinue.index);
                  }}
                  className="group mt-10 flex items-center gap-3 border border-[#c47a44]/55 bg-[#c47a44]/12 px-8 py-3.5 text-[12px] tracking-[0.2em] text-[#f3ece0] uppercase transition hover:border-[#c47a44] hover:bg-[#c47a44]/22"
                >
                  <span>{singleContinue.text}</span>
                  <ArrowRight className="h-4 w-4 text-[#c47a44] transition-transform group-hover:translate-x-1" />
                </button>
              )}
            </div>
          )}

          {/* === ФОРМАТ 1: ПОЛОСА ЧТЕНИЯ (НАРРАТИВ) === */}
          {scene.format === 'narrative' && (
            <div className={`mx-auto ${widthClass} border border-white/[0.06] bg-[#0a0c0f]/78 px-7 py-9 shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-[6px] sm:px-12 sm:py-12`}>
              <div className="mb-7 flex items-center justify-between text-[10px] tracking-[0.24em] text-[#7a7368] uppercase">
                <span>{scene.chapterTitle}</span>
                <span>Полоса чтения</span>
              </div>

              <div className="space-y-5">
                {scene.paragraphs.map((p, idx) => {
                  const isDialogue = p.startsWith('—') || p.startsWith('- ');
                  return (
                    <p
                      key={idx}
                      className={[
                        'prose-ink text-[#e7e0d3]',
                        idx === 0 && !isDialogue ? 'prose-dropcap' : '',
                        isDialogue ? 'dialogue-line' : '',
                      ].join(' ')}
                      style={proseStyle}
                    >
                      {p}
                    </p>
                  );
                })}
              </div>

              <div className="mt-10 flex items-center justify-between border-t border-white/[0.07] pt-6">
                <span className="text-[10px] tracking-[0.18em] text-[#69635a] uppercase">
                  Пробел / Enter
                </span>

                {singleContinue ? (
                  <button
                    type="button"
                    onMouseEnter={() => audioEngine.playSfx('hover')}
                    onClick={() => {
                      audioEngine.playSfx('turn');
                      onChoose(singleContinue.index);
                    }}
                    className="group flex items-center gap-3 border border-[#c47a44]/45 bg-[#c47a44]/10 px-6 py-2.5 text-[12px] tracking-[0.18em] text-[#f2ebe0] uppercase transition hover:border-[#c47a44]/90 hover:bg-[#c47a44]/20"
                  >
                    <span>{singleContinue.text}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#c47a44] transition-transform group-hover:translate-x-1" />
                  </button>
                ) : (
                  <div className="flex w-full flex-col gap-2.5">
                    {scene.choices.map((c) => {
                      const num = c.lockedReason ? undefined : ++unlockedCounter;
                      return (
                        <ChoiceCard
                          key={c.index}
                          choice={c}
                          shortcutNum={num}
                          onSelect={onChoose}
                        />
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* === ФОРМАТ 4: ДИАЛОГ-ДАВЛЕНИЕ === */}
          {scene.format === 'dialogue' && (
            <div className="mx-auto grid max-w-[960px] gap-6 md:grid-cols-[260px_1fr] lg:grid-cols-[290px_1fr]">
              {/* Портрет в рамке */}
              <div className="flex flex-col border border-white/10 bg-[#0b0d10]/85 p-3 shadow-[0_20px_60px_rgba(0,0,0,0.7)] backdrop-blur-md md:self-start">
                <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/8 bg-[#07080a]">
                  {portrait ? (
                    <img
                      src={portrait.src}
                      alt={portrait.name}
                      className="h-full w-full object-cover object-top saturate-[0.8] contrast-[1.06]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[11px] tracking-[0.2em] text-[#575148] uppercase">
                      Тень
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090a0d] via-transparent to-transparent opacity-80" />
                </div>

                <div className="px-1 pt-3.5 pb-1">
                  <div className="font-display text-2xl tracking-[0.04em] text-[#f2ebe0]">
                    {scene.speaker || portrait?.name || 'Незнакомец'}
                  </div>
                  <div className="text-[10px] tracking-[0.2em] text-[#c47a44]/85 uppercase">
                    {scene.speakerRole || portrait?.role || 'Голос в тумане'}
                  </div>
                </div>
              </div>

              {/* Полоса реплик */}
              <div className="flex flex-col justify-between border border-white/[0.08] bg-[#0a0c0f]/82 px-7 py-8 shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-md sm:px-10 sm:py-10">
                <div>
                  <div className="mb-6 text-[10px] tracking-[0.24em] text-[#7a7368] uppercase">
                    Разговор
                  </div>
                  <div className="space-y-4">
                    {scene.paragraphs.map((p, idx) => {
                      const isDialogue = p.startsWith('—') || p.startsWith('- ');
                      return (
                        <p
                          key={idx}
                          className={[
                            'prose-ink text-[#e7e0d3]',
                            isDialogue ? 'dialogue-line' : '',
                          ].join(' ')}
                          style={proseStyle}
                        >
                          {p}
                        </p>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-9 border-t border-white/[0.07] pt-6">
                  {singleContinue ? (
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onMouseEnter={() => audioEngine.playSfx('hover')}
                        onClick={() => {
                          audioEngine.playSfx('turn');
                          onChoose(singleContinue.index);
                        }}
                        className="group flex items-center gap-3 border border-[#c47a44]/45 bg-[#c47a44]/10 px-6 py-2.5 text-[12px] tracking-[0.18em] text-[#f2ebe0] uppercase transition hover:border-[#c47a44]/90 hover:bg-[#c47a44]/20"
                      >
                        <span>{singleContinue.text}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#c47a44] transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-2.5">
                      {scene.choices.map((c) => {
                        const num = c.lockedReason ? undefined : ++unlockedCounter;
                        return (
                          <ChoiceCard
                            key={c.index}
                            choice={c}
                            shortcutNum={num}
                            onSelect={onChoose}
                          />
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* === ФОРМАТ 3: РАЗВИЛКА (ТЯЖЁЛЫЙ ВЫБОР) === */}
          {scene.format === 'choice' && (
            <div className={`mx-auto ${widthClass} space-y-6`}>
              <div className="border border-white/[0.08] bg-[#0a0c0f]/82 px-7 py-8 shadow-[0_24px_80px_rgba(0,0,0,0.7)] backdrop-blur-md sm:px-11 sm:py-10">
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {portrait && (
                      <img
                        src={portrait.src}
                        alt={portrait.name}
                        className="h-10 w-10 border border-[#c47a44]/40 object-cover object-top"
                      />
                    )}
                    <div>
                      <div className="text-[10px] tracking-[0.24em] text-[#c47a44] uppercase">
                        Переломный выбор
                      </div>
                      {scene.speaker && (
                        <div className="font-display text-lg leading-tight text-[#ede6d9]">
                          {scene.speaker}
                        </div>
                      )}
                    </div>
                  </div>
                  <span className="text-[10px] tracking-[0.18em] text-[#6d665c] uppercase">
                    Клавиши 1–{scene.choices.filter((c) => !c.lockedReason).length}
                  </span>
                </div>

                <div className="space-y-4">
                  {scene.paragraphs.map((p, idx) => {
                    const isDialogue = p.startsWith('—') || p.startsWith('- ');
                    return (
                      <p
                        key={idx}
                        className={[
                          'prose-ink text-[#e7e0d3]',
                          isDialogue ? 'dialogue-line' : '',
                        ].join(' ')}
                        style={proseStyle}
                      >
                        {p}
                      </p>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5">
                {scene.choices.map((c) => {
                  const num = c.lockedReason ? undefined : ++unlockedCounter;
                  return (
                    <ChoiceCard
                      key={c.index}
                      choice={c}
                      shortcutNum={num}
                      onSelect={onChoose}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {/* === ФОРМАТ 5: ТИХАЯ СТОЯНКА === */}
          {scene.format === 'camp' && (
            <div className="mx-auto max-w-[820px] space-y-6">
              <div className="border border-[#c47a44]/25 bg-[#0c0d10]/86 px-7 py-8 shadow-[0_24px_80px_rgba(0,0,0,0.72)] backdrop-blur-md sm:px-11 sm:py-10">
                <div className="mb-5 flex items-center gap-2.5 text-[11px] tracking-[0.26em] text-[#c47a44] uppercase">
                  <Flame className="h-4 w-4" />
                  <span>Тихая стоянка · {scene.locationName}</span>
                </div>

                <div className="space-y-4">
                  {scene.paragraphs.map((p, idx) => (
                    <p key={idx} className="prose-ink text-[#e5ddd0]" style={proseStyle}>
                      {p}
                    </p>
                  ))}
                </div>

                {/* Быстрая сводка состояния у костра */}
                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playSfx('click');
                      onOpenState();
                    }}
                    className="border border-white/10 bg-white/[0.025] p-3.5 text-left transition hover:border-[#c47a44]/50"
                  >
                    <div className="text-[10px] tracking-[0.18em] text-[#837b6f] uppercase">
                      Плоть
                    </div>
                    <div className="mt-1 text-[15px] font-medium" style={{ color: bodyInfo.color }}>
                      {bodyInfo.label}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playSfx('click');
                      onOpenState();
                    }}
                    className="border border-white/10 bg-white/[0.025] p-3.5 text-left transition hover:border-[#c47a44]/50"
                  >
                    <div className="text-[10px] tracking-[0.18em] text-[#837b6f] uppercase">
                      Пепел
                    </div>
                    <div className="mt-1 tabular-nums text-[15px] text-[#9eb2c2]">
                      {mindInfo.label} · {scene.ashMind}%
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playSfx('click');
                      onOpenCodex();
                    }}
                    className="border border-white/10 bg-white/[0.025] p-3.5 text-left transition hover:border-[#c47a44]/50"
                  >
                    <div className="text-[10px] tracking-[0.18em] text-[#837b6f] uppercase">
                      Кодекс и руны
                    </div>
                    <div className="mt-1 text-[15px] text-[#d6a373]">
                      {scene.codexUnlocked.length} зап. · {unlockedRunes.length} рун
                    </div>
                  </button>
                </div>
              </div>

              <div className="space-y-2.5">
                {scene.choices.map((c) => {
                  const num = c.lockedReason ? undefined : ++unlockedCounter;
                  return (
                    <ChoiceCard
                      key={c.index}
                      choice={c}
                      shortcutNum={num}
                      onSelect={onChoose}
                    />
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
