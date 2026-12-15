import { supabase, isSupabaseConfigured } from '../lib/supabase';

/**
 * Upload a compressed image (data URL) to Supabase Storage.
 * Returns a public URL that persists across sessions.
 * Falls back to the data URL itself when Supabase isn't configured.
 */
export async function uploadMemoryPhoto(dataUrl, memoryId) {
  if (!isSupabaseConfigured) return dataUrl;

  const { data: userData, error: userErr } = await supabase.auth.getUser();
  if (userErr || !userData.user) throw new Error('Not authenticated');

  // Convert data URL → Blob
  const res = await fetch(dataUrl);
  const blob = await res.blob();

  const ext = blob.type.split('/')[1] || 'jpg';
  const path = `${userData.user.id}/${memoryId}.${ext}`;

  const { error } = await supabase.storage
    .from('memory-photos')
    .upload(path, blob, { upsert: true, contentType: blob.type });
  if (error) throw error;

  // Signed URL valid for 1 year
  const { data: signed, error: signErr } = await supabase.storage
    .from('memory-photos')
    .createSignedUrl(path, 60 * 60 * 24 * 365);
  if (signErr) throw signErr;

  return signed.signedUrl;
}
