import { useEffect, useState } from 'react';

interface BackgroundStageProps {
  src: string;
  motionEnabled: boolean;
  blur?: boolean;
  dim?: number;
  variant?: 'menu' | 'reading' | 'spread';
}

export function BackgroundStage({
  src,
  motionEnabled,
  blur = false,
  dim = 0.55,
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

  const imgClass = [
    'absolute inset-0 h-full w-full object-cover object-center transition-all duration-1000',
    motionEnabled ? 'animate-ken-burns' : '',
    blur ? 'scale-105 blur-[3px]' : '',
    variant === 'menu' ? 'brightness-[0.88] saturate-[0.78] contrast-[1.06]' : 'brightness-[0.68] saturate-[0.65] contrast-[1.08]',
  ]
    .filter(Boolean)
    .join(' ');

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

      {/* Затемнение под читаемость */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          backgroundColor: variant === 'menu' ? 'transparent' : `rgba(7, 8, 10, ${dim})`,
        }}
      />

      {variant === 'menu' && <div className="menu-scrim absolute inset-0" />}
      {variant !== 'menu' && <div className="vignette-overlay" />}
    </div>
  );
}
