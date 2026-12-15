/**
 * Deterministic per-letter variation. The same letter always gets the same
 * rotation, offset, stamp corner and decorations — on the desk, on the desk
 * after an edit, and inside the opening animation.
 */
function createRng(seed) {
  let state = 2166136261 >>> 0;
  const text = String(seed);
  for (let i = 0; i < text.length; i += 1) {
    state = (state ^ text.charCodeAt(i)) >>> 0;
    state = Math.imul(state, 16777619) >>> 0;
  }
  if (state === 0) state = 1;
  return function next() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0xffffffff;
  };
}

const SHADE_TINTS = [
  'rgba(255,255,255,0.10)',
  'rgba(255,255,255,0.04)',
  'rgba(120,90,60,0.05)',
  'rgba(200,150,150,0.05)',
  'rgba(150,160,120,0.05)',
  'rgba(255,240,210,0.12)',
];

const FLORAL_MOTIFS = [
  '❀',
  '✿',
  '❁',
  '❃',
];

export function envelopeLook(letter) {
  const rng = createRng(letter?.id ?? 'letter');
  const range = (min, max) => min + rng() * (max - min);
  const sign = () => (rng() < 0.5 ? -1 : 1);
  const pickOne = (list) => list[Math.floor(rng() * list.length)];

  return {
    rotation: Number((sign() * range(1.2, 3.4)).toFixed(2)),
    offsetX: Number((sign() * range(2, 9)).toFixed(2)),
    offsetY: Number((sign() * range(2, 10)).toFixed(2)),
    hoverTilt: Number((sign() * range(1, 2.4)).toFixed(2)),
    shadowOpacity: Number(range(0.2, 0.32).toFixed(3)),
    shadowBlur: Number(range(26, 38).toFixed(2)),
    shade: pickOne(SHADE_TINTS),
    stampCorner: rng() < 0.5 ? 'right' : 'left',
    sealRotation: Number((sign() * range(3, 9)).toFixed(2)),
    floralMotif: pickOne(FLORAL_MOTIFS),
    hasFloral: rng() < 0.55,
  };
}

export { createRng };
