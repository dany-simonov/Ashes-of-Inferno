import type { SaveSlot } from '../types/game';

const SAVES_KEY = 'ashes_of_inferno_saves_v04';
export const AUTO_SAVE_ID = 'auto';
export const MANUAL_SLOT_IDS = ['slot_1', 'slot_2', 'slot_3'];

export function loadAllSaves(): Record<string, SaveSlot> {
  try {
    const raw = localStorage.getItem(SAVES_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, SaveSlot>;
  } catch {
    return {};
  }
}

export function persistSave(slot: SaveSlot): Record<string, SaveSlot> {
  const all = loadAllSaves();
  all[slot.id] = slot;
  try {
    localStorage.setItem(SAVES_KEY, JSON.stringify(all));
  } catch {
    // ignore storage quota errors
  }
  return all;
}

export function deleteSave(slotId: string): Record<string, SaveSlot> {
  const all = loadAllSaves();
  delete all[slotId];
  try {
    localStorage.setItem(SAVES_KEY, JSON.stringify(all));
  } catch {
    // ignore storage quota errors
  }
  return all;
}

export function clearAllSaves(): void {
  try {
    localStorage.removeItem(SAVES_KEY);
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
