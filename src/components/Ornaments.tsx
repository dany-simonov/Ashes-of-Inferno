import type { CSSProperties } from 'react';

interface CornerFlourishesProps {
  size?: 'sm' | 'md' | 'lg';
  tone?: 'ember' | 'ash' | 'brass';
  className?: string;
}

/**
 * Тонкие резные готические уголки-вензеля для рамок, книг и портретов.
 */
export function CornerFlourishes({
  size = 'md',
  tone = 'ember',
  className = '',
}: CornerFlourishesProps) {
  const px = size === 'sm' ? 16 : size === 'lg' ? 30 : 22;
  const stroke =
    tone === 'brass'
      ? 'rgba(201, 178, 122, 0.56)'
      : tone === 'ember'
        ? 'rgba(196, 122, 68, 0.58)'
        : 'rgba(218, 209, 194, 0.28)';
  const accent =
    tone === 'brass'
      ? 'rgba(226, 210, 168, 0.72)'
      : tone === 'ember'
        ? 'rgba(226, 160, 102, 0.72)'
        : 'rgba(218, 209, 194, 0.42)';

  const svg = (style: CSSProperties) => (
    <svg
      width={px}
      height={px}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
      style={style}
    >
      <path d="M1 24V5.5C1 3 3 1 5.5 1H24" stroke={stroke} strokeWidth="1" />
      <path
        d="M5 17V9C5 6.8 6.8 5 9 5H17"
        stroke={stroke}
        strokeWidth="0.7"
        opacity="0.7"
      />
      <path
        d="M5.5 1C4.5 3.6 3.6 4.5 1 5.5"
        stroke={accent}
        strokeWidth="0.85"
      />
      <path d="M9 12.2L12.2 9L9 5.8L5.8 9L9 12.2Z" stroke={accent} strokeWidth="0.75" opacity="0.8" />
      <circle cx="24.5" cy="1" r="1" fill={accent} opacity="0.65" />
      <circle cx="1" cy="24.5" r="1" fill={accent} opacity="0.65" />
    </svg>
  );

  return (
    <>
      {svg({ top: -1, left: -1 })}
      {svg({ top: -1, right: -1, transform: 'scaleX(-1)' })}
      {svg({ bottom: -1, left: -1, transform: 'scaleY(-1)' })}
      {svg({ bottom: -1, right: -1, transform: 'scale(-1, -1)' })}
    </>
  );
}

interface OrnamentalDividerProps {
  rune?: string;
  align?: 'left' | 'center';
  tone?: 'ember' | 'brass';
  className?: string;
}

/**
 * Резной разделитель с вензелями и центральной руной.
 */
export function OrnamentalDivider({
  rune = 'ᛉ',
  align = 'center',
  tone = 'ember',
  className = '',
}: OrnamentalDividerProps) {
  const lineColor = tone === 'brass' ? 'rgba(201, 178, 122, 0.55)' : 'rgba(196, 122, 68, 0.55)';
  const lineClass =
    tone === 'brass'
      ? 'from-transparent via-[#c9b27a]/35 to-[#c9b27a]/60'
      : 'from-transparent via-[#c47a44]/35 to-[#c47a44]/60';
  const diamondClass =
    tone === 'brass'
      ? 'border-[#c9b27a]/55 bg-[#10141b]/88 shadow-[inset_0_0_8px_rgba(201,178,122,0.16)]'
      : 'border-[#c47a44]/55 bg-[#120f0d]/85 shadow-[inset_0_0_8px_rgba(196,122,68,0.18)]';
  const glyphClass = tone === 'brass' ? 'text-[#dcc694]' : 'text-[#d79258] rune-glow';
  const flourish = (flip = false) => (
    <svg
      width="56"
      height="14"
      viewBox="0 0 56 14"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path
        d="M0 7H34C40 7 42 3 46 3C49 3 50.5 5 49 7C47.5 9 44.5 8 44 6.2"
        stroke={lineColor}
        strokeWidth="0.9"
      />
      <path
        d="M22 7C26 7 29 10.5 34 10.5C37.5 10.5 39.5 9 40 7"
        stroke="rgba(218, 209, 194, 0.25)"
        strokeWidth="0.7"
      />
      <circle cx="53" cy="7" r="1.2" fill={lineColor} />
    </svg>
  );

  return (
    <div
      className={`flex items-center gap-2.5 ${align === 'center' ? 'justify-center' : 'justify-start'} ${className}`}
      aria-hidden="true"
    >
      <span className={`h-[1px] flex-1 bg-gradient-to-r ${lineClass}`} />
      {flourish(false)}
      <span className={`flex h-6 w-6 items-center justify-center rotate-45 border ${diamondClass}`}>
        <span className={`-rotate-45 text-[12px] leading-none ${glyphClass}`}>
          {rune}
        </span>
      </span>
      {flourish(true)}
      <span className={`h-[1px] flex-1 bg-gradient-to-l ${lineClass}`} />
    </div>
  );
}

interface RuneCrestProps {
  glyphs?: string;
  tone?: 'ember' | 'brass';
  className?: string;
}

/**
 * Верхний вензель-корона с рунами для титульного экрана и разворотов.
 */
export function RuneCrest({
  glyphs = 'ᛟ ᛉ ᚲ',
  tone = 'ember',
  className = '',
}: RuneCrestProps) {
  const stroke = tone === 'brass' ? 'rgba(201, 178, 122, 0.58)' : 'rgba(196, 122, 68, 0.55)';
  const glyphClass = tone === 'brass' ? 'text-[#d4be8e]/85' : 'text-[#b98a5f]/75 rune-carved';
  return (
    <div className={`flex items-center gap-3 select-none ${className}`} aria-hidden="true">
      <svg width="46" height="12" viewBox="0 0 46 12" fill="none" className="opacity-80">
        <path
          d="M0 6H24C30 6 33 2 38 2C41 2 43 4 41.5 6C40 8 36 8 34 6"
          stroke={stroke}
          strokeWidth="0.9"
        />
        <circle cx="44" cy="6" r="1.2" fill={stroke} />
      </svg>
      <span className={`text-[12px] tracking-[0.42em] ${glyphClass}`}>
        {glyphs}
      </span>
      <svg
        width="46"
        height="12"
        viewBox="0 0 46 12"
        fill="none"
        className="opacity-80"
        style={{ transform: 'scaleX(-1)' }}
      >
        <path
          d="M0 6H24C30 6 33 2 38 2C41 2 43 4 41.5 6C40 8 36 8 34 6"
          stroke={stroke}
          strokeWidth="0.9"
        />
        <circle cx="44" cy="6" r="1.2" fill={stroke} />
      </svg>
    </div>
  );
}

/**
 * Тихая вертикальная полоса высеченных знаков на краю экрана ноутбука.
 */
export function VerticalRuneRail({
  side,
  glyphs,
  tone = 'ember',
}: {
  side: 'left' | 'right';
  glyphs?: string[];
  tone?: 'ember' | 'brass';
}) {
  const defaultGlyphs =
    side === 'left'
      ? ['ᛉ', 'ᛟ', 'ᚲ', 'ᛃ', 'ᛞ', 'ᚦ', 'ᛇ']
      : ['ᛇ', 'ᚦ', 'ᛞ', 'ᛃ', 'ᚲ', 'ᛟ', 'ᛉ'];
  const list = glyphs ?? defaultGlyphs;
  const lineGrad = tone === 'brass' ? 'to-[#c9b27a]/35' : 'to-[#c47a44]/35';
  const diamond = tone === 'brass' ? 'border-[#c9b27a]/45' : 'border-[#c47a44]/40';
  const gColor = tone === 'brass' ? 'text-[#c2c9d2]/32' : 'text-[#9b8a76]/30 rune-carved';
  return (
    <div
      className={`pointer-events-none fixed top-1/2 z-15 hidden -translate-y-1/2 flex-col items-center gap-5 select-none xl:flex ${
        side === 'left' ? 'left-6' : 'right-6'
      }`}
      aria-hidden="true"
    >
      <span className={`h-14 w-[1px] bg-gradient-to-b from-transparent ${lineGrad}`} />
      <span className={`h-1.5 w-1.5 rotate-45 border ${diamond}`} />
      {list.map((g, i) => (
        <span
          key={i}
          className={`text-[13px] transition-opacity duration-500 ${gColor}`}
        >
          {g}
        </span>
      ))}
      <span className={`h-1.5 w-1.5 rotate-45 border ${diamond}`} />
      <span className={`h-14 w-[1px] bg-gradient-to-t from-transparent ${lineGrad}`} />
    </div>
  );
}

/**
 * Крошечные высеченные уголки на каменных кнопках.
 */
export function StoneButtonCorners({ active = false }: { active?: boolean }) {
  const color = active ? 'rgba(222, 152, 88, 0.8)' : 'rgba(205, 194, 178, 0.34)';
  return (
    <>
      <svg
        width="10"
        height="10"
        viewBox="0 0 10 10"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute left-[3px] top-[3px] opacity-80 transition-opacity duration-300 group-hover:opacity-100"
      >
        <path d="M0.5 8V2.5L2.5 0.5H8" stroke={color} strokeWidth="0.9" />
      </svg>
      <svg
        width="10"
        height="10"
        viewBox="0 0 10 10"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-[3px] top-[3px] -scale-x-100 opacity-80 transition-opacity duration-300 group-hover:opacity-100"
      >
        <path d="M0.5 8V2.5L2.5 0.5H8" stroke={color} strokeWidth="0.9" />
      </svg>
      <svg
        width="10"
        height="10"
        viewBox="0 0 10 10"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[3px] left-[3px] -scale-y-100 opacity-80 transition-opacity duration-300 group-hover:opacity-100"
      >
        <path d="M0.5 8V2.5L2.5 0.5H8" stroke={color} strokeWidth="0.9" />
      </svg>
      <svg
        width="10"
        height="10"
        viewBox="0 0 10 10"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[3px] right-[3px] -scale-x-100 -scale-y-100 opacity-80 transition-opacity duration-300 group-hover:opacity-100"
      >
        <path d="M0.5 8V2.5L2.5 0.5H8" stroke={color} strokeWidth="0.9" />
      </svg>
    </>
  );
}
