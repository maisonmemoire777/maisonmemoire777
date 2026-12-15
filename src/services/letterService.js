import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { normalizeLetter, createEmptyLetter, letterPayload } from '../utils/letterModel';

// ── localStorage fallback (used when Supabase env vars are missing) ──
const LS_KEY = 'untilWeMeet.letters.v2';
const readLS = () => {
  try { return JSON.parse(localStorage.getItem(LS_KEY) || '[]'); } catch { return []; }
};
const writeLS = (letters) => {
  try { localStorage.setItem(LS_KEY, JSON.stringify(letters)); } catch {}
};

// ── Row ↔ model mapping ──
function rowToLetter(row) {
  return normalizeLetter({
    id: row.id,
    title: row.title,
    recipient: row.recipient,
    content: row.content,
    signature: row.signature,
    fontFamily: row.font_family,
    fontSize: row.font_size,
    fontColor: row.font_color,
    alignment: row.alignment,
    lineSpacing: row.line_spacing,
    paperStyle: row.paper_style,
    envelopeStyle: row.envelope_style,
    artSlot: row.art_slot,
    waxSealColor: row.wax_seal_color,
    letterDate: row.letter_date,
    mood: row.mood,
    tags: row.tags,
    isFavorite: row.is_favorite,
    isDraft: row.is_draft,
    visibility: row.visibility,
    unlockAt: row.unlock_at,
    authorId: row.author_id,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  });
}

function letterToRow(letter, userId) {
  return {
    user_id: userId,
    title: letter.title || '',
    recipient: letter.recipient || '',
    content: letter.content || '',
    signature: letter.signature || 'Sri',
    font_family: letter.fontFamily,
    font_size: letter.fontSize,
    font_color: letter.fontColor,
    alignment: letter.alignment,
    line_spacing: letter.lineSpacing,
    paper_style: letter.paperStyle,
    envelope_style: letter.envelopeStyle,
    art_slot: letter.artSlot,
    wax_seal_color: letter.waxSealColor,
    letter_date: letter.letterDate,
    mood: letter.mood,
    tags: letter.tags || [],
    is_favorite: Boolean(letter.isFavorite),
    is_draft: Boolean(letter.isDraft),
    visibility: letter.visibility,
    unlock_at: letter.unlockAt || null,
    author_id: letter.authorId || 'owner',
  };
}

// ── Service ──
export const letterService = {
  async list() {
    if (!isSupabaseConfigured) {
      return readLS().map(normalizeLetter).filter(Boolean);
    }
    const { data, error } = await supabase
      .from('letters')
      .select('*')
      .order('updated_at', { ascending: false });
    if (error) throw error;
    return (data || []).map(rowToLetter);
  },

  async get(id) {
    if (!isSupabaseConfigured) {
      return readLS().find((l) => l.id === id) || null;
    }
    const { data, error } = await supabase
      .from('letters')
      .select('*')
      .eq('id', id)
      .maybeSingle();
    if (error) throw error;
    return data ? rowToLetter(data) : null;
  },

  async peekNextSlot() {
    const all = await this.list();
    return all.reduce(
      (max, l) => (Number.isInteger(l.artSlot) ? Math.max(max, l.artSlot + 1) : max),
      0,
    );
  },

  async create(data) {
    if (!isSupabaseConfigured) {
      const letters = readLS();
      const letter = normalizeLetter({
        ...createEmptyLetter(),
        ...letterPayload(data),
        isDraft: data.isDraft !== false,
        artSlot: letters.reduce((m, l) => Math.max(m, (l.artSlot || 0) + 1), 0),
      });
      writeLS([letter, ...letters]);
      return letter;
    }

    const { data: userData, error: userErr } = await supabase.auth.getUser();
    if (userErr || !userData.user) throw new Error('Not authenticated');

    const letter = {
      ...createEmptyLetter(),
      ...letterPayload(data),
      isDraft: data.isDraft !== false,
      artSlot: await this.peekNextSlot(),
    };
    const row = letterToRow(letter, userData.user.id);

    const { data: inserted, error } = await supabase
      .from('letters')
      .insert(row)
      .select()
      .single();
    if (error) throw error;
    return rowToLetter(inserted);
  },

  async update(id, data) {
    if (!isSupabaseConfigured) {
      const letters = readLS();
      const idx = letters.findIndex((l) => l.id === id);
      if (idx === -1) return null;
      const merged = normalizeLetter({
        ...letters[idx],
        ...letterPayload({ ...letters[idx], ...data }),
        id,
        updatedAt: new Date().toISOString(),
      });
      const next = [...letters];
      next[idx] = merged;
      writeLS(next);
      return merged;
    }

    const { data: userData, error: userErr } = await supabase.auth.getUser();
    if (userErr || !userData.user) throw new Error('Not authenticated');

    const existing = await this.get(id);
    if (!existing) return null;
    const merged = normalizeLetter({ ...existing, ...data, id });
    const row = letterToRow(merged, userData.user.id);

    const { data: updated, error } = await supabase
      .from('letters')
      .update(row)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return rowToLetter(updated);
  },

  async remove(id) {
    if (!isSupabaseConfigured) {
      writeLS(readLS().filter((l) => l.id !== id));
      return true;
    }
    const { error } = await supabase.from('letters').delete().eq('id', id);
    if (error) throw error;
    return true;
  },
};

export default letterService;
