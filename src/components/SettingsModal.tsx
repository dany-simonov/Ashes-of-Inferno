import { useState } from 'react';
import { RotateCcw, Sliders, Type, Volume2, Wind, X } from 'lucide-react';
import type {
  ContrastSetting,
  FontFamilySetting,
  GameSettings,
  WidthSetting,
} from '../types/game';
import { DEFAULT_SETTINGS } from '../engine/settingsStore';
import { ASHES_BOOK, type BookConfig } from '../data/books/registry';
import { APP_VERSION } from '../data/version';
import { audioEngine } from '../engine/audioEngine';
import { CornerFlourishes, StoneButtonCorners } from './Ornaments';

interface SettingsModalProps {
  open: boolean;
  book?: BookConfig;
  settings: GameSettings;
  onChange: (next: GameSettings) => void;
  onClearSaves: () => void;
  onClose: () => void;
}

type SettingsTab = 'reading' | 'audio' | 'atmosphere';

export function SettingsModal({
  open,
  book = ASHES_BOOK,
  settings,
  onChange,
  onClearSaves,
  onClose,
}: SettingsModalProps) {
  const [tab, setTab] = useState<SettingsTab>('reading');
  const [confirmReset, setConfirmReset] = useState(false);

  if (!open) return null;
  const tone = book.theme === 'octave' || book.theme === 'nav' || book.theme === 'cobalt' ? 'brass' : 'ember';
  const accentText =
    book.theme === 'octave'
      ? 'text-[#c9b27a]'
      : book.theme === 'nav'
        ? 'text-[#c9a66b]'
        : book.theme === 'cobalt'
          ? 'text-[#8fa6ba]'
          : 'text-[#c47a44]';

  const update = <K extends keyof GameSettings>(key: K, value: GameSettings[K]) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md animate-fade-panel"
      onClick={onClose}
    >
      <div
        className="stone-panel-solid relative flex max-h-[88vh] w-full max-w-[720px] flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <CornerFlourishes size="md" tone={tone} />
        {/* Заголовок */}
        <div className="flex items-center justify-between border-b border-white/10 px-9 py-5">
          <div className="flex items-center gap-3">
            <Sliders className={`h-4 w-4 ${accentText}`} />
            <h2 className="font-display text-2xl tracking-[0.08em] text-[#f0e9dc] uppercase">
              Настройки
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              onClose();
            }}
            className="stone-btn-ghost p-1.5 text-[#a9a092] hover:text-[#f0e9dc]"
            aria-label="Закрыть настройки"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Вкладки — резные каменные ярлыки */}
        <div className="flex gap-1.5 border-b border-white/10 px-7 pt-3">
          {(
            [
              { id: 'reading', label: 'Чтение и текст', icon: <Type className="h-3.5 w-3.5" /> },
              { id: 'audio', label: 'Звук', icon: <Volume2 className="h-3.5 w-3.5" /> },
              { id: 'atmosphere', label: 'Атмосфера и данные', icon: <Wind className="h-3.5 w-3.5" /> },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                audioEngine.playSfx('hover');
                setTab(item.id);
              }}
              className={[
                'stone-tab relative flex items-center gap-2 px-4 py-2.5 text-[11.5px] tracking-[0.12em] uppercase',
                tab === item.id ? 'stone-tab-active' : 'text-[#877f72]',
              ].join(' ')}
            >
              {item.icon}
              <span>{item.label}</span>
              {tab === item.id && (
                <span className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#c47a44]" />
              )}
            </button>
          ))}
        </div>

        {/* Контент */}
        <div className="custom-scroll flex-1 space-y-6 overflow-y-auto px-7 py-6">
          {tab === 'reading' && (
            <>
              {/* Живой предпросмотр — утопленная скрижаль */}
              <div className="stone-inset p-5">
                <div className="mb-2 flex items-center justify-between text-[10px] tracking-[0.22em] text-[#837b6e] uppercase">
                  <span>Предпросмотр страницы</span>
                  <span className={`${accentText}/75`}>{book.labels.dividerRunes.state} {book.labels.dividerRunes.narrative}</span>
                </div>
                <p
                  className="transition-all duration-150"
                  style={{
                    fontFamily: settings.fontFamily === 'serif' ? 'var(--font-serif)' : 'var(--font-sans)',
                    fontSize: `${settings.fontSize}px`,
                    lineHeight: settings.lineHeight,
                    color:
                      settings.contrast === 'high'
                        ? '#f4efe6'
                        : settings.contrast === 'sepia'
                          ? '#dfd0b6'
                          : '#e7e0d3',
                  }}
                >
                  {book.labels.settingsSampleText}
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <div className="mb-2.5 flex justify-between text-[12px] text-[#b4ab9d]">
                    <span>Размер шрифта</span>
                    <span className="tabular-nums text-[#c47a44]">{settings.fontSize} px</span>
                  </div>
                  <input
                    type="range"
                    min={16}
                    max={24}
                    step={1}
                    value={settings.fontSize}
                    onChange={(e) => update('fontSize', Number(e.target.value))}
                    className="ember-slider"
                  />
                </div>

                <div>
                  <div className="mb-2.5 flex justify-between text-[12px] text-[#b4ab9d]">
                    <span>Межстрочный интервал</span>
                    <span className="tabular-nums text-[#c47a44]">{settings.lineHeight.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min={1.55}
                    max={1.95}
                    step={0.05}
                    value={settings.lineHeight}
                    onChange={(e) => update('lineHeight', Number(e.target.value))}
                    className="ember-slider"
                  />
                </div>
              </div>

              {/* Выбор шрифта */}
              <div>
                <div className="mb-2.5 text-[12px] text-[#b4ab9d]">Гарнитура текста</div>
                <div className="grid grid-cols-2 gap-2.5">
                  {(
                    [
                      { id: 'serif', label: 'Книжная антиква', sample: 'Lora · для долгого чтения' },
                      { id: 'sans', label: 'Строгий гротеск', sample: 'Inter · ровная геометрия' },
                    ] as { id: FontFamilySetting; label: string; sample: string }[]
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => {
                        audioEngine.playSfx('click');
                        update('fontFamily', f.id);
                      }}
                      className={[
                        'stone-option px-4 py-3 text-left',
                        settings.fontFamily === f.id
                          ? 'stone-option-active text-[#f4ece0]'
                          : 'text-[#a39a8c]',
                      ].join(' ')}
                    >
                      <div className="text-[13px] font-medium">{f.label}</div>
                      <div className="mt-0.5 text-[11px] text-[#857d71]">{f.sample}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Оттенок бумаги */}
              <div>
                <div className="mb-2.5 text-[12px] text-[#b4ab9d]">Оттенок и контраст</div>
                <div className="grid grid-cols-3 gap-2.5">
                  {(
                    [
                      { id: 'obsidian', label: 'Обсидиан', desc: 'Мягкая кость' },
                      { id: 'sepia', label: 'Тёплый пепел', desc: 'Бумага у огня' },
                      { id: 'high', label: 'Чёткий', desc: 'Высокий контраст' },
                    ] as { id: ContrastSetting; label: string; desc: string }[]
                  ).map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        audioEngine.playSfx('click');
                        update('contrast', c.id);
                      }}
                      className={[
                        'stone-option px-3 py-2.5 text-left',
                        settings.contrast === c.id
                          ? 'stone-option-active text-[#f4ece0]'
                          : 'text-[#a39a8c]',
                      ].join(' ')}
                    >
                      <div className="text-[13px]">{c.label}</div>
                      <div className="mt-0.5 text-[10px] text-[#857d71]">{c.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Ширина полосы */}
              <div>
                <div className="mb-2.5 text-[12px] text-[#b4ab9d]">Ширина книжной полосы</div>
                <div className="grid grid-cols-3 gap-2.5">
                  {(
                    [
                      { id: 'narrow', label: 'Узкая (58 зн.)' },
                      { id: 'standard', label: 'Книжная (68 зн.)' },
                      { id: 'wide', label: 'Широкая (78 зн.)' },
                    ] as { id: WidthSetting; label: string }[]
                  ).map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => {
                        audioEngine.playSfx('click');
                        update('readingWidth', w.id);
                      }}
                      className={[
                        'stone-option px-3 py-2.5 text-center text-[12px]',
                        settings.readingWidth === w.id
                          ? 'stone-option-active text-[#f4ece0]'
                          : 'text-[#a39a8c]',
                      ].join(' ')}
                    >
                      {w.label}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {tab === 'audio' && (
            <div className="space-y-7 py-2">
              <div>
                <div className="mb-2.5 flex justify-between text-[13px] text-[#cbc3b5]">
                  <span>Громкость музыки</span>
                  <span className="tabular-nums text-[#c47a44]">
                    {Math.round(settings.musicVolume * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={settings.musicVolume}
                  onChange={(e) => update('musicVolume', Number(e.target.value))}
                  className="ember-slider"
                />
                <p className="mt-2 text-[11px] text-[#7c756a]">
                  Фоновые темы плавно перетекают друг в друга при смене локации.
                </p>
              </div>

              <div>
                <div className="mb-2.5 flex justify-between text-[13px] text-[#cbc3b5]">
                  <span>Отзвуки интерфейса</span>
                  <span className="tabular-nums text-[#c47a44]">
                    {Math.round(settings.sfxVolume * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={settings.sfxVolume}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    update('sfxVolume', v);
                  }}
                  onMouseUp={() => audioEngine.playSfx('click')}
                  className="ember-slider"
                />
                <p className="mt-2 text-[11px] text-[#7c756a]">
                  Тихий шорох кнопок, перелистывания, закрытых развилок и проявления рун.
                </p>
              </div>
            </div>
          )}

          {tab === 'atmosphere' && (
            <div className="space-y-4">
              {(
                [
                  {
                    key: 'particlesEnabled',
                    title: book.labels.particlesLabel,
                    desc: book.labels.particlesDesc,
                  },
                  {
                    key: 'bgMotionEnabled',
                    title: 'Дыхание фона',
                    desc: 'Очень плавное приближение и сдвиг заднего плана.',
                  },
                  {
                    key: 'textRevealEnabled',
                    title: 'Плавное проявление абзацев',
                    desc: 'Абзацы мягко выходят из темноты при смене страницы.',
                  },
                ] as const
              ).map((toggle) => {
                const active = settings[toggle.key];
                return (
                  <button
                    key={toggle.key}
                    type="button"
                    onClick={() => {
                      audioEngine.playSfx('click');
                      update(toggle.key, !active);
                    }}
                    className={[
                      'stone-option flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left',
                      active ? 'stone-option-active' : '',
                    ].join(' ')}
                  >
                    <div>
                      <div className="text-[13px] text-[#f0e9dc]">{toggle.title}</div>
                      <div className="mt-0.5 text-[11px] text-[#8d8477]">{toggle.desc}</div>
                    </div>
                    <span
                      className={[
                        'relative flex h-6 w-11 shrink-0 items-center border transition-colors',
                        active
                          ? 'border-[#d48646]/80 bg-[#2a1a10] shadow-[inset_0_0_10px_rgba(212,134,70,0.3)]'
                          : 'border-white/15 bg-black/60 shadow-[inset_0_2px_4px_rgba(0,0,0,0.8)]',
                      ].join(' ')}
                    >
                      <span
                        className={[
                          'h-4 w-4 border transition-all',
                          active
                            ? 'translate-x-5.5 border-[#f4d0aa] bg-[#d88848] shadow-[0_0_8px_rgba(216,136,72,0.75)]'
                            : 'translate-x-1 border-white/15 bg-[#5d564d]',
                        ].join(' ')}
                      />
                    </span>
                  </button>
                );
              })}

              <div className="mt-6 border-t border-white/8 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-[13px] text-[#d9d0c1]">Сбросить все сохранения</div>
                    <div className="mt-0.5 text-[11px] text-[#7e776c]">
                      {book.labels.clearSavesDesc}
                    </div>
                  </div>
                  {!confirmReset ? (
                    <button
                      type="button"
                      onClick={() => {
                        audioEngine.playSfx('click');
                        setConfirmReset(true);
                      }}
                      className="stone-btn-danger px-4 py-2 text-[11px] tracking-[0.12em] text-[#e09595] uppercase"
                    >
                      Очистить
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onClearSaves();
                          setConfirmReset(false);
                          audioEngine.playSfx('lock');
                        }}
                        className="stone-btn-danger px-4 py-2 text-[11px] tracking-[0.12em] text-[#fae0e0] uppercase"
                      >
                        Точно удалить
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="stone-btn-ghost px-3.5 py-2 text-[11px] text-[#b4ab9d]"
                      >
                        Отмена
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Нижняя панель */}
        <div className="flex items-center justify-between border-t border-white/8 bg-black/25 px-7 py-4">
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => {
                audioEngine.playSfx('click');
                onChange({ ...DEFAULT_SETTINGS });
              }}
              className="stone-btn-ghost flex items-center gap-2 px-3.5 py-2 text-[11px] tracking-[0.12em] text-[#a9a092] uppercase hover:text-[#f0e9dc]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>По умолчанию</span>
            </button>
            <span className="text-[11px] tracking-[0.12em] text-[#7b7164] tabular-nums">
              {APP_VERSION}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              onClose();
            }}
            className="group stone-btn-primary px-6 py-2 font-display text-[14px] tracking-[0.18em] text-[#f4ece0] uppercase"
          >
            <StoneButtonCorners active />
            Готово
          </button>
        </div>
      </div>
    </div>
  );
}
