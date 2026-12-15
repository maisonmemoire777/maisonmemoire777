import { motion } from 'framer-motion'
import { Pages, Polaroids, Tapes, PressedFlowers, Seals, Clips } from '../../../assets'

const ScrapbookSpread = ({ memories, onOpen, isMobile }) => {
  if (!memories.length) return null

  if (isMobile) {
    return (
      <div className="w-full max-w-4xl mx-auto px-2">
        <div className="flex items-center gap-2 mb-6">
          <div className="h-px flex-1 bg-[#d4c3a3]/60" />
          <p className="font-['Poppins'] text-[10px] uppercase tracking-[0.3em] text-[#a68b6c]">Latest memories</p>
          <div className="h-px flex-1 bg-[#d4c3a3]/60" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          {memories.map((m, i) => {
            const rotate = (i % 2 === 0 ? -2 : 2) + (i % 3) * 0.5
            const tapeIdx = (i % 4) + 1
            const polaroidIdx = (i % 5) + 1
            const polaroidImg = Polaroids[`polaroid${polaroidIdx}`]
            const tapeImg = Tapes[`tape${tapeIdx}`]
            return (
              <motion.button
                key={m.id}
                type="button"
                onClick={() => onOpen(m)}
                whileHover={{ scale: 1.05, rotate: 0, y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="relative text-left cursor-pointer"
                style={{ transform: `rotate(${rotate}deg)` }}
              >
                <img src={tapeImg} alt="" className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 z-20 opacity-90" />
                <div className="relative p-2 pb-10 bg-white shadow-lg" style={{ backgroundImage: `url(${polaroidImg})`, backgroundSize: '100% 100%' }}>
                  {m.image ? (
                    <div className="relative w-full aspect-square overflow-hidden bg-[#f4ebd9] border border-[#e8dcc6]">
                      <img src={m.image} alt={m.title} className="w-full h-full object-cover" />
                      {m.dreamed && (
                        <span className="absolute top-1 right-1 px-1.5 py-0.5 bg-[#c5a059]/90 text-[#f4ebd9] text-[8px] font-['Poppins'] uppercase tracking-wider rounded-sm">
                          Dream
                        </span>
                      )}
                    </div>
                  ) : (
                    <div className="relative w-full aspect-square flex items-center justify-center bg-[#f4ebd9]/60">
                      <img src={PressedFlowers.pressed1} alt="" className="w-10 opacity-40 mix-blend-multiply" />
                    </div>
                  )}
                  <p className="absolute bottom-2 left-0 right-0 font-['Dancing_Script'] text-base text-[#3e2723] text-center truncate px-1">
                    {m.title || 'Untitled'}
                  </p>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>
    )
  }

  // Desktop: two pages
  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <div className="h-px flex-1 bg-[#d4c3a3]/60" />
        <p className="font-['Poppins'] text-[11px] uppercase tracking-[0.3em] text-[#a68b6c]">Open the scrapbook</p>
        <div className="h-px flex-1 bg-[#d4c3a3]/60" />
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-0">
        <img src={Seals.seal3} alt="" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 z-20 opacity-60 pointer-events-none" />

        {memories.map((m, i) => {
          const isLeft = i % 2 === 0
          const rotate = isLeft ? -1.5 + (i % 3) * 0.6 : 1.5 - (i % 3) * 0.6
          const tapeIdx = (i % 4) + 1
          const polaroidIdx = (i % 5) + 1
          const polaroidImg = Polaroids[`polaroid${polaroidIdx}`]
          const tapeImg = Tapes[`tape${tapeIdx}`]
          const flowerIdx = (i % 6) + 1
          const flowerImg = PressedFlowers[`pressed${flowerIdx}`]

          return (
            <motion.button
              key={m.id}
              type="button"
              onClick={() => onOpen(m)}
              whileHover={{ scale: 1.04, rotate: 0, y: -6, zIndex: 30 }}
              whileTap={{ scale: 0.98 }}
              className={`relative text-left cursor-pointer ${isLeft ? 'md:pr-6' : 'md:pl-6'} mb-8`}
              style={{ transform: `rotate(${rotate}deg)` }}
            >
              <img src={tapeImg} alt="" className={`absolute -top-4 ${isLeft ? 'left-8' : 'right-8'} w-24 z-20 opacity-90`} />
              <img src={flowerImg} alt="" className={`absolute -bottom-6 ${isLeft ? 'right-4' : 'left-4'} w-20 opacity-40 mix-blend-multiply pointer-events-none`} />

              <div
                className="relative p-4 pb-14 bg-white shadow-xl border border-[#e8dcc6]/40"
                style={{ backgroundImage: `url(${polaroidImg})`, backgroundSize: '100% 100%' }}
              >
                {m.image ? (
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#f4ebd9] border border-[#e8dcc6]">
                    <div className="absolute inset-0 bg-cover bg-center opacity-40 blur-md scale-110" style={{ backgroundImage: `url(${m.image})` }} />
                    <img src={m.image} alt={m.title} className="relative z-10 w-full h-full object-contain drop-shadow-md" />
                    {m.dreamed && (
                      <span className="absolute top-2 right-2 px-2 py-0.5 bg-[#c5a059]/90 text-[#f4ebd9] text-[9px] font-['Poppins'] uppercase tracking-wider rounded-sm shadow">
                        Dream
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="relative w-full aspect-[4/3] flex items-center justify-center bg-[#f4ebd9]/60">
                    <img src={PressedFlowers.pressed2} alt="" className="w-16 opacity-40 mix-blend-multiply" />
                  </div>
                )}
                <p className="absolute bottom-3 left-0 right-0 font-['Dancing_Script'] text-2xl text-[#3e2723] text-center truncate px-2">
                  {m.title || 'Untitled'}
                </p>
              </div>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

export default ScrapbookSpread