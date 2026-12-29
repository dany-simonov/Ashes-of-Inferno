import { Bookmark, Download, Trash2, Upload, X } from 'lucide-react';
import type { AssetManifest, SaveSlot } from '../types/game';
import {
  AUTO_SAVE_ID,
  MANUAL_SLOT_IDS,
  formatSaveDate,
} from '../engine/saveStore';
import { audioEngine } from '../engine/audioEngine';
import { CornerFlourishes, StoneButtonCorners } from './Ornaments';

interface SavesModalProps {
  open: boolean;
  canSaveNow: boolean;
  saves: Record<string, SaveSlot>;
  manifest: AssetManifest | null;
  onSaveToSlot: (slotId: string, label: string) => void;
  onLoadSlot: (slot: SaveSlot) => void;
  onDeleteSlot: (slotId: string) => void;
  onClose: () => void;
}

const SLOT_LABELS: Record<string, string> = {
  [AUTO_SAVE_ID]: 'Автосохранение',
  slot_1: 'Слот I',
  slot_2: 'Слот II',
  slot_3: 'Слот III',
};

export function SavesModal({
  open,
  canSaveNow,
  saves,
  manifest,
  onSaveToSlot,
  onLoadSlot,
  onDeleteSlot,
  onClose,
}: SavesModalProps) {
  if (!open) return null;

  const ids = [AUTO_SAVE_ID, ...MANUAL_SLOT_IDS];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md animate-fade-panel"
      onClick={onClose}
    >
      <div
        className="stone-panel-solid relative flex max-h-[86vh] w-full max-w-[780px] flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <CornerFlourishes size="md" />
        <div className="flex items-center justify-between border-b border-white/10 px-9 py-5">
          <div className="flex items-center gap-3">
            <Bookmark className="h-4 w-4 text-[#c47a44]" />
            <h2 className="font-display text-2xl tracking-[0.08em] text-[#f0e9dc] uppercase">
              Закладки и сохранения
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              onClose();
            }}
            className="stone-btn-ghost p-1.5 text-[#a9a092] hover:text-[#f0e9dc]"
            aria-label="Закрыть сохранения"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="custom-scroll flex-1 space-y-3 overflow-y-auto px-7 py-6">
          {ids.map((id) => {
            const slot = saves[id];
            const isAuto = id === AUTO_SAVE_ID;
            const thumb = slot
              ? manifest?.places[slot.bgKey] ?? manifest?.places.ruins_mist
              : null;

            return (
              <div
                key={id}
                className="stone-inset group flex flex-col gap-3.5 p-4 transition hover:border-[#c47a44]/35"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  {/* Превью локации */}
                  <div className="relative h-20 w-full shrink-0 overflow-hidden border border-white/10 bg-[#07080a] sm:w-32">
                    {thumb ? (
                      <>
                        <img
                          src={thumb}
                          alt=""
                          className="octave-thumb-art h-full w-full object-cover opacity-80 saturate-[0.78]"
                        />
                        <div className="octave-thumb-veil pointer-events-none absolute inset-0" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                        <span className="absolute bottom-1.5 left-2 text-[9px] tracking-[0.18em] text-[#dfd5c2] uppercase">
                          Ур. {slot.levelNum}
                        </span>
                      </>
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[10px] tracking-[0.2em] text-[#554f47] uppercase">
                        Пусто
                      </div>
                    )}
                  </div>

                  {/* Описание */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-[12px] font-medium tracking-[0.14em] text-[#d48b50] uppercase">
                        {SLOT_LABELS[id]}
                      </span>
                      {slot && (
                        <span className="text-[11px] tabular-nums text-[#8a8275]">
                          {formatSaveDate(slot.timestamp)}
                        </span>
                      )}
                    </div>

                    {slot ? (
                      <>
                        <div className="mt-1 truncate text-[15px] text-[#f0e9dc]">
                          {slot.chapterTitle} — <span className="text-[#aba294]">{slot.locationName}</span>
                        </div>
                        <p className="mt-1 line-clamp-2 font-serif text-[12.5px] italic text-[#8d8578]">
                          {slot.snippet}
                        </p>
                      </>
                    ) : (
                      <p className="mt-1.5 text-[12.5px] text-[#6d665d]">
                        Здесь можно оставить закладку в любой точке чтения.
                      </p>
                    )}
                  </div>
                </div>

                {/* Кнопки на отдельной аккуратной строке */}
                <div className="flex flex-wrap items-center justify-end gap-2 border-t border-white/[0.06] pt-3">
                  {!isAuto && canSaveNow && (
                    <button
                      type="button"
                      onClick={() => {
                        audioEngine.playSfx('click');
                        onSaveToSlot(id, SLOT_LABELS[id]);
                      }}
                      className="group stone-btn-primary flex items-center gap-1.5 px-4 py-1.5 text-[11px] tracking-[0.12em] text-[#f2e2ce] uppercase"
                      title={slot ? 'Перезаписать закладку' : 'Сохранить'}
                    >
                      <StoneButtonCorners active />
                      <Download className="h-3.5 w-3.5" />
                      <span>{slot ? 'Перезаписать' : 'Сохранить'}</span>
                    </button>
                  )}

                  {slot && (
                    <button
                      type="button"
                      onClick={() => {
                        audioEngine.playSfx('click');
                        onLoadSlot(slot);
                      }}
                      className="group stone-btn flex items-center gap-1.5 px-4 py-1.5 text-[11px] tracking-[0.12em] text-[#ebe3d6] uppercase hover:text-white"
                      title="Загрузить"
                    >
                      <StoneButtonCorners />
                      <Upload className="h-3.5 w-3.5" />
                      <span>Открыть</span>
                    </button>
                  )}

                  {slot && (
                    <button
                      type="button"
                      onClick={() => {
                        audioEngine.playSfx('lock');
                        onDeleteSlot(id);
                      }}
                      className="stone-btn-danger p-1.5 text-[#cf8b8b] hover:text-[#ffe2e2]"
                      title="Удалить закладку"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
