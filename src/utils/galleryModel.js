import { galleryService } from '../services/galleryService'

export const COLLECTIONS = [
  { id: 'before-we-meet', title: 'Before We Meet', subtitle: 'Dreams waiting to happen', number: '01' },
  { id: 'places-well-go', title: 'Places We\'ll Go', subtitle: 'Places you dream of visiting', number: '02' },
  { id: 'our-real-memories', title: 'Our Real Memories', subtitle: 'For the future', number: '03' },
]

export const GALLERY_QUOTA_ERROR = 'GALLERY_QUOTA_EXCEEDED'

export function normalizeGalleryMemory(raw) {
  if (!raw || typeof raw !== 'object') return null
  return {
    id: raw.id ?? crypto.randomUUID(),
    title: raw.title ?? '',
    date: raw.date ?? '',
    story: raw.story ?? '',
    image: raw.image ?? '',
    linkedLetterId: raw.linkedLetterId ?? '',
    dreamed: raw.dreamed ?? false,
    originalStory: raw.originalStory ?? '',
    promotedAt: raw.promotedAt ?? null,
    createdAt: raw.createdAt ?? new Date().toISOString(),
    updatedAt: raw.updatedAt ?? new Date().toISOString(),
  }
}

export async function loadGalleryMemories() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      const seeded = galleryService.seed()
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded))
      return seeded.map(normalizeGalleryMemory).filter(Boolean)
    }
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.map(normalizeGalleryMemory).filter(Boolean)
  } catch {
    return []
  }
}

export async function saveGalleryMemories(memories) {
  const normalized = memories.map(normalizeGalleryMemory).filter(Boolean)
  const payload = JSON.stringify(normalized)
  try {
    localStorage.setItem(STORAGE_KEY, payload)
    return { ok: true }
  } catch (err) {
    // Quota exceeded — try dropping images and retry once.
    if (err && (err.name === 'QuotaExceededError' || err.code === 22)) {
      const stripped = normalized.map(m => ({ ...m, image: '' }))
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(stripped))
        return { ok: false, reason: GALLERY_QUOTA_ERROR, stripped: true }
      } catch {
        return { ok: false, reason: GALLERY_QUOTA_ERROR, stripped: false }
      }
    }
    return { ok: false, reason: 'unknown' }
  }
}

export function createGalleryMemory(input = {}) {
  const now = new Date().toISOString()
  return normalizeGalleryMemory({
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
    dreamed: false,
    ...input,
  })
}

export function updateGalleryMemory(existing, patch) {
  return normalizeGalleryMemory({
    ...existing,
    ...patch,
    id: existing.id,
    updatedAt: new Date().toISOString(),
  })
}