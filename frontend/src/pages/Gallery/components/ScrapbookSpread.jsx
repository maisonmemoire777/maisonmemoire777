import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion'
import { Pages, Polaroids, Tapes, PressedFlowers, Ribbon, Seals } from '../../../assets'

const stringToSeed = (str) => {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash)
  }
  return hash
}

const seededRandom = (seed) => {
  let x = Math.sin(seed++) * 10000
  return x - Math.floor(x)
}

const pageVariants = {
  enter: (direction) => ({
    rotateY: direction > 0 ? 90 : -90,
    opacity: 0,
    transformOrigin: direction > 0 ? "left center" : "right center",
    zIndex: 30,
  }),
  center: {
    rotateY: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: [0.25, 1, 0.5, 1] },
    zIndex: 20,
  },
  exit: (direction) => ({
    rotateY: direction > 0 ? -90 : 90,
    opacity: 0,
    transformOrigin: direction > 0 ? "left center" : "right center",
    transition: { duration: 0.7, ease: [0.25, 1, 0.5, 1] },
    zIndex: 10,
  })
}

export default function ScrapbookSpread({ collections, activeCollection, setActiveCollection, memories, onAdd, onEdit, onView, onDelete, onClose }) {
  const [[page, direction], setPage] = useState([0, 0])
  const [pageConfigs, setPageConfigs] = useState([])
  const [slots, setSlots] = useState([])

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useTransform(y, [-300, 300], [3, -3])
  const rotateY = useTransform(x, [-300, 300], [-3, 3])

  function handleMouse(event) {
    const rect = event.currentTarget.getBoundingClientRect()
    x.set(event.clientX - rect.left - rect.width / 2)
    y.set(event.clientY - rect.top - rect.height / 2)
  }

  useEffect(() => {
    setSlots(prevSlots => {
      const incomingMap = new Map(memories.map(m => [m.id, m]))
      const newSlots = []

      prevSlots.forEach(slot => {
        if (slot) {
          if (incomingMap.has(slot.id)) {
            newSlots.push(incomingMap.get(slot.id))
            incomingMap.delete(slot.id)
          } else {
            newSlots.push(null)
          }
        } else {
          newSlots.push(null)
        }
      })

      for (const newMemory of memories) {
        if (incomingMap.has(newMemory.id)) {
          const emptyIndex = newSlots.findIndex(s => s === null)
          if (emptyIndex !== -1) {
            newSlots[emptyIndex] = newMemory
          } else {
            newSlots.push(newMemory)
          }
          incomingMap.delete(newMemory.id)
        }
      }

      while (newSlots.length > 0 && newSlots[newSlots.length - 1] === null) {
        newSlots.pop()
      }

      return newSlots
    })
  }, [memories])

  const pagesData = []
  let currentIndex = 0
  let configIndex = 0

  const maxRequiredPages = Math.max(1, pageConfigs.length, Math.ceil(slots.length / 2))

  while (currentIndex < slots.length || pagesData.length < maxRequiredPages) {
    const layoutSize = pageConfigs[configIndex] || pageConfigs[pageConfigs.length - 1] || 2
    const pageMemories = slots.slice(currentIndex, currentIndex + layoutSize)

    while (pageMemories.length < layoutSize) {
      pageMemories.push(null)
    }

    pagesData.push({
      memories: pageMemories,
      layoutSize: layoutSize,
      pageIndex: configIndex,
    })

    currentIndex += layoutSize
    configIndex++

    if (pagesData.length > 50) break
  }

  const totalPages = pagesData.length
  const safePage = Math.min(page, totalPages - 1)
  const currentPageData = pagesData[safePage]
  const currentMemories = currentPageData.memories
  const currentLayoutSize = currentPageData.layoutSize

  useEffect(() => {
    if (page >= totalPages) {
      setPage([Math.max(0, totalPages - 1), -1])
    }
  }, [page, totalPages])

  const paginate = (newDirection) => {
    const nextPageIndex = safePage + newDirection
    if (nextPageIndex >= 0 && nextPageIndex < totalPages) {
      setPage([nextPageIndex, newDirection])
    }
  }

  const handleCollectionChange = (id) => {
    setPage([0, 0])
    setPageConfigs([])
    setActiveCollection(id)
  }

  const handleLayoutChange = (newLayoutSize) => {
    setPageConfigs(prev => {
      const newConfigs = [...prev]
      while (newConfigs.length <= safePage) {
        newConfigs.push(newConfigs[newConfigs.length - 1] || 2)
      }
      newConfigs[safePage] = newLayoutSize
      return newConfigs
    })
  }

  const getPolaroid = (globalIndex) => [Polaroids.polaroid1, Polaroids.polaroid2, Polaroids.polaroid3, Polaroids.polaroid4, Polaroids.polaroid5][globalIndex % 5]
  const getTape = (globalIndex) => [Tapes.tape1, Tapes.tape2, Tapes.tape3, Tapes.tape4][globalIndex % 4]
  const getFlower = (globalIndex) => [PressedFlowers.pressed1, PressedFlowers.pressed3, PressedFlowers.pressed5][globalIndex % 3]

  const getOrganicStyle = (id, index, layoutSize) => {
    const seedStr = typeof id === 'string' ? id : `empty-${index}-${layoutSize}`
    const seed = stringToSeed(seedStr)
    const rand = (offset) => seededRandom(seed + offset)

    if (layoutSize === 2) {
      const isLeftPage = index === 0
      return {
        top: isLeftPage ? '10%' : '45%',
        [isLeftPage ? 'left' : 'right']: '12%',
        rotate: isLeftPage ? '-3deg' : '4deg',
        zIndex: 10,
      }
    }

    const quadrants = [
      { top: 4, side: 4, rot: -3 },
      { top: 6, side: 4, rot: 4 },
      { top: 52, side: 8, rot: 3 },
      { top: 50, side: 6, rot: -4 }
    ]
    const q = quadrants[index % 4]
    const topJitter = (rand(1) * 6) - 3
    const sideJitter = (rand(2) * 6) - 3
    const rotateJitter = (rand(3) * 8) - 4
    const isLeftPage = index % 2 === 0

    return {
      top: `${q.top + topJitter}%`,
      [isLeftPage ? 'left' : 'right']: `${q.side + sideJitter}%`,
      rotate: `${q.rot + rotateJitter}deg`,
      zIndex: 10 + index,
    }
  }

  return (
    <div
      style={{ perspective: 2500 }}
      onMouseMove={handleMouse}
      onMouseLeave={() => { x.set(0); y.set(0) }}
      className="min-h-screen flex flex-col justify-center items-center py-10 px-4 bg-[#3e2723] relative overflow-hidden"
    >
      <div className="flex gap-3 mb-6 relative z-50 flex-wrap justify-center items-center">
        {collections.map(c => (
          <button
            key={c.id}
            onClick={() => handleCollectionChange(c.id)}
            className={`px-6 py-2 rounded-full text-sm font-['Cormorant_Garamond'] text-xl tracking-wide transition-all duration-300 shadow-md ${
              activeCollection === c.id
                ? 'bg-[#5d4037] text-[#f4ebd9] translate-y-1 border-2 border-[#c5a059]'
                : 'bg-[#e8dcc6] text-[#5d4037] hover:bg-[#d4c3a3]'
            }`}
          >
            {c.number}. {c.title}
          </button>
        ))}

        <button
          onClick={() => handleLayoutChange(currentLayoutSize === 2 ? 4 : 2)}
          className="ml-4 px-4 py-2 text-xs font-['Poppins'] tracking-wider text-[#3e2723] bg-[#c5a059] hover:bg-[#b38e4a] rounded-full shadow-md transition-colors border border-[#a68b6c]"
        >
          Layout: {currentLayoutSize} per page
        </button>

        {onClose && (
          <button onClick={onClose} className="ml-2 px-4 py-2 text-sm font-['Poppins'] uppercase tracking-widest text-[#a68b6c] hover:text-[#3e2723] bg-[#fdfbf7]/80 rounded-full shadow-sm transition-colors">
            Close
          </button>
        )}
      </div>

      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-full max-w-7xl flex justify-center"
      >
        <div className="relative flex w-full max-w-6xl shadow-[0_30px_60px_rgba(0,0,0,0.8)] rounded-lg border-8 border-[#2a1f19]">
          <div
            className="relative w-1/2 min-h-[850px] shadow-[inset_-20px_0_30px_rgba(0,0,0,0.3)] overflow-hidden rounded-l"
            style={{ backgroundImage: `url(${Pages.page1})`, backgroundSize: 'cover', backgroundPosition: 'right center' }}
          >
            <img src={Seals.seal1} alt="" className="absolute top-4 left-4 w-16 opacity-70 rotate-12 mix-blend-multiply pointer-events-none" />
          </div>

          <div
            className="relative w-1/2 min-h-[850px] shadow-[inset_20px_0_30px_rgba(0,0,0,0.3)] overflow-hidden rounded-r"
            style={{ backgroundImage: `url(${Pages.page2})`, backgroundSize: 'cover', backgroundPosition: 'left center' }}
          >
            <img src={PressedFlowers.pressed7} alt="" className="absolute top-6 right-6 w-28 opacity-70 -rotate-12 mix-blend-multiply pointer-events-none" />
          </div>

          <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-16 bg-gradient-to-r from-transparent via-black/30 to-transparent pointer-events-none z-30" />

          <img
            src={Ribbon.ribbon2}
            alt=""
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[105%] h-16 object-fill z-10 opacity-80 pointer-events-none drop-shadow-lg"
          />

          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={`${safePage}-${currentLayoutSize}`}
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
              className="absolute inset-0 z-20 pointer-events-none"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/10 pointer-events-none z-0" />

              {currentMemories.map((m, index) => {
                const organicStyle = getOrganicStyle(m ? m.id : null, index, currentLayoutSize)
                const globalIndex = currentPageData.pageIndex * 4 + index
                const polaroidWidth = currentLayoutSize === 2 ? '380px' : '300px'
                const imageHeight = currentLayoutSize === 2 ? 'h-80' : 'h-60'
                const isReversed = currentLayoutSize === 2 && index === 1

                if (!m) {
                  return (
                    <motion.div
                      key={`empty-${index}`}
                      style={{ ...organicStyle, position: 'absolute', width: polaroidWidth }}
                      className={`group flex ${isReversed ? 'flex-col-reverse' : 'flex-col'} items-center pointer-events-auto`}
                    >
                      <button
                        onClick={onAdd}
                        className={`w-full ${imageHeight} border-2 border-dashed border-[#c5a059] rounded-lg flex flex-col items-center justify-center text-[#a68b6c] hover:bg-[#e8dcc6]/50 transition-colors bg-[#fdfbf7]/60 shadow-inner`}
                      >
                        <span className="text-4xl mb-2 text-[#c5a059]">+</span>
                        <span className="font-['Dancing_Script'] text-2xl">Add Photo</span>
                      </button>
                    </motion.div>
                  )
                }

                return (
                  <motion.div
                    key={m.id}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    whileHover={{ scale: 1.05, rotate: 0, zIndex: 50 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    style={{
                      ...organicStyle,
                      position: 'absolute',
                      width: polaroidWidth,
                      transformStyle: "preserve-3d"
                    }}
                    className={`group cursor-pointer flex ${isReversed ? 'flex-col-reverse' : 'flex-col'} items-center pointer-events-auto`}
                  >
                    <img
                      src={getTape(globalIndex)}
                      alt=""
                      className={`absolute ${isReversed ? '-bottom-5' : '-top-5'} left-1/2 -translate-x-1/2 w-28 z-40 opacity-95 drop-shadow-md pointer-events-none rotate-2`}
                    />
                    <img
                      src={getFlower(globalIndex)}
                      alt=""
                      className={`absolute ${isReversed ? '-top-6' : '-bottom-6'} ${index % 2 === 0 ? '-right-4' : '-left-4'} w-20 z-40 opacity-80 mix-blend-multiply pointer-events-none -rotate-12`}
                    />

                    <div
                      className="bg-white p-3 pb-14 shadow-2xl relative w-full z-20 rounded-sm"
                      style={{
                        backgroundImage: `url(${Polaroids.polaroid3})`,
                        backgroundSize: '100% 100%'
                      }}
                    >
                      <div className={`w-full ${imageHeight} relative overflow-hidden bg-[#f4ebd9] border border-[#e8dcc6] flex items-center justify-center`}>
                        {m.image ? (
                          <>
                            <div
                              className="absolute inset-0 bg-cover bg-center opacity-40 blur-md scale-110"
                              style={{ backgroundImage: `url(${m.image})` }}
                            />
                            <img
                              src={m.image}
                              alt={m.title}
                              className="relative z-10 w-full h-full object-contain drop-shadow-md"
                            />
                          </>
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="font-['Dancing_Script'] text-2xl text-[#5d4037]">No Photo</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className={`relative ${isReversed ? 'mb-2' : 'mt-2'} text-center bg-[#fdfbf7] px-5 py-3 rounded-sm shadow-xl border border-[#e8dcc6] transform rotate-[-1deg] w-[110%] z-20`}>
                      <h3 className="font-['Dancing_Script'] text-3xl text-[#3e2723] truncate leading-tight">
                        {m.title || 'Untitled Memory'}
                      </h3>
                      {m.date && (
                        <p className="font-['Poppins'] text-[10px] text-[#a68b6c] uppercase tracking-wider mt-1">
                          {m.date}
                        </p>
                      )}
                      {m.story && (
                        <p className="font-['Cormorant_Garamond'] text-sm text-[#5d4037] italic mt-2 line-clamp-2">
                          "{m.story}"
                        </p>
                      )}
                    </div>

                    <div className={`absolute top-0 left-0 w-full ${imageHeight} bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 z-30`}>
                      <button onClick={(e) => { e.stopPropagation(); onView(m.id) }} className="p-3 bg-white rounded-full hover:bg-[#c5a059] hover:text-white transition-all shadow-xl transform hover:scale-110">👁️</button>
                      <button onClick={(e) => { e.stopPropagation(); onEdit(m.id) }} className="p-3 bg-white rounded-full hover:bg-[#c5a059] hover:text-white transition-all shadow-xl transform hover:scale-110">✏️</button>
                      <button onClick={(e) => { e.stopPropagation(); onDelete(m.id) }} className="p-3 bg-white rounded-full text-red-600 hover:bg-red-500 hover:text-white transition-all shadow-xl transform hover:scale-110">🗑️</button>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          </AnimatePresence>

          <div className="absolute -bottom-16 left-0 right-0 flex justify-center items-center gap-6 z-50">
            <button onClick={() => paginate(-1)} disabled={safePage === 0} className="px-6 py-2 bg-[#3e2723] text-[#c5a059] font-['Poppins'] text-sm tracking-widest uppercase rounded shadow-lg disabled:opacity-30 hover:bg-[#5d4037] transition-colors">← Prev</button>
            <span className="font-['Dancing_Script'] text-2xl text-[#e8dcc6] drop-shadow-md">Page {safePage + 1} of {totalPages}</span>
            <button onClick={() => paginate(1)} disabled={safePage >= totalPages - 1} className="px-6 py-2 bg-[#3e2723] text-[#c5a059] font-['Poppins'] text-sm tracking-widest uppercase rounded shadow-md disabled:opacity-30 hover:bg-[#5d4037] transition-colors">Next →</button>
          </div>
        </div>
      </motion.div>

      <button onClick={onAdd} className="fixed bottom-8 right-8 z-50 bg-[#5d4037] hover:bg-[#3e2723] text-[#f4ebd9] px-8 py-4 rounded-full font-['Poppins'] text-sm tracking-widest uppercase shadow-[0_10px_20px_rgba(0,0,0,0.5)] transition-all hover:scale-105 flex items-center gap-2 border-2 border-[#c5a059]">
        <span className="text-xl">+</span> Add Memory
      </button>
    </div>
  )
}
