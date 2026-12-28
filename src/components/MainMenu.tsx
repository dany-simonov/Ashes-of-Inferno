import { BookOpen, Bookmark, Feather, Settings, Volume2, VolumeX } from 'lucide-react';
import type { SaveSlot } from '../types/game';
import { formatSaveDate } from '../engine/saveStore';
import { audioEngine } from '../engine/audioEngine';

interface MainMenuProps {
  latestSave: SaveSlot | null;
  muted: boolean;
  onToggleMute: () => void;
  onNewGame: () => void;
  onContinue: () => void;
  onOpenSaves: () => void;
  onOpenCodex: () => void;
  onOpenSettings: () => void;
}

interface MenuButtonProps {
  label: string;
  hint?: string;
  primary?: boolean;
  disabled?: boolean;
  icon: React.ReactNode;
  onClick: () => void;
}

function MenuButton({ label, hint, primary, disabled, icon, onClick }: MenuButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onMouseEnter={() => !disabled && audioEngine.playSfx('hover')}
      onClick={() => {
        if (disabled) return;
        audioEngine.playSfx('click');
        onClick();
      }}
      className={[
        'group relative flex w-full max-w-[340px] items-center justify-between gap-4 border px-5 py-3.5 text-left transition-all duration-300',
        disabled
          ? 'cursor-not-allowed border-white/5 bg-white/[0.015] text-[#59534b]'
          : primary
            ? 'border-[#c47a44]/45 bg-[#c47a44]/[0.09] text-[#f3ece0] hover:border-[#c47a44]/85 hover:bg-[#c47a44]/[0.16] hover:pl-6'
            : 'border-white/10 bg-[#0d0f13]/55 text-[#dfd7c9] hover:border-[#c47a44]/50 hover:bg-[#14171c]/80 hover:text-[#f6efe3] hover:pl-6',
      ].join(' ')}
    >
      {/* Скользящая медная метка слева */}
      {!disabled && (
        <span
          className={[
            'absolute left-0 top-1/2 h-0 w-[2px] -translate-y-1/2 bg-[#c47a44] transition-all duration-300 group-hover:h-3/5',
            primary ? 'h-2/5' : '',
          ].join(' ')}
        />
      )}

      <div className="flex flex-col">
        <span
          className={[
            'text-[15px] tracking-[0.06em] uppercase',
            primary ? 'font-medium' : 'font-normal',
          ].join(' ')}
        >
          {label}
        </span>
        {hint && (
          <span className="mt-0.5 text-[11px] tracking-[0.02em] text-[#90887b] group-hover:text-[#b4a894]">
            {hint}
          </span>
        )}
      </div>

      <span
        className={[
          'transition-all duration-300',
          disabled
            ? 'text-[#48433c]'
            : primary
              ? 'text-[#c47a44] group-hover:translate-x-0.5'
              : 'text-[#7f786d] group-hover:translate-x-0.5 group-hover:text-[#c47a44]',
        ].join(' ')}
      >
        {icon}
      </span>
    </button>
  );
}

export function MainMenu({
  latestSave,
  muted,
  onToggleMute,
  onNewGame,
  onContinue,
  onOpenSaves,
  onOpenCodex,
  onOpenSettings,
}: MainMenuProps) {
  return (
    <div className="relative z-20 flex h-full w-full flex-col justify-between px-10 py-10 md:px-16 md:py-12 lg:px-24">
      {/* Верхняя тихая полоса */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 text-[11px] tracking-[0.26em] text-[#958d80] uppercase">
          <span className="inline-block h-[1px] w-7 bg-[#c47a44]/60" />
          <span>Интерактивная книга</span>
        </div>

        <button
          type="button"
          onClick={() => {
            audioEngine.playSfx('click');
            onToggleMute();
          }}
          className="flex items-center gap-2 border border-white/10 bg-[#0d0f13]/60 px-3.5 py-2 text-[11px] tracking-[0.14em] text-[#b4ab9d] uppercase backdrop-blur-sm transition hover:border-[#c47a44]/50 hover:text-[#f0e9dc]"
          title={muted ? 'Включить музыку' : 'Выключить музыку'}
        >
          {muted ? <VolumeX className="h-3.5 w-3.5 text-[#8a8275]" /> : <Volume2 className="h-3.5 w-3.5 text-[#c47a44]" />}
          <span>{muted ? 'Тишина' : 'Звук'}</span>
        </button>
      </div>

      {/* Центральный блок — Заголовок и меню */}
      <div className="my-auto max-w-[540px] animate-fade-rise">
        <div className="mb-3 flex items-center gap-2.5 text-[11px] tracking-[0.32em] text-[#c47a44]/90 uppercase">
          <span>ᛉ</span>
          <span>Три уровня пепла</span>
        </div>

        <h1
          className="font-display text-5xl font-medium tracking-[0.06em] text-[#f2ebe0] uppercase sm:text-6xl lg:text-[76px] lg:leading-[0.98]"
          style={{ textShadow: '0 8px 40px rgba(0, 0, 0, 0.85)' }}
        >
          Пепел
          <br />
          Инферно
        </h1>

        <p className="mt-5 max-w-[400px] font-serif text-[15px] italic leading-relaxed text-[#a8a092]">
          Здесь сначала теряют имя, долги и привычку жалеть себя. Всё остальное остаётся внутри тумана.
        </p>

        {/* Гравированный разделитель */}
        <div className="my-8 flex max-w-[340px] items-center gap-3">
          <span className="h-[1px] flex-1 bg-gradient-to-r from-[#c47a44]/55 to-transparent" />
          <span className="h-1.5 w-1.5 rotate-45 border border-[#c47a44]/70 bg-[#c47a44]/20" />
          <span className="h-[1px] w-16 bg-gradient-to-l from-white/15 to-transparent" />
        </div>

        <nav className="flex flex-col gap-2.5" aria-label="Главное меню">
          {latestSave && (
            <MenuButton
              label="Продолжить"
              hint={`${latestSave.chapterTitle} · ${formatSaveDate(latestSave.timestamp)}`}
              primary
              icon={<BookOpen className="h-4 w-4" />}
              onClick={onContinue}
            />
          )}

          <MenuButton
            label={latestSave ? 'Новая книга' : 'Начать чтение'}
            hint="Технический образец всех 5 форматов"
            primary={!latestSave}
            icon={<Feather className="h-4 w-4" />}
            onClick={onNewGame}
          />

          <MenuButton
            label="Сохранения"
            hint="Автосохранение и 3 слота"
            icon={<Bookmark className="h-4 w-4" />}
            onClick={onOpenSaves}
          />

          <MenuButton
            label="Кодекс"
            hint="Устройство мира, руны и силы"
            icon={<BookOpen className="h-4 w-4" />}
            onClick={onOpenCodex}
          />

          <MenuButton
            label="Настройки"
            hint="Шрифт, контраст, звук и атмосфера"
            icon={<Settings className="h-4 w-4" />}
            onClick={onOpenSettings}
          />
        </nav>
      </div>

      {/* Нижняя строка */}
      <div className="flex items-end justify-between text-[11px] tracking-[0.12em] text-[#756e64]">
        <div className="flex items-center gap-4">
          <span>Пробел / Enter — дальше</span>
          <span className="hidden text-[#4c4740] sm:inline">•</span>
          <span className="hidden sm:inline">1–4 — выбор</span>
          <span className="hidden text-[#4c4740] sm:inline">•</span>
          <span className="hidden sm:inline">Esc — меню</span>
        </div>
        <span className="uppercase tracking-[0.2em] text-[#6d665c]">v2.0 · Ink Engine</span>
      </div>
    </div>
  );
}
