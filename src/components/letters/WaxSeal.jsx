import { memo } from 'react';
import { getWaxSealColor } from '../../constants/letters';

function initialsFor(text) {
  if (!text) return 'U';
  const words = String(text).trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) return `${words[0][0]}${words[1][0]}`.toUpperCase();
  return words[0].slice(0, 2).toUpperCase();
}

/**
 * A pressed wax seal: soft irregular blob, embossed ring and a monogram.
 */
function WaxSeal({
  color = 'burgundy',
  size = 46,
  monogram = '',
  rotate = 0,
  opacity = 1,
  className = '',
  style,
}) {
  const palette = getWaxSealColor(color);
  const mark = monogram || initialsFor('Until We Meet');

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{
        width: size,
        height: size,
        opacity,
        transform: `rotate(${rotate}deg)`,
        background: `radial-gradient(circle at 34% 28%, ${palette.light} 0%, ${palette.hex} 46%, ${palette.deep} 100%)`,
        borderRadius: '46% 54% 52% 48% / 50% 46% 54% 50%',
        boxShadow: `inset 0 1px 2px rgba(255,255,255,0.45), inset 0 -2px 4px rgba(0,0,0,0.28), 0 3px 7px rgba(74,52,42,0.35)`,
        ...style,
      }}
    >
      <span
        className="absolute inset-[14%] rounded-full"
        style={{
          border: `1px solid rgba(255,255,255,0.32)`,
          boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.22)',
        }}
      />
      <span
        className="relative font-['Playfair_Display'] leading-none text-white/85"
        style={{ fontSize: size * 0.3, letterSpacing: '0.02em' }}
      >
        {mark}
      </span>
    </span>
  );
}

export default memo(WaxSeal);
