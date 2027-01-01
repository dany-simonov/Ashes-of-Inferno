import { useMemo } from 'react';

interface AshParticlesProps {
  enabled: boolean;
  density?: 'low' | 'normal';
  variant?: 'ash' | 'dust' | 'incense' | 'lantern' | 'forest' | 'grid';
}

export function AshParticles({
  enabled,
  density = 'normal',
  variant = 'ash',
}: AshParticlesProps) {
  const particles = useMemo(() => {
    const count =
      density === 'low'
        ? 18
        : variant === 'dust'
          ? 34
          : variant === 'incense'
            ? 28
            : variant === 'forest'
              ? 26
              : variant === 'grid'
                ? 28
                : variant === 'lantern'
                ? 24
                : 30;
    return Array.from({ length: count }, (_, i) => {
      const seed = (i * 9301 + 49297) % 233280;
      const r = (offset: number) => ((seed + offset * 17971) % 233280) / 233280;
      if (variant === 'grid') {
        const isAmber = i % 9 === 0;
        const isBrightZinc = i % 3 === 0;
        return {
          id: i,
          left: `${(r(1) * 100).toFixed(2)}%`,
          size: isAmber ? 2.2 + r(2) * 1.4 : 1.2 + r(2) * 1.8,
          duration: 24 + r(3) * 26,
          delay: -(r(4) * 38),
          drift: `${((r(5) - 0.5) * 42).toFixed(0)}px`,
          opacity: isAmber ? 0.44 : isBrightZinc ? 0.24 : 0.12 + r(6) * 0.14,
          color: isAmber ? '#d48f3e' : isBrightZinc ? '#8fa6ba' : '#64798c',
          shadow: isAmber
            ? '0 0 8px rgba(212,143,62,0.58)'
            : isBrightZinc
              ? '0 0 6px rgba(143,166,186,0.34)'
              : 'none',
        };
      }
      if (variant === 'forest') {
        const isRowan = i % 7 === 0;
        const isBirch = i % 3 === 0;
        return {
          id: i,
          left: `${(r(1) * 100).toFixed(2)}%`,
          size: isRowan ? 2.4 + r(2) * 1.6 : 1.5 + r(2) * 2.2,
          duration: 20 + r(3) * 24,
          delay: -(r(4) * 34),
          drift: `${((r(5) - 0.5) * 105).toFixed(0)}px`,
          opacity: isRowan ? 0.42 : isBirch ? 0.24 : 0.14 + r(6) * 0.16,
          color: isRowan ? '#b84a45' : isBirch ? '#c9a66b' : '#8fa08c',
          shadow: isRowan
            ? '0 0 9px rgba(184,74,69,0.58)'
            : isBirch
              ? '0 0 7px rgba(201,166,107,0.34)'
              : '0 0 5px rgba(143,160,140,0.22)',
        };
      }
      if (variant === 'lantern') {
        const isBright = i % 5 === 0;
        return {
          id: i,
          left: `${(r(1) * 100).toFixed(2)}%`,
          size: isBright ? 2.4 + r(2) * 1.8 : 1.5 + r(2) * 2.1,
          duration: 16 + r(3) * 20,
          delay: -(r(4) * 32),
          drift: `${((r(5) - 0.5) * 95).toFixed(0)}px`,
          opacity: isBright ? 0.55 : 0.18 + r(6) * 0.22,
          color: isBright ? '#e6b86a' : '#b8843e',
          shadow: isBright ? '0 0 10px rgba(230,184,106,0.75)' : '0 0 6px rgba(184,132,62,0.35)',
        };
      }
      if (variant === 'incense') {
        const isGold = i % 6 === 0;
        const isPale = i % 2 === 0;
        return {
          id: i,
          left: `${(r(1) * 100).toFixed(2)}%`,
          size: isGold ? 2.1 + r(2) * 1.8 : 1.6 + r(2) * 2.6,
          duration: 22 + r(3) * 26,
          delay: -(r(4) * 38),
          drift: `${((r(5) - 0.5) * 78).toFixed(0)}px`,
          opacity: isGold ? 0.30 : isPale ? 0.24 : 0.14 + r(6) * 0.14,
          color: isGold ? '#d8c595' : isPale ? '#e6edf2' : '#9fb0c2',
          shadow: isGold
            ? '0 0 9px rgba(216,197,149,0.45)'
            : '0 0 7px rgba(230,237,242,0.22)',
        };
      }
      if (variant === 'dust') {
        const isGold = i % 5 === 0;
        const isCool = i % 3 === 0;
        return {
          id: i,
          left: `${(r(1) * 100).toFixed(2)}%`,
          size: isGold ? 2.2 + r(2) * 2.2 : 1.4 + r(2) * 2.4,
          duration: 18 + r(3) * 24,
          delay: -(r(4) * 34),
          drift: `${((r(5) - 0.5) * 110).toFixed(0)}px`,
          opacity: isGold ? 0.34 : isCool ? 0.22 : 0.16 + r(6) * 0.18,
          color: isGold ? '#dec28d' : isCool ? '#9ab1cc' : '#d7d8dc',
          shadow: isGold ? '0 0 10px rgba(222,194,141,0.55)' : '0 0 6px rgba(154,177,204,0.22)',
        };
      }
      const isEmber = i % 7 === 0;
      return {
        id: i,
        left: `${(r(1) * 100).toFixed(2)}%`,
        size: isEmber ? 2 + r(2) * 2.2 : 1.5 + r(2) * 2.8,
        duration: 14 + r(3) * 18,
        delay: -(r(4) * 28),
        drift: `${((r(5) - 0.5) * 150).toFixed(0)}px`,
        opacity: isEmber ? 0.48 : 0.16 + r(6) * 0.22,
        color: isEmber ? '#d88848' : '#cbc4b8',
        shadow: isEmber ? '0 0 8px rgba(216,136,72,0.8)' : 'none',
      };
    });
  }, [density, variant]);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          style={
            {
              position: 'absolute',
              bottom: '-20px',
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              borderRadius: '9999px',
              backgroundColor: p.color,
              boxShadow: p.shadow,
              animation: `ashDrift ${p.duration}s linear ${p.delay}s infinite`,
              '--p-drift': p.drift,
              '--p-opacity': p.opacity,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
