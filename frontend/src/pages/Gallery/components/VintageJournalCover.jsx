import { useState } from 'react'
import { motion } from 'framer-motion'

export default function VintageJournalCover({ onOpen }) {
  const [isOpening, setIsOpening] = useState(false)

  const handleOpen = () => {
    setIsOpening(true)
    setTimeout(() => onOpen(), 1500)
  }

  return (
    <div className="journal-scene" onClick={handleOpen}>
      <motion.div
        className="journal-wrapper"
        initial={{ rotateX: 15, rotateY: 15, rotateZ: -5 }}
        whileHover={{ rotateX: 10, rotateY: 5, rotateZ: 0, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 80 }}
      >
        {/* The Pages underneath (Right Side) */}
        <div className="journal-pages">
          <div className="page-lines"></div>
        </div>

        {/* --- THE FLIPPING COVER --- */}
        <motion.div
          className="journal-cover"
          animate={isOpening ? { rotateY: -175 } : { rotateY: 0 }}
          transition={{ duration: 1.5, ease: [0.34, 1.2, 0.64, 1] }}
        >

          {/* FACE 1: THE FRONT COVER */}
          <div className="cover-face cover-front">
            <div className="sage-texture">

              {/* Spiral Binding */}
              <div className="spiral-binding">
                {[...Array(14)].map((_, i) => (
                  <div key={i} className="coil"></div>
                ))}
              </div>

              {/* Decor Layers */}
              <div className="torn-layer vintage-text-1"></div>
              <div className="torn-layer vintage-text-2"></div>
              <div className="torn-layer doily-layer"></div>

              <div className="butterfly-cutout">
                <div className="wing left"></div>
                <div className="wing right"></div>
                <div className="body"></div>
              </div>

              <div className="dried-flowers">
                <div className="stem"></div>
                <div className="bud bud-1"></div>
                <div className="bud bud-2"></div>
                <div className="bud bud-3"></div>
                <div className="bud bud-4"></div>
              </div>

              <div className="memories-card">
                <h1 className="font-['Playfair_Display'] italic text-[#3e2723] text-4xl text-center">
                  Memories
                </h1>
                <p className="font-['Poppins'] text-[9px] tracking-[0.2em] text-[#5d4037] text-center mt-3 uppercase">
                  Collect Beautiful<br/>Moments
                </p>
                <div className="tiny-heart">♥</div>
              </div>

              <div className="paper-flower-group">
                <div className="flower-large">
                  <div className="petal p1"></div>
                  <div className="petal p2"></div>
                  <div className="petal p3"></div>
                  <div className="flower-center"></div>
                </div>
                <div className="flower-small">
                  <div className="petal p1"></div>
                  <div className="petal p2"></div>
                  <div className="flower-center"></div>
                </div>
              </div>

              <div className="lace-ribbon-wrap">
                <div className="lace-texture"></div>
                <div className="lace-bow">
                  <div className="bow-loop"></div>
                  <div className="bow-tail"></div>
                </div>
              </div>
              <div className="brass-key">⚿</div>

              <div className="masking-tape top-right"></div>
              <div className="masking-tape bottom-left"></div>
            </div>
          </div>

          {/* FACE 2: THE INSIDE COVER */}
          <div className="cover-face cover-inside">
            <div className="inside-paper">
              <p className="font-['Dancing_Script'] text-[#8a9a7b] text-center text-4xl leading-relaxed">
                "To look back<br/>is to live twice."
              </p>
            </div>
          </div>

        </motion.div>
      </motion.div>
    </div>
  )
}
