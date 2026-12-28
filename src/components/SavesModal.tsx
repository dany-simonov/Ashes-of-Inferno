import { Bookmark, Download, Trash2, Upload, X } from 'lucide-react';
import type { AssetManifest, SaveSlot } from '../types/game';
import {
  AUTO_SAVE_ID,
  MANUAL_SLOT_IDS,
  formatSaveDate,
} from '../engine/saveStore';
import { audioEngine } from '../engine/audioEngine';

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md animate-fade-slow"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[86vh] w-full max-w-[680px] flex-col overflow-hidden border border-white/12 bg-[#0d0f13]/95 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/8 px-7 py-5">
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
            className="p-1.5 text-[#8c8578] transition hover:text-[#f0e9dc]"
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
                className="group flex flex-col gap-4 border border-white/10 bg-white/[0.02] p-4 transition hover:border-white/20 sm:flex-row sm:items-center"
              >
                {/* Превью локации */}
                <div className="relative h-20 w-full shrink-0 overflow-hidden border border-white/8 bg-[#07080a] sm:w-32">
                  {thumb ? (
                    <>
                      <img
                        src={thumb}
                        alt=""
                        className="h-full w-full object-cover opacity-75 saturate-[0.75]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <span className="absolute bottom-1.5 left-2 text-[9px] tracking-[0.18em] text-[#d5ccb8] uppercase">
                        Ур. {slot.levelNum}
                      </span>
                    </>
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[10px] tracking-[0.2em] text-[#4e4942] uppercase">
                      Пусто
                    </div>
                  )}
                </div>

                {/* Описание */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-[12px] font-medium tracking-[0.14em] text-[#c47a44] uppercase">
                      {SLOT_LABELS[id]}
                    </span>
                    {slot && (
                      <span className="text-[11px] tabular-nums text-[#7e776c]">
                        {formatSaveDate(slot.timestamp)}
                      </span>
                    )}
                  </div>

                  {slot ? (
                    <>
                      <div className="mt-1 truncate text-[14px] text-[#eee7da]">
                        {slot.chapterTitle} — <span className="text-[#9e9689]">{slot.locationName}</span>
                      </div>
                      <p className="mt-1 line-clamp-2 font-serif text-[12px] italic text-[#7f786d]">
                        {slot.snippet}
                      </p>
                    </>
                  ) : (
                    <p className="mt-1.5 text-[12px] text-[#666057]">
                      Здесь можно оставить закладку в любой точке чтения.
                    </p>
                  )}
                </div>

                {/* Кнопки */}
                <div className="flex shrink-0 items-center gap-2">
                  {!isAuto && canSaveNow && (
                    <button
                      type="button"
                      onClick={() => {
                        audioEngine.playSfx('click');
                        onSaveToSlot(id, SLOT_LABELS[id]);
                      }}
                      className="flex items-center gap-1.5 border border-[#c47a44]/45 bg-[#c47a44]/10 px-3 py-2 text-[11px] tracking-[0.1em] text-[#ecdcc8] uppercase transition hover:border-[#c47a44]/85 hover:bg-[#c47a44]/20"
                      title={slot ? 'Перезаписать закладку' : 'Сохранить'}
                    >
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
                      className="flex items-center gap-1.5 border border-white/15 bg-white/[0.04] px-3 py-2 text-[11px] tracking-[0.1em] text-[#e7e0d3] uppercase transition hover:border-[#c47a44]/60 hover:text-white"
                      title="Загрузить"
                    >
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
                      className="border border-white/10 p-2 text-[#7f786d] transition hover:border-[#9e3d3d]/60 hover:text-[#d07c7c]"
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
