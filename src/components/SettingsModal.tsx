import { useState } from 'react';
import { RotateCcw, Sliders, Type, Volume2, Wind, X } from 'lucide-react';
import type {
  ContrastSetting,
  FontFamilySetting,
  GameSettings,
  WidthSetting,
} from '../types/game';
import { DEFAULT_SETTINGS } from '../engine/settingsStore';
import { audioEngine } from '../engine/audioEngine';

interface SettingsModalProps {
  open: boolean;
  settings: GameSettings;
  onChange: (next: GameSettings) => void;
  onClearSaves: () => void;
  onClose: () => void;
}

type SettingsTab = 'reading' | 'audio' | 'atmosphere';

export function SettingsModal({
  open,
  settings,
  onChange,
  onClearSaves,
  onClose,
}: SettingsModalProps) {
  const [tab, setTab] = useState<SettingsTab>('reading');
  const [confirmReset, setConfirmReset] = useState(false);

  if (!open) return null;

  const update = <K extends keyof GameSettings>(key: K, value: GameSettings[K]) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md animate-fade-slow"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[88vh] w-full max-w-[700px] flex-col overflow-hidden border border-white/12 bg-[#0d0f13]/95 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Заголовок */}
        <div className="flex items-center justify-between border-b border-white/8 px-7 py-5">
          <div className="flex items-center gap-3">
            <Sliders className="h-4 w-4 text-[#c47a44]" />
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
            className="p-1.5 text-[#8c8578] transition hover:text-[#f0e9dc]"
            aria-label="Закрыть настройки"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Вкладки */}
        <div className="flex border-b border-white/8 px-7">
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
                'relative flex items-center gap-2 px-4 py-3.5 text-[12px] tracking-[0.12em] uppercase transition',
                tab === item.id ? 'text-[#f2ebe0]' : 'text-[#7f786d] hover:text-[#cbc3b5]',
              ].join(' ')}
            >
              {item.icon}
              <span>{item.label}</span>
              {tab === item.id && (
                <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#c47a44]" />
              )}
            </button>
          ))}
        </div>

        {/* Контент */}
        <div className="custom-scroll flex-1 space-y-6 overflow-y-auto px-7 py-6">
          {tab === 'reading' && (
            <>
              {/* Живой предпросмотр */}
              <div className="border border-white/8 bg-[#08090c] p-5">
                <div className="mb-2 text-[10px] tracking-[0.22em] text-[#7c756a] uppercase">
                  Предпросмотр страницы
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
                  Ногами вперёд сюда не приходят, путник. Здесь сначала теряют всё, что тяжело тащить: имя, долги и привычку жалеть себя.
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
                      onClick={() => update('fontFamily', f.id)}
                      className={[
                        'border px-4 py-3 text-left transition',
                        settings.fontFamily === f.id
                          ? 'border-[#c47a44]/70 bg-[#c47a44]/10 text-[#f2ebe0]'
                          : 'border-white/10 bg-white/[0.02] text-[#9b9488] hover:border-white/25',
                      ].join(' ')}
                    >
                      <div className="text-[13px] font-medium">{f.label}</div>
                      <div className="mt-0.5 text-[11px] text-[#7f786d]">{f.sample}</div>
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
                      onClick={() => update('contrast', c.id)}
                      className={[
                        'border px-3 py-2.5 text-left transition',
                        settings.contrast === c.id
                          ? 'border-[#c47a44]/70 bg-[#c47a44]/10 text-[#f2ebe0]'
                          : 'border-white/10 bg-white/[0.02] text-[#9b9488] hover:border-white/25',
                      ].join(' ')}
                    >
                      <div className="text-[13px]">{c.label}</div>
                      <div className="mt-0.5 text-[10px] text-[#7f786d]">{c.desc}</div>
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
                      onClick={() => update('readingWidth', w.id)}
                      className={[
                        'border px-3 py-2.5 text-center text-[12px] transition',
                        settings.readingWidth === w.id
                          ? 'border-[#c47a44]/70 bg-[#c47a44]/10 text-[#f2ebe0]'
                          : 'border-white/10 bg-white/[0.02] text-[#9b9488] hover:border-white/25',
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
                    title: 'Частицы пепла',
                    desc: 'Медленно поднимающиеся искры и серая зола над иллюстрацией.',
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
                    className="flex w-full items-center justify-between gap-4 border border-white/10 bg-white/[0.02] px-4 py-3.5 text-left transition hover:border-white/25"
                  >
                    <div>
                      <div className="text-[13px] text-[#ece5d8]">{toggle.title}</div>
                      <div className="mt-0.5 text-[11px] text-[#867e72]">{toggle.desc}</div>
                    </div>
                    <span
                      className={[
                        'relative h-5 w-10 shrink-0 border transition-colors',
                        active
                          ? 'border-[#c47a44]/80 bg-[#c47a44]/30'
                          : 'border-white/15 bg-black/40',
                      ].join(' ')}
                    >
                      <span
                        className={[
                          'absolute top-0.5 h-3.5 w-3.5 transition-all',
                          active ? 'left-5 bg-[#d98c52]' : 'left-0.5 bg-[#6e675d]',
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
                      Удалит автосохранение и все три ручных слота из браузера.
                    </div>
                  </div>
                  {!confirmReset ? (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="border border-[#9e3d3d]/45 px-4 py-2 text-[11px] tracking-[0.12em] text-[#cf7d7d] uppercase transition hover:border-[#b54949] hover:bg-[#9e3d3d]/15"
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
                        className="border border-[#b54949] bg-[#9e3d3d]/25 px-3.5 py-2 text-[11px] tracking-[0.12em] text-[#f5d5d5] uppercase"
                      >
                        Точно удалить
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="border border-white/12 px-3 py-2 text-[11px] text-[#9b9488]"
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
          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              onChange({ ...DEFAULT_SETTINGS });
            }}
            className="flex items-center gap-2 text-[11px] tracking-[0.12em] text-[#8a8275] uppercase transition hover:text-[#e7e0d3]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>По умолчанию</span>
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              onClose();
            }}
            className="border border-[#c47a44]/60 bg-[#c47a44]/15 px-5 py-2 text-[12px] tracking-[0.14em] text-[#f2ebe0] uppercase transition hover:bg-[#c47a44]/25"
          >
            Готово
          </button>
        </div>
      </div>
    </div>
  );
}
