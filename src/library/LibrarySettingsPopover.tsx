import { Maximize2, Minimize2, Sparkles, Volume2, VolumeX, Wind, X } from 'lucide-react';
import type { GameSettings } from '../types/game';
import { APP_VERSION } from '../data/version';
import { audioEngine } from '../engine/audioEngine';

interface LibrarySettingsPopoverProps {
  open: boolean;
  settings: GameSettings;
  muted: boolean;
  isFullscreen: boolean;
  onChange: (next: GameSettings) => void;
  onToggleMute: () => void;
  onToggleFullscreen: () => void;
  onClose: () => void;
}

export function LibrarySettingsPopover({
  open,
  settings,
  muted,
  isFullscreen,
  onChange,
  onToggleMute,
  onToggleFullscreen,
  onClose,
}: LibrarySettingsPopoverProps) {
  if (!open) return null;

  const update = <K extends keyof GameSettings>(key: K, val: GameSettings[K]) => {
    onChange({ ...settings, [key]: val });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-end bg-black/45 p-5 pt-18 backdrop-blur-[2px] animate-fade-panel md:p-8 md:pt-20"
      onClick={onClose}
    >
      <div
        className="vault-popover w-full max-w-[320px] p-5"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Настройки меню Story Vault"
      >
        <div className="flex items-center justify-between border-b border-[#8fa4c4]/18 pb-3">
          <div>
            <h2 className="font-display text-lg tracking-[0.08em] text-[#eef2f7] uppercase">
              Настройки меню
            </h2>
            <p className="text-[11px] text-[#8d9cb3]">Звук, фон и окно</p>
          </div>
          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              onClose();
            }}
            className="vault-ctrl flex h-8 w-8 items-center justify-center text-[#9ea6b3]"
            aria-label="Закрыть настройки меню"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          {/* Громкость музыки */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[12px]">
              <span className="flex items-center gap-2 text-[#cbd6e6]">
                {muted || settings.musicVolume === 0 ? (
                  <VolumeX className="h-3.5 w-3.5 text-[#7f8fa8]" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5 text-[#d4b483]" />
                )}
                Музыка
              </span>
              <span className="tabular-nums text-[#d4b483]">
                {muted ? 'Тихо' : `${Math.round(settings.musicVolume * 100)}%`}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={muted ? 0 : settings.musicVolume}
              onChange={(e) => {
                if (muted) onToggleMute();
                update('musicVolume', Number(e.target.value));
              }}
              className="vault-slider w-full"
            />
          </div>

          {/* Звуки интерфейса */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[12px]">
              <span className="text-[#cbd6e6]">Звуки нажатий</span>
              <span className="tabular-nums text-[#a8bdd9]">
                {Math.round(settings.sfxVolume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={settings.sfxVolume}
              onChange={(e) => update('sfxVolume', Number(e.target.value))}
              className="vault-slider w-full"
            />
          </div>

          <div className="h-[1px] bg-[#8fa4c4]/14" />

          {/* Переключатели атмосферы */}
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => {
                audioEngine.playSfx('click');
                update('particlesEnabled', !settings.particlesEnabled);
              }}
              className="vault-toggle-row flex w-full items-center justify-between px-3 py-2 text-[12px]"
            >
              <span className="flex items-center gap-2 text-[#d2dce8]">
                <Sparkles className="h-3.5 w-3.5 text-[#d4b483]" />
                Пылинки в свете
              </span>
              <span
                className={[
                  'px-2 py-0.5 text-[10px] tracking-[0.1em] uppercase',
                  settings.particlesEnabled
                    ? 'bg-[#d4b483]/20 text-[#ebd0a2]'
                    : 'bg-white/6 text-[#7d8ca3]',
                ].join(' ')}
              >
                {settings.particlesEnabled ? 'Вкл' : 'Выкл'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                audioEngine.playSfx('click');
                update('bgMotionEnabled', !settings.bgMotionEnabled);
              }}
              className="vault-toggle-row flex w-full items-center justify-between px-3 py-2 text-[12px]"
            >
              <span className="flex items-center gap-2 text-[#d2dce8]">
                <Wind className="h-3.5 w-3.5 text-[#8ea8cc]" />
                Живое движение фона
              </span>
              <span
                className={[
                  'px-2 py-0.5 text-[10px] tracking-[0.1em] uppercase',
                  settings.bgMotionEnabled
                    ? 'bg-[#8ea8cc]/20 text-[#bfd2ec]'
                    : 'bg-white/6 text-[#7d8ca3]',
                ].join(' ')}
              >
                {settings.bgMotionEnabled ? 'Вкл' : 'Выкл'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                audioEngine.playSfx('click');
                onToggleFullscreen();
              }}
              className="vault-toggle-row flex w-full items-center justify-between px-3 py-2 text-[12px]"
            >
              <span className="flex items-center gap-2 text-[#d2dce8]">
                {isFullscreen ? (
                  <Minimize2 className="h-3.5 w-3.5 text-[#d4b483]" />
                ) : (
                  <Maximize2 className="h-3.5 w-3.5 text-[#8ea8cc]" />
                )}
                Полный экран (F)
              </span>
              <span
                className={[
                  'px-2 py-0.5 text-[10px] tracking-[0.1em] uppercase',
                  isFullscreen
                    ? 'bg-[#d4b483]/20 text-[#ebd0a2]'
                    : 'bg-white/6 text-[#7d8ca3]',
                ].join(' ')}
              >
                {isFullscreen ? 'Вкл' : 'Окно'}
              </span>
            </button>
          </div>

          <div className="flex items-center justify-between border-t border-white/[0.08] pt-3 text-[10.5px] tracking-[0.12em] text-[#79889f]">
            <span className="uppercase">Story Vault</span>
            <span className="tabular-nums text-[#a8bdd9]">{APP_VERSION}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
