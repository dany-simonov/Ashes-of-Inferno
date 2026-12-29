import { useEffect, useState } from 'react';

interface BackgroundStageProps {
  src: string;
  motionEnabled: boolean;
  blur?: boolean;
  blurLevel?: 'none' | 'soft' | 'reading';
  inspect?: boolean;
  dim?: number;
  variant?: 'menu' | 'reading' | 'spread';
}

export function BackgroundStage({
  src,
  motionEnabled,
  blur = false,
  blurLevel,
  inspect = false,
  dim = 0.58,
  variant = 'reading',
}: BackgroundStageProps) {
  const [activeSrc, setActiveSrc] = useState(src);
  const [prevSrc, setPrevSrc] = useState<string | null>(null);

  useEffect(() => {
    if (src === activeSrc) return;
    setPrevSrc(activeSrc);
    setActiveSrc(src);
    const t = window.setTimeout(() => setPrevSrc(null), 950);
    return () => window.clearTimeout(t);
  }, [src, activeSrc]);

  const effectiveBlur = inspect
    ? 'none'
    : blurLevel ?? (blur ? 'reading' : variant === 'reading' ? 'reading' : variant === 'spread' ? 'soft' : 'none');

  const blurClass =
    effectiveBlur === 'reading'
      ? 'scale-[1.04] blur-[3.2px]'
      : effectiveBlur === 'soft'
        ? 'scale-[1.02] blur-[1.2px]'
        : '';

  const toneClass = inspect
    ? 'brightness-[0.96] saturate-[0.96] contrast-[1.03]'
    : variant === 'menu'
      ? 'brightness-[0.82] saturate-[0.82] contrast-[1.05]'
      : variant === 'spread'
        ? 'brightness-[0.66] saturate-[0.80] contrast-[1.06]'
        : 'brightness-[0.52] saturate-[0.72] contrast-[1.06]';

  const imgClass = [
    'bg-stage-img absolute inset-0 h-full w-full object-cover object-center transition-all duration-700',
    inspect ? 'bg-stage-img-inspect' : `bg-stage-img-${variant}`,
    motionEnabled ? 'animate-ken-burns' : '',
    blurClass,
    toneClass,
  ]
    .filter(Boolean)
    .join(' ');

  const scrimAlpha = inspect ? 0.06 : variant === 'menu' ? 0 : dim;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#07080a]" aria-hidden="true">
      {prevSrc && (
        <img
          key={`prev-${prevSrc}`}
          src={prevSrc}
          alt=""
          className={`${imgClass} opacity-0`}
        />
      )}
      <img
        key={`cur-${activeSrc}`}
        src={activeSrc}
        alt=""
        className={`${imgClass} animate-fade-slow opacity-100`}
      />

      {/* Выбеленная дымка темы (активна только в .octave-theme) */}
      <div
        className={`bg-stage-white-veil pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          inspect ? 'opacity-45' : 'opacity-100'
        }`}
      />

      {/* Приглушение фона под комфортное чтение */}
      <div
        className="bg-stage-scrim absolute inset-0 transition-opacity duration-500"
        style={{
          backgroundColor: `rgba(6, 7, 10, ${scrimAlpha})`,
        }}
      />

      {variant === 'menu' && !inspect && <div className="menu-scrim absolute inset-0" />}
      {variant !== 'menu' && (
        <div
          className={`vignette-overlay transition-opacity duration-500 ${
            inspect ? 'opacity-20' : 'opacity-100'
          }`}
        />
      )}
    </div>
  );
}
