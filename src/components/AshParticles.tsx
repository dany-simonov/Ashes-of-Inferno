import { useMemo } from 'react';

interface AshParticlesProps {
  enabled: boolean;
  density?: 'low' | 'normal';
}

export function AshParticles({ enabled, density = 'normal' }: AshParticlesProps) {
  const particles = useMemo(() => {
    const count = density === 'low' ? 18 : 30;
    return Array.from({ length: count }, (_, i) => {
      const seed = (i * 9301 + 49297) % 233280;
      const r = (offset: number) => ((seed + offset * 17971) % 233280) / 233280;
      const isEmber = i % 7 === 0;
      return {
        id: i,
        left: `${(r(1) * 100).toFixed(2)}%`,
        size: isEmber ? 2 + r(2) * 2.2 : 1.5 + r(2) * 2.8,
        duration: 14 + r(3) * 18,
        delay: -(r(4) * 28),
        drift: `${((r(5) - 0.5) * 150).toFixed(0)}px`,
        opacity: isEmber ? 0.48 : 0.16 + r(6) * 0.22,
        isEmber,
      };
    });
  }, [density]);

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
              backgroundColor: p.isEmber ? '#d88848' : '#cbc4b8',
              boxShadow: p.isEmber ? '0 0 8px rgba(216,136,72,0.8)' : 'none',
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
