import { supabase, isSupabaseConfigured } from '../lib/supabase';

const LS_KEY = 'uwm_gallery_memories';
const readLS = () => {
  try { return JSON.parse(localStorage.getItem(LS_KEY) || '[]'); } catch { return []; }
};
const writeLS = (m) => {
  try { localStorage.setItem(LS_KEY, JSON.stringify(m)); } catch {}
};

// ── Row ↔ model ──
function rowToMemory(row) {
  return {
    id: row.id,
    collectionId: row.collection_id,
    title: row.title,
    date: row.date,
    story: row.story,
    originalStory: row.original_story,
    image: row.image_url,
    dreamed: row.dreamed,
    linkedLetterId: row.linked_letter_id,
    status: row.status,
    createdAt: row.created_at,
  };
}

function memoryToRow(mem, userId) {
  return {
    user_id: userId,
    collection_id: mem.collectionId || 'before-we-meet',
    title: mem.title || 'Untitled Memory',
    date: mem.date || '',
    story: mem.story || '',
    original_story: mem.originalStory || '',
    image_url: mem.image || null,
    dreamed: Boolean(mem.dreamed),
    linked_letter_id: mem.linkedLetterId || null,
    status: mem.status || null,
  };
}

export const galleryService = {
  async list() {
    if (!isSupabaseConfigured) return readLS();
    const { data, error } = await supabase
      .from('memories')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return (data || []).map(rowToMemory);
  },

  async add(memory) {
    if (!isSupabaseConfigured) {
      const all = readLS();
      const m = { id: crypto.randomUUID(), createdAt: Date.now(), ...memory };
      all.push(m);
      writeLS(all);
      return m;
    }

    const { data: userData, error: userErr } = await supabase.auth.getUser();
    if (userErr || !userData.user) throw new Error('Not authenticated');

    const row = memoryToRow(memory, userData.user.id);
    const { data, error } = await supabase
      .from('memories')
      .insert(row)
      .select()
      .single();
    if (error) throw error;
    return rowToMemory(data);
  },

  async update(id, patch) {
    if (!isSupabaseConfigured) {
      const all = readLS();
      const idx = all.findIndex((m) => m.id === id);
      if (idx === -1) return null;
      all[idx] = { ...all[idx], ...patch };
      writeLS(all);
      return all[idx];
    }

    const row = {};
    if ('collectionId' in patch) row.collection_id = patch.collectionId;
    if ('title' in patch) row.title = patch.title;
    if ('date' in patch) row.date = patch.date;
    if ('story' in patch) row.story = patch.story;
    if ('image' in patch) row.image_url = patch.image;
    if ('dreamed' in patch) row.dreamed = patch.dreamed;
    if ('linkedLetterId' in patch) row.linked_letter_id = patch.linkedLetterId;

    const { data, error } = await supabase
      .from('memories')
      .update(row)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data ? rowToMemory(data) : null;
  },

  async remove(id) {
    if (!isSupabaseConfigured) {
      writeLS(readLS().filter((m) => m.id !== id));
      return;
    }
    const { error } = await supabase.from('memories').delete().eq('id', id);
    if (error) throw error;
  },

  async promoteDream(id, image, story) {
    const patch = {
      dreamed: false,
      status: 'We made it',
      date: new Date().toISOString().slice(0, 10),
    };
    if (image) patch.image = image;
    if (story) patch.story = story;
    return this.update(id, patch);
  },
};
