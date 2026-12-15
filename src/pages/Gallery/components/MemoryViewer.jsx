import { useState } from 'react'
import { motion } from 'framer-motion'
import { Pages, Polaroids, Tapes, PressedFlowers, Seals, Clips } from '../../../assets'
import { compressImage } from '../../../utils/compressImage'

const MemoryViewer = ({ memory, onPromote, onClose }) => {
  const [image, setImage] = useState(null)
  const [story, setStory] = useState('')
  const [isCompressing, setIsCompressing] = useState(false)
  const [error, setError] = useState('')

  const handleImage = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setError('')
    setIsCompressing(true)
    try {
      const dataUrl = await compressImage(file)
      setImage(dataUrl)
    } catch (err) {
      console.error(err)
      setError('Could not prepare that image. Try a smaller photo.')
    } finally {
      setIsCompressing(false)
    }
  }

  const finalImage = image || memory.image || null
  const canPromote = Boolean(finalImage) && Boolean(story.trim() || memory.originalStory || memory.story)

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-[#2a1f19]/80 backdrop-blur-md flex items-center justify-center z-50 p-4 md:p-8"
    >
      <motion.div
        initial={{ y: 50, rotateX: 10, scale: 0.95 }}
        animate={{ y: 0, rotateX: 0, scale: 1 }}
        exit={{ y: 20, scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="shadow-[0_30px_60px_rgba(0,0,0,0.8)] rounded-lg w-full max-w-6xl max-h-[95vh] overflow-hidden flex flex-col md:flex-row relative border-8 border-[#2a1f19]"
        style={{
          backgroundImage: `url(${Pages.page1})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-50 w-14 h-14 bg-[#3e2723] text-[#c5a059] rounded-full flex items-center justify-center shadow-xl hover:bg-[#5d4037] transition-transform hover:scale-110 border-2 border-[#c5a059]"
        >
          <img src={Seals.seal2} alt="Close" className="w-full h-full object-contain opacity-70" />
        </button>

        <img src={PressedFlowers.pressed3} alt="" className="absolute -top-10 -left-10 w-64 opacity-40 rotate-45 mix-blend-multiply pointer-events-none z-0" />
        <img src={PressedFlowers.pressed5} alt="" className="absolute -bottom-10 -right-10 w-72 opacity-30 -rotate-12 mix-blend-multiply pointer-events-none z-0" />

        <div className="hidden md:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-16 bg-gradient-to-r from-transparent via-black/20 to-transparent pointer-events-none z-10" />

        <div className="w-full md:w-1/2 p-6 md:p-12 flex flex-col justify-center items-center relative z-20">
          {finalImage ? (
            <div className="relative max-w-full" style={{ filter: 'drop-shadow(10px 15px 20px rgba(0,0,0,0.4))' }}>
              <motion.div
                whileHover={{ rotate: 0, scale: 1.02 }}
                className="p-4 pb-20 bg-white transform rotate-[-2deg] transition-transform duration-300 relative"
                style={{
                  backgroundImage: `url(${Polaroids.polaroid3})`,
                  backgroundSize: '100% 100%',
                  backgroundRepeat: 'no-repeat',
                }}
              >
                <div className="relative w-full h-72 sm:h-80 overflow-hidden bg-[#f4ebd9] border border-[#e8dcc6] flex items-center justify-center">
                  <div className="absolute inset-0 bg-cover bg-center opacity-40 blur-md scale-110" style={{ backgroundImage: `url(${finalImage})` }} />
                  <img src={finalImage} alt={memory.title} className="relative z-10 w-full h-full object-contain drop-shadow-md" />
                </div>
                <p className="font-['Dancing_Script'] text-3xl text-[#3e2723] text-center mt-4 absolute bottom-4 left-0 right-0">
                  {memory.date || 'Captured'}
                </p>
              </motion.div>
              <img src={Tapes.tape2} alt="" className="absolute -top-6 left-1/2 -translate-x-1/2 w-40 opacity-90 z-30 rotate-2" />
            </div>
          ) : (
            <div
              className="relative w-full aspect-square max-h-[50vh] bg-white p-4 pb-16 shadow-2xl rotate-[-3deg] flex items-center justify-center"
              style={{ backgroundImage: `url(${Polaroids.polaroid1})`, backgroundSize: '100% 100%' }}
            >
              <img src={PressedFlowers.pressed1} alt="" className="w-32 opacity-50 mix-blend-multiply" />
              <img src={Tapes.tape4} alt="" className="absolute -top-4 left-1/2 -translate-x-1/2 w-28 opacity-90" />
            </div>
          )}

          {memory.linkedLetterId && (
            <motion.button
              whileHover={{ scale: 1.05, rotate: 2 }}
              className="mt-8 flex items-center gap-2 bg-[#f4ebd9] px-6 py-3 rounded shadow-lg border border-[#d4c3a3] text-[#5d4037] hover:bg-[#e8dcc6] transition-colors relative"
            >
              <img src={Clips.clip1} alt="" className="absolute -top-4 -left-4 w-10 h-10 rotate-12" />
              <span className="text-xl">✉️</span>
              <span className="font-['Poppins'] text-xs uppercase tracking-widest font-semibold">Read Linked Letter</span>
            </motion.button>
          )}
        </div>

        <div className="w-full md:w-1/2 p-6 md:p-12 overflow-y-auto relative z-20 bg-[#fdfbf7]/40 backdrop-blur-sm md:border-l border-[#d4c3a3]/30">
          <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl text-[#3e2723] mb-2 pr-12 leading-tight">
            {memory.title || 'Untitled Memory'}
          </h2>

          {memory.date && (
            <p className="font-['Poppins'] text-xs text-[#a68b6c] uppercase tracking-widest mb-6">
              {memory.date}
            </p>
          )}

          {memory.originalStory && (
            <div className="mb-8 p-5 bg-[#f4ebd9]/80 border-l-4 border-[#c5a059] rounded-r shadow-sm relative">
              <p className="text-[10px] font-['Poppins'] uppercase tracking-widest text-[#a68b6c] mb-2">Original Dream</p>
              <p className="font-['Cormorant_Garamond'] text-xl text-[#5d4037] italic whitespace-pre-wrap">{memory.originalStory}</p>
            </div>
          )}

          <div className="relative">
            <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(transparent, transparent 39px, rgba(197, 160, 89, 0.15) 39px, rgba(197, 160, 89, 0.15) 40px)', backgroundPosition: '0 10px' }}></div>
            <p className="font-['Cormorant_Garamond'] text-xl sm:text-2xl leading-[40px] text-[#3e2723] whitespace-pre-wrap mb-10 first-letter:text-7xl first-letter:font-['Dancing_Script'] first-letter:float-left first-letter:mr-3 first-letter:text-[#c5a059] first-letter:mt-1 relative z-10">
              {memory.story || 'No story written yet.'}
            </p>
          </div>

          {memory.dreamed && (
            <div className="mt-12 bg-[#fdfbf7] p-6 rounded-lg border-2 border-dashed border-[#d4c3a3] shadow-lg relative">
              <h3 className="font-['Dancing_Script'] text-3xl text-[#c5a059] mb-4">Make this a real memory</h3>

              <div className="space-y-5">
                <label className="block cursor-pointer border-2 border-dashed border-[#e8dcc6] hover:border-[#c5a059] rounded p-6 text-center transition-colors bg-[#f4ebd9]/30">
                  <span className="text-sm font-['Poppins'] text-[#a68b6c] tracking-widest uppercase">
                    {isCompressing ? 'Preparing…' : image ? 'Change Photo' : finalImage ? 'Replace Photo (optional)' : 'Upload a Photo'}
                  </span>
                  <input type="file" accept="image/*" onChange={handleImage} className="hidden" disabled={isCompressing} />
                </label>

                {error && <p className="font-['Poppins'] text-[11px] text-[#8b3a3a]">{error}</p>}

                {image && <img src={image} alt="" className="w-full h-40 object-cover rounded shadow-md border-4 border-white rotate-1" />}

                <textarea
                  value={story} onChange={e => setStory(e.target.value)} rows={4}
                  placeholder={memory.story || 'Write the real story...'}
                  className="w-full font-['Cormorant_Garamond'] text-xl bg-transparent border border-[#e8dcc6] rounded p-4 focus:border-[#c5a059] outline-none resize-none shadow-inner"
                />

                <button
                  onClick={() => onPromote(finalImage, story || memory.story || '')}
                  disabled={!canPromote || isCompressing}
                  className="w-full py-4 bg-[#5d4037] text-[#f4ebd9] font-['Poppins'] text-sm tracking-widest uppercase rounded shadow-md hover:bg-[#3e2723] disabled:opacity-50 transition-colors"
                >
                  Promote to Memory
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default MemoryViewer