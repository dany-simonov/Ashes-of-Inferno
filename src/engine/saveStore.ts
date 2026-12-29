import type { SaveSlot } from '../types/game';

export const DEFAULT_SAVES_KEY = 'ashes_of_inferno_saves_v04';
export const AUTO_SAVE_ID = 'auto';
export const MANUAL_SLOT_IDS = ['slot_1', 'slot_2', 'slot_3'];

export function loadAllSaves(storageKey: string = DEFAULT_SAVES_KEY): Record<string, SaveSlot> {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, SaveSlot>;
  } catch {
    return {};
  }
}

export function persistSave(
  slot: SaveSlot,
  storageKey: string = DEFAULT_SAVES_KEY
): Record<string, SaveSlot> {
  const all = loadAllSaves(storageKey);
  all[slot.id] = slot;
  try {
    localStorage.setItem(storageKey, JSON.stringify(all));
  } catch {
    // ignore storage quota errors
  }
  return all;
}

export function deleteSave(
  slotId: string,
  storageKey: string = DEFAULT_SAVES_KEY
): Record<string, SaveSlot> {
  const all = loadAllSaves(storageKey);
  delete all[slotId];
  try {
    localStorage.setItem(storageKey, JSON.stringify(all));
  } catch {
    // ignore storage quota errors
  }
  return all;
}

export function clearAllSaves(storageKey: string = DEFAULT_SAVES_KEY): void {
  try {
    localStorage.removeItem(storageKey);
  } catch {
    // ignore
  }
}

export function getLatestSave(saves: Record<string, SaveSlot>): SaveSlot | null {
  const list = Object.values(saves);
  if (list.length === 0) return null;
  return list.sort((a, b) => b.timestamp - a.timestamp)[0];
}

export function formatSaveDate(ts: number): string {
  try {
    return new Intl.DateTimeFormat('ru-RU', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(ts));
  } catch {
    return '';
  }
}
