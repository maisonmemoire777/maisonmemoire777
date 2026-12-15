import {
  ENVELOPE_STYLES,
  PAPER_STYLES,
  WAX_SEAL_COLORS,
  VISIBILITY_OPTIONS,
} from '../constants/letters';
import {
  DEFAULT_ALIGNMENT,
  DEFAULT_FONT,
  DEFAULT_FONT_COLOR,
  DEFAULT_FONT_SIZE,
  DEFAULT_LINE_SPACING,
  FONT_COLORS,
  FONT_FAMILIES,
  FONT_SIZES,
} from '../constants/typography';
import { createId } from './id';
import { sanitizeLetterHtml } from './letterContent';
import { toDateInputValue } from './letterDate';

export const CURRENT_USER_ID = 'owner-sri';

const VALUES = {
  paperStyle: PAPER_STYLES.map((style) => style.value),
  envelopeStyle: ENVELOPE_STYLES.map((style) => style.value),
  waxSealColor: WAX_SEAL_COLORS.map((color) => color.value),
  visibility: VISIBILITY_OPTIONS.map((option) => option.value),
  fontFamily: FONT_FAMILIES.map((font) => font.value),
  fontSize: FONT_SIZES.map((size) => size.value),
  fontColor: FONT_COLORS.map((color) => color.value),
  alignment: ['left', 'center', 'right', 'justify'],
  lineSpacing: ['tight', 'normal', 'relaxed', 'loose'],
};

function pick(value, allowed, fallback) {
  return allowed.includes(value) ? value : fallback;
}

function pickColor(value, allowed, fallback) {
  if (typeof value === 'string' && /^#[0-9a-f]{3,8}$/i.test(value)) return value;
  return pick(value, allowed, fallback);
}

function toTags(value) {
  if (!Array.isArray(value)) return [];
  return value
    .filter((tag) => typeof tag === 'string' && tag.trim())
    .map((tag) => tag.trim().toLowerCase());
}

export function letterDefaults() {
  return {
    title: '',
    recipient: '',
    content: '',
    signature: 'Sri',
    fontFamily: DEFAULT_FONT,
    fontSize: DEFAULT_FONT_SIZE,
    fontColor: DEFAULT_FONT_COLOR,
    alignment: DEFAULT_ALIGNMENT,
    lineSpacing: DEFAULT_LINE_SPACING,
    paperStyle: 'classicCream',
    envelopeStyle: 'auto',
    artSlot: null,
    waxSealColor: 'burgundy',
    letterDate: toDateInputValue(new Date()),
    mood: 'Love',
    tags: [],
    isFavorite: false,
    isDraft: true,
    visibility: 'onlyMe',
    unlockAt: null,
  };
}

export function createEmptyLetter(overrides = {}) {
  const now = new Date().toISOString();
  return {
    ...letterDefaults(),
    ...overrides,
    id: createId(),
    authorId: CURRENT_USER_ID,
    createdAt: now,
    updatedAt: now,
  };
}

/**
 * Older sample data and future API payloads use different key names, so every
 * letter is funnelled through one shape before it reaches the UI.
 */
export function normalizeLetter(raw) {
  if (!raw || typeof raw !== 'object') return null;

  const defaults = letterDefaults();
  const createdAt = raw.createdAt || new Date().toISOString();

  return {
    id: String(raw.id ?? createId()),
    title: typeof raw.title === 'string' ? raw.title : defaults.title,
    recipient: typeof raw.recipient === 'string' ? raw.recipient : '',
    content: sanitizeLetterHtml(raw.content),
    signature:
      typeof raw.signature === 'string' && raw.signature.trim()
        ? raw.signature.trim()
        : defaults.signature,
    fontFamily: pick(raw.fontFamily ?? raw.font, VALUES.fontFamily, defaults.fontFamily),
    fontSize: pick(raw.fontSize, VALUES.fontSize, defaults.fontSize),
    fontColor: pickColor(raw.fontColor, VALUES.fontColor, defaults.fontColor),
    alignment: pick(raw.alignment, VALUES.alignment, defaults.alignment),
    lineSpacing: pick(raw.lineSpacing, VALUES.lineSpacing, defaults.lineSpacing),
    paperStyle: pick(raw.paperStyle, VALUES.paperStyle, defaults.paperStyle),
    envelopeStyle: pick(raw.envelopeStyle, VALUES.envelopeStyle, defaults.envelopeStyle),
    artSlot: Number.isInteger(raw.artSlot) ? raw.artSlot : defaults.artSlot,
    waxSealColor: pick(raw.waxSealColor, VALUES.waxSealColor, defaults.waxSealColor),
    letterDate: toDateInputValue(raw.letterDate || raw.date || createdAt),
    mood: typeof raw.mood === 'string' && raw.mood ? raw.mood : defaults.mood,
    tags: toTags(raw.tags),
    isFavorite: Boolean(raw.isFavorite ?? raw.favorite),
    isDraft: Boolean(raw.isDraft),
    visibility: pick(raw.visibility, VALUES.visibility, defaults.visibility),
    unlockAt:
      typeof raw.unlockAt === 'string' && raw.unlockAt.trim()
        ? raw.unlockAt.trim()
        : null,
    authorId: raw.authorId || CURRENT_USER_ID,
    createdAt,
    updatedAt: raw.updatedAt || createdAt,
  };
}

/** Fields the editor is allowed to send back to the service. */
export function letterPayload(input = {}) {
  const defaults = letterDefaults();
  return {
    title: (input.title || '').trim(),
    recipient: (input.recipient || '').trim(),
    content: sanitizeLetterHtml(input.content),
    signature: (input.signature || '').trim(),
    fontFamily: pick(input.fontFamily, VALUES.fontFamily, defaults.fontFamily),
    fontSize: pick(input.fontSize, VALUES.fontSize, defaults.fontSize),
    fontColor: pickColor(input.fontColor, VALUES.fontColor, defaults.fontColor),
    alignment: pick(input.alignment, VALUES.alignment, defaults.alignment),
    lineSpacing: pick(input.lineSpacing, VALUES.lineSpacing, defaults.lineSpacing),
    paperStyle: pick(input.paperStyle, VALUES.paperStyle, defaults.paperStyle),
    envelopeStyle: pick(input.envelopeStyle, VALUES.envelopeStyle, defaults.envelopeStyle),
    artSlot: Number.isInteger(input.artSlot) ? input.artSlot : defaults.artSlot,
    waxSealColor: pick(input.waxSealColor, VALUES.waxSealColor, defaults.waxSealColor),
    letterDate: toDateInputValue(input.letterDate),
    mood: input.mood || defaults.mood,
    tags: toTags(input.tags),
    isFavorite: Boolean(input.isFavorite),
    isDraft: Boolean(input.isDraft),
    visibility: pick(input.visibility, VALUES.visibility, defaults.visibility),
    unlockAt:
      typeof input.unlockAt === 'string' && input.unlockAt.trim()
        ? input.unlockAt.trim()
        : null,
  };
}

/** True if the letter has an unlockAt date and it is in the future. */
export function isLetterLocked(letter) {
  if (!letter?.unlockAt) return false;
  const unlock = new Date(letter.unlockAt).getTime();
  if (Number.isNaN(unlock)) return false;
  return unlock > Date.now();
}

/** Days until unlock (0 if unlocked or missing). */
export function daysUntilUnlock(letter) {
  if (!letter?.unlockAt) return 0;
  const unlock = new Date(letter.unlockAt).getTime();
  if (Number.isNaN(unlock)) return 0;
  const diff = unlock - Date.now();
  return diff > 0 ? Math.ceil(diff / 86400000) : 0;
}
