import { useState, useCallback } from 'react'
import { galleryService } from '../services/galleryService'

export const useGallery = () => {
  const [memories, setMemories] = useState(() => galleryService.list())

  const refresh = useCallback(() => setMemories(galleryService.list()), [])

  const add = useCallback((m) => { galleryService.add(m); refresh() }, [refresh])
  const update = useCallback((id, patch) => { galleryService.update(id, patch); refresh() }, [refresh])
  const remove = useCallback((id) => { galleryService.remove(id); refresh() }, [refresh])
  const promote = useCallback((id, image, story) => { galleryService.promoteDream(id, image, story); refresh() }, [refresh])

  return { memories, add, update, remove, promote, refresh }
}
