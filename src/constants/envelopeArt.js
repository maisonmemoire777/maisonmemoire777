import { Envelopes } from '../assets';

/**
 * Measurements taken from the artwork itself (see the note at the bottom of
 * this file). Each entry records the envelope silhouette inside its PNG — the
 * transparent margins are cropped away so the shape always fills its frame —
 * plus `flapApex`, the point on the vertical centre line where the picture's
 * own flap seams meet. That single number is what lets the artwork open.
 *
 * `flapConfidence` is how strongly the detected seam lines stood out against
 * the image's median edge energy. Above ~3 the seams are drawn clearly and the
 * detected apex can be trusted as-is. Below that the picture is a decorative
 * flat-lay rather than a symmetric envelope, so nudge `flapApex` by eye.
 */
export const ENVELOPE_ART = {
  envelope1: {
    src: Envelopes.envelope1,
    canvas: { width: 736, height: 736 },
    inset: { x: 43, y: 113, width: 647, height: 520 },
    aspect: 1.2442,
    flapApex: 0.62,
    flapConfidence: 1.76,
    tint: '#d4b07f',
  },
  envelope2: {
    src: Envelopes.envelope2,
    canvas: { width: 735, height: 630 },
    inset: { x: 138, y: 120, width: 469, height: 434 },
    aspect: 1.0806,
    flapApex: 0.7,
    flapConfidence: 5.37,
    tint: '#e1cfb9',
  },
  envelope3: {
    src: Envelopes.envelope3,
    canvas: { width: 735, height: 511 },
    inset: { x: 16, y: 15, width: 704, height: 481 },
    aspect: 1.4636,
    flapApex: 0.59,
    flapConfidence: 1.48,
    tint: '#bb9774',
  },
  envelope4: {
    src: Envelopes.envelope4,
    canvas: { width: 736, height: 736 },
    inset: { x: 125, y: 185, width: 494, height: 377 },
    aspect: 1.3103,
    flapApex: 0.64,
    flapConfidence: 1.93,
    tint: '#cfa778',
  },
  envelope5: {
    src: Envelopes.envelope5,
    canvas: { width: 640, height: 640 },
    inset: { x: 50, y: 45, width: 542, height: 509 },
    aspect: 1.0648,
    flapApex: 0.6,
    flapConfidence: 0.94,
    tint: '#653b35',
  },
  envelope6: {
    src: Envelopes.envelope6,
    canvas: { width: 640, height: 640 },
    inset: { x: 53, y: 60, width: 528, height: 493 },
    aspect: 1.071,
    flapApex: 0.55,
    flapConfidence: 1.59,
    tint: '#a49287',
  },
};

/**
 * Which picture backs each envelope style. Swap the keys here if a different
 * picture suits a style better — nothing else needs to change.
 */
/**
 * Which picture backs each named style. Swap the keys here if a different
 * picture suits a style better — nothing else needs to change.
 */
export const STYLE_ART = {
  classic: 'envelope1',
  vintage: 'envelope3',
  floral: 'envelope4',
  romantic: 'envelope5',
  minimal: 'envelope2',
};

/** Every picture in the box, not bound to any one style. */
export const AUTO_POOL = Object.keys(ENVELOPE_ART);

/**
 * A fixed shuffle of the pool. Letters are handed successive slots, so any six
 * consecutive letters show six different envelopes — the whole collection is
 * always mixed, and the mix never reshuffles when the list is re-sorted.
 */
function shuffledPool(seed = 'until-we-meet') {
  let state = 2166136261 >>> 0;
  for (let i = 0; i < seed.length; i += 1) {
    state = (state ^ seed.charCodeAt(i)) >>> 0;
    state = Math.imul(state, 16777619) >>> 0;
  }
  const next = () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0xffffffff;
  };
  const pool = [...AUTO_POOL];
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(next() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool;
}

export const AUTO_SEQUENCE = shuffledPool();

/** Restrict an `inset`-framed PNG to just the envelope silhouette. */
export function artAspect(art) {
  return `${art.aspect}`;
}

/**
 * Position the artwork inside a container. `scale` is the container's height
 * as a fraction of the envelope's own height (the flap strip is a fraction of
 * it), and percentages resolve against the container, so the vertical offset
 * has to be divided back out to land on the same pixels.
 */
export function artImageStyle(art, scale = 1) {
  const { canvas, inset } = art;
  return {
    width: `${(canvas.width / inset.width) * 100}%`,
    left: `${(-inset.x / inset.width) * 100}%`,
    top: `${(-inset.y / inset.height) * 100 * scale}%`,
    height: 'auto',
  };
}

export function getEnvelopeArt(style) {
  return ENVELOPE_ART[STYLE_ART[style]] || null;
}

/**
 * The artwork a letter sits in.
 *
 * Named styles always win. With `auto` the letter's own `artSlot` decides,
 * which is assigned once when the letter is written and stored with it — so the
 * desk, the opening animation and the editor preview always agree, and
 * re-sorting or filtering the collection never reshuffles an envelope.
 */
export function envelopeArtFor(letter) {
  const style = letter?.envelopeStyle;

  if (style && style !== 'auto') {
    return ENVELOPE_ART[STYLE_ART[style]] || null;
  }

  const slot = Number.isInteger(letter?.artSlot) ? letter.artSlot : 0;
  return ENVELOPE_ART[AUTO_SEQUENCE[Math.abs(slot) % AUTO_SEQUENCE.length]] || null;
}

// Measurement notes:
//   node src/scripts/measure-envelope-art.mjs
// The alpha bounding box gives the silhouette; the flap apex comes from a
// Hough-style search that scores every candidate point by the mean edge energy
// along the two straight seams running from the top corners to the centre line.
