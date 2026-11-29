import { loadMemories, saveMemories, createMemory } from '../utils/galleryModel'

export const galleryService = {
  list: () => loadMemories(),
  add: (memory) => {
    const memories = loadMemories()
    const m = createMemory(memory)
    memories.push(m)
    saveMemories(memories)
    return m
  },
  update: (id, patch) => {
    const memories = loadMemories()
    const idx = memories.findIndex(m => m.id === id)
    if (idx === -1) return null
    memories[idx] = { ...memories[idx], ...patch }
    saveMemories(memories)
    return memories[idx]
  },
  remove: (id) => {
    const memories = loadMemories().filter(m => m.id !== id)
    saveMemories(memories)
  },
  promoteDream: (id, image, story) => {
    const memories = loadMemories()
    const idx = memories.findIndex(m => m.id === id)
    if (idx === -1) return null
    memories[idx] = { ...memories[idx], originalStory: memories[idx].story, image, story, dreamed: false, status: 'We made it', date: new Date().toISOString().slice(0, 10) }
    saveMemories(memories)
    return memories[idx]
  },
}
