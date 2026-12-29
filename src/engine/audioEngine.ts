// Двухканальный аудиодвижок с равномощностным кроссфейдом музыки (sin/cos)
// и тихими процедурными звуками интерфейса (без внешних файлов SFX).

export interface AudioDebugState {
  currentTrackSrc: string;
  fadingTrackSrc: string;
  currentVolume: number;
  fadingVolume: number;
  isCrossfading: boolean;
  targetMusicVolume: number;
}

class AudioEngine {
  private currentEl: HTMLAudioElement | null = null;
  private fadingEl: HTMLAudioElement | null = null;
  private currentTrackSrc = '';
  private fadingTrackSrc = '';
  private musicVolume = 0.35;
  private sfxVolume = 0.45;
  private fadeTimer: number | null = null;
  private ctx: AudioContext | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      (window as unknown as Record<string, unknown>).__storyVaultAudio = () =>
        this.getDebugState();
    }
  }

  public getDebugState(): AudioDebugState {
    return {
      currentTrackSrc: this.currentTrackSrc,
      fadingTrackSrc: this.fadingTrackSrc,
      currentVolume: this.currentEl ? Number(this.currentEl.volume.toFixed(3)) : 0,
      fadingVolume: this.fadingEl ? Number(this.fadingEl.volume.toFixed(3)) : 0,
      isCrossfading: this.fadeTimer !== null,
      targetMusicVolume: this.musicVolume,
    };
  }

  public setVolumes(musicVol: number, sfxVol: number): void {
    this.musicVolume = Math.max(0, Math.min(1, musicVol));
    this.sfxVolume = Math.max(0, Math.min(1, sfxVol));
    if (this.currentEl && this.fadeTimer === null) {
      this.currentEl.volume = this.musicVolume;
    }
  }

  public unlock(): void {
    if (this.currentEl && this.currentEl.paused && this.musicVolume > 0.001) {
      void this.currentEl.play().catch(() => {});
    }
  }

  public playTrack(src: string | undefined): void {
    if (!src || src === this.currentTrackSrc) {
      this.unlock();
      return;
    }

    const prevSrc = this.currentTrackSrc;
    this.currentTrackSrc = src;

    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
    if (this.fadingEl) {
      this.fadingEl.pause();
      this.fadingEl = null;
      this.fadingTrackSrc = '';
    }

    const prev = this.currentEl;
    this.fadingEl = prev;
    this.fadingTrackSrc = prev ? prevSrc : '';

    const next = new Audio(src);
    next.loop = true;
    next.volume = 0;
    this.currentEl = next;

    void next.play().catch(() => {});

    // Равномощностный кроссфейд (~1.8 сек, 30 шагов по 60 мс):
    // sin(t*pi/2) и cos(t*pi/2) исключают провал громкости посередине перехода.
    const steps = 30;
    let tick = 0;
    const prevStartVol = prev ? prev.volume : 0;

    this.fadeTimer = window.setInterval(() => {
      tick += 1;
      const t = Math.min(1, tick / steps);
      const gainIn = Math.sin(t * Math.PI * 0.5);
      const gainOut = Math.cos(t * Math.PI * 0.5);
      next.volume = prev
        ? Math.min(1, this.musicVolume * gainIn)
        : Math.min(1, this.musicVolume * Math.max(0.25, gainIn));
      if (prev) {
        prev.volume = Math.max(0, prevStartVol * gainOut);
      }
      if (t >= 1) {
        if (this.fadeTimer !== null) {
          window.clearInterval(this.fadeTimer);
          this.fadeTimer = null;
        }
        if (prev) {
          prev.pause();
        }
        this.fadingEl = null;
        this.fadingTrackSrc = '';
      }
    }, 60);
  }

  private getCtx(): AudioContext | null {
    if (this.sfxVolume <= 0.01) return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public playSfx(kind: 'hover' | 'click' | 'turn' | 'lock' | 'rune'): void {
    const ctx = this.getCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (kind === 'hover') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.045);
      gain.gain.setValueAtTime(0.025 * this.sfxVolume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.055);
    } else if (kind === 'click') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(165, now);
      osc.frequency.exponentialRampToValueAtTime(68, now + 0.11);
      gain.gain.setValueAtTime(0.08 * this.sfxVolume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
      osc.start(now);
      osc.stop(now + 0.13);
    } else if (kind === 'turn') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(125, now);
      osc.frequency.exponentialRampToValueAtTime(84, now + 0.18);
      gain.gain.setValueAtTime(0.055 * this.sfxVolume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.21);
    } else if (kind === 'lock') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(102, now);
      osc.frequency.exponentialRampToValueAtTime(58, now + 0.14);
      gain.gain.setValueAtTime(0.045 * this.sfxVolume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
      osc.start(now);
      osc.stop(now + 0.16);
    } else if (kind === 'rune') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(330, now + 0.35);
      gain.gain.setValueAtTime(0.07 * this.sfxVolume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
      osc.start(now);
      osc.stop(now + 0.58);
    }
  }
}

export const audioEngine = new AudioEngine();
