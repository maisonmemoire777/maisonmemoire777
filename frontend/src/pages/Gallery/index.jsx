import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { COLLECTIONS } from '../../utils/galleryModel'
import { useGallery } from '../../hooks/useGallery'
import VintageJournalCover from './components/VintageJournalCover'
import ScrapbookSpread from './components/ScrapbookSpread'
import MemoryEditor from './components/MemoryEditor'
import MemoryViewer from './components/MemoryViewer'
import './Gallery.css'

const Gallery = () => {
  const gallery = useGallery()
  const [opened, setOpened] = useState(false)
  const [editing, setEditing] = useState(null)
  const [viewing, setViewing] = useState(null)
  const [activeCollection, setActiveCollection] = useState(COLLECTIONS[0].id)

  const handleAdd = (collectionId) => {
    const m = gallery.add({ collectionId, title: 'New Memory', story: '' })
    setEditing(m.id)
  }

  const currentMemory = editing ? gallery.memories.find(m => m.id === editing) : null
  const viewingMemory = viewing ? gallery.memories.find(m => m.id === viewing) : null

  return (
    <div className="gallery-scene min-h-screen bg-[#f4ebd9] overflow-hidden">
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div
            key="cover"
            exit={{ opacity: 0, transition: { duration: 0.8, delay: 0.5 } }}
            className="flex items-center justify-center min-h-screen"
          >
            <VintageJournalCover onOpen={() => setOpened(true)} />
          </motion.div>
        ) : (
          <motion.div
            key="spread"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="p-6"
          >
            <ScrapbookSpread
              collections={COLLECTIONS}
              activeCollection={activeCollection}
              setActiveCollection={setActiveCollection}
              memories={gallery.memories.filter(m => m.collectionId === activeCollection)}
              onAdd={() => handleAdd(activeCollection)}
              onEdit={(id) => setEditing(id)}
              onView={(id) => setViewing(id)}
              onDelete={(id) => gallery.remove(id)}
              onClose={() => setOpened(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {editing && currentMemory && (
        <MemoryEditor
          memory={currentMemory}
          onSave={(patch) => { gallery.update(editing, patch); setEditing(null) }}
          onCancel={() => setEditing(null)}
        />
      )}
      {viewing && viewingMemory && (
        <MemoryViewer
          memory={viewingMemory}
          onPromote={(image, story) => { gallery.promote(viewing, image, story); setViewing(null) }}
          onClose={() => setViewing(null)}
        />
      )}
    </div>
  )
}

export default Gallery
