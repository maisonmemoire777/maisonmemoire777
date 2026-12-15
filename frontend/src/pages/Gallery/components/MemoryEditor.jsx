import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { letterService } from '../../../services/letterService'

const MemoryEditor = ({ memory, onSave, onCancel }) => {
  const [title, setTitle] = useState(memory.title || '')
  const [date, setDate] = useState(memory.date || '')
  const [story, setStory] = useState(memory.story || '')
  const [image, setImage] = useState(memory.image || '')
  const [linkedLetterId, setLinkedLetterId] = useState(memory.linkedLetterId || '')
  const [letters, setLetters] = useState([])

  useEffect(() => {
    letterService.list().then(setLetters).catch(() => setLetters([]))
  }, [])

  const handleImage = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setImage(reader.result)
    reader.readAsDataURL(file)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
    >
      <motion.div
        initial={{ y: 50, scale: 0.9 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, scale: 0.9 }}
        className="paper-texture shadow-2xl rounded-sm p-8 w-full max-w-3xl max-h-[90vh] overflow-y-auto relative"
      >
        <div className="absolute top-0 left-0 w-24 h-8 bg-white/40 rotate-[-45deg] -translate-x-8 -translate-y-4 shadow-sm"></div>
        <div className="absolute bottom-0 right-0 w-24 h-8 bg-white/40 rotate-[-45deg] translate-x-8 translate-y-4 shadow-sm"></div>

        <h2 className="font-['Playfair_Display'] text-3xl text-[#5d4037] mb-6 border-b border-[#d4c3a3] pb-2">Edit Memory</h2>

        <div className="space-y-6">
          <div>
            <label className="block text-xs font-['Poppins'] uppercase tracking-wider text-[#a68b6c] mb-1">Title</label>
            <input
              value={title} onChange={e => setTitle(e.target.value)}
              className="w-full font-['Dancing_Script'] text-3xl text-[#3e2723] bg-transparent border-b-2 border-[#e8dcc6] focus:border-[#c5a059] outline-none pb-1 transition-colors placeholder-[#d4c3a3]"
              placeholder="Give this memory a name..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-['Poppins'] uppercase tracking-wider text-[#a68b6c] mb-1">Date</label>
              <input
                type="date" value={date} onChange={e => setDate(e.target.value)}
                className="w-full font-['Cormorant_Garamond'] text-lg text-[#3e2723] bg-transparent border-b border-[#e8dcc6] focus:border-[#c5a059] outline-none pb-1"
              />
            </div>
            <div>
              <label className="block text-xs font-['Poppins'] uppercase tracking-wider text-[#a68b6c] mb-1">Linked Letter</label>
              <select
                value={linkedLetterId} onChange={e => setLinkedLetterId(e.target.value)}
                className="w-full font-['Cormorant_Garamond'] text-lg text-[#3e2723] bg-transparent border-b border-[#e8dcc6] focus:border-[#c5a059] outline-none pb-1"
              >
                <option value="">None</option>
                {letters.map(l => <option key={l.id} value={l.id}>{l.title || 'Untitled Letter'}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-['Poppins'] uppercase tracking-wider text-[#a68b6c] mb-2">Photograph</label>
            <div className="flex items-center gap-4">
              <label className="cursor-pointer bg-[#e8dcc6] hover:bg-[#d4c3a3] text-[#5d4037] px-4 py-2 rounded-sm font-['Poppins'] text-sm transition-colors shadow-sm">
                Upload Image
                <input type="file" accept="image/*" onChange={handleImage} className="hidden" />
              </label>
              {image && <img src={image} alt="Preview" className="h-16 w-16 object-cover border-2 border-white shadow-md rotate-2" />}
            </div>
          </div>

          <div>
            <label className="block text-xs font-['Poppins'] uppercase tracking-wider text-[#a68b6c] mb-1">The Story</label>
            <textarea
              value={story} onChange={e => setStory(e.target.value)} rows={8}
              className="w-full font-['Cormorant_Garamond'] text-xl leading-relaxed text-[#3e2723] bg-transparent border border-[#e8dcc6] rounded p-4 focus:border-[#c5a059] outline-none resize-none"
              placeholder="Write down the details you never want to forget..."
              style={{ backgroundImage: 'repeating-linear-gradient(transparent, transparent 31px, #e8dcc6 31px, #e8dcc6 32px)', lineHeight: '32px' }}
            />
          </div>
        </div>

        <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-[#e8dcc6]">
          <button onClick={onCancel} className="px-6 py-2 font-['Poppins'] text-sm text-[#a68b6c] hover:text-[#5d4037] transition-colors">Cancel</button>
          <button onClick={() => onSave({ title, date, story, image, linkedLetterId })} className="px-8 py-2 bg-[#5d4037] text-[#f4ebd9] font-['Poppins'] text-sm tracking-wider uppercase rounded-sm shadow-md hover:bg-[#3e2723] transition-colors">
            Save Memory
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default MemoryEditor
