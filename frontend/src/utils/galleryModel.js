export const COLLECTIONS = [
  { id: 'before-we-meet', title: 'Before We Meet', subtitle: 'Dreams waiting to happen', number: '01' },
  { id: 'places-well-go', title: 'Places We\'ll Go', subtitle: 'Places you dream of visiting', number: '02' },
  { id: 'our-real-memories', title: 'Our Real Memories', subtitle: 'For the future', number: '03' },
]

export const createMemory = (overrides = {}) => ({
  id: crypto.randomUUID(),
  collectionId: 'before-we-meet',
  title: 'Untitled Memory',
  date: '',
  story: '',
  originalStory: '',
  image: null,
  dreamed: false,
  linkedLetterId: null,
  createdAt: Date.now(),
  ...overrides,
})

export const loadMemories = () => {
  try {
    return JSON.parse(localStorage.getItem('uwm_gallery_memories') || '[]')
  } catch {
    return []
  }
}

export const saveMemories = (memories) => {
  localStorage.setItem('uwm_gallery_memories', JSON.stringify(memories))
}
