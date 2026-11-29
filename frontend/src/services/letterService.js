import sampleLetters from '../data/sampleLetters';
import {
  createEmptyLetter,
  letterPayload,
  normalizeLetter,
} from '../utils/letterModel';

const STORAGE_KEY = 'untilWeMeet.letters.v2';
const LEGACY_STORAGE_KEY = 'untilWeMeet_letters';

function delay(value) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), 120);
  });
}

/**
 * Envelope artwork is handed out in rotation, so every picture in the box gets
 * used across the collection. Letters that arrived before this existed, or that
 * never got a slot, are filled in here on read.
 */
function nextSlot(letters) {
  return letters.reduce(
    (max, letter) => (Number.isInteger(letter.artSlot) ? Math.max(max, letter.artSlot + 1) : max),
    0,
  );
}

function readStorage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) return withSlots(parsed);
    }

    const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacy) {
      const parsed = JSON.parse(legacy);
      if (Array.isArray(parsed)) return withSlots(parsed);
    }
  } catch {
    // fall through to sample data
  }
  return withSlots(sampleLetters);
}

/** Normalise a stored payload, then hand out any missing artwork slots. */
function withSlots(raw) {
  const letters = raw.map(normalizeLetter).filter(Boolean);
  let next = 0;
  const filled = letters.map((letter) => {
    if (Number.isInteger(letter.artSlot)) {
      next = Math.max(next, letter.artSlot + 1);
      return letter;
    }
    return { ...letter, artSlot: next++ };
  });
  return filled;
}

function writeStorage(letters) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(letters));
  } catch {
    // storage unavailable — the app keeps working in memory
  }
}

/**
 * Local, promise-based letter storage. Every method mirrors a REST call so the
 * module can be swapped for an axios client when the backend is ready without
 * touching a single component.
 */
export const letterService = {
  async list() {
    return delay(readStorage());
  },

  async get(id) {
    const letters = readStorage();
    return delay(letters.find((letter) => letter.id === id) || null);
  },

  /** The artwork slot a new letter will get, so previews match the desk. */
  async peekNextSlot() {
    return delay(nextSlot(readStorage()));
  },

  async create(data) {
    const letters = readStorage();
    const letter = normalizeLetter({
      ...createEmptyLetter(),
      ...letterPayload(data),
      isDraft: data.isDraft !== false,
      artSlot: nextSlot(letters),
    });
    const next = [letter, ...letters];
    writeStorage(next);
    return delay(letter);
  },

  async update(id, data) {
    const letters = readStorage();
    const index = letters.findIndex((letter) => letter.id === id);
    if (index === -1) return delay(null);

    const updated = normalizeLetter({
      ...letters[index],
      ...letterPayload({ ...letters[index], ...data }),
      id,
      authorId: letters[index].authorId,
      createdAt: letters[index].createdAt,
      updatedAt: new Date().toISOString(),
    });

    const next = [...letters];
    next[index] = updated;
    writeStorage(next);
    return delay(updated);
  },

  async remove(id) {
    const next = readStorage().filter((letter) => letter.id !== id);
    writeStorage(next);
    return delay(true);
  },
};

export default letterService;
