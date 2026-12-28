import type { GameSettings } from '../types/game';

const SETTINGS_KEY = 'ashes_of_inferno_settings_v04';

export const DEFAULT_SETTINGS: GameSettings = {
  musicVolume: 0.35,
  sfxVolume: 0.45,
  fontSize: 19,
  lineHeight: 1.78,
  fontFamily: 'serif',
  contrast: 'obsidian',
  readingWidth: 'standard',
  particlesEnabled: true,
  bgMotionEnabled: true,
  textRevealEnabled: true,
};

export function loadSettings(): GameSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<GameSettings>;
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings: GameSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage quota errors
  }
}
