import { useState, useEffect, useCallback } from 'react'
import { galleryService } from '../services/galleryService'

export const useGallery = () => {
  const [memories, setMemories] = useState([])

  const refresh = useCallback(async () => {
    const list = await galleryService.list()
    setMemories(Array.isArray(list) ? list : [])
  }, [])

  useEffect(() => {
    refresh().catch(() => setMemories([]))
  }, [refresh])

  const add = useCallback(async (m) => {
    const created = await galleryService.add(m)
    await refresh()
    return created
  }, [refresh])

  const update = useCallback(async (id, patch) => {
    await galleryService.update(id, patch)
    await refresh()
  }, [refresh])

  const remove = useCallback(async (id) => {
    await galleryService.remove(id)
    await refresh()
  }, [refresh])

  const promote = useCallback(async (id, image, story) => {
    await galleryService.promoteDream(id, image, story)
    await refresh()
  }, [refresh])

  return { memories, add, update, remove, promote, refresh }
}
