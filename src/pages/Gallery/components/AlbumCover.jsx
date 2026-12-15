import { useState } from 'react'
import { motion } from 'framer-motion'
import { PressedFlowers } from '../../../assets'

export default function AlbumCover({ onOpen }) {
  const [isOpening, setIsOpening] = useState(false)

  const handleOpen = () => {
    setIsOpening(true)
    setTimeout(() => {
      onOpen()
    }, 1200)
  }

  return (
    <div className="book-container" onClick={handleOpen}>
      <motion.div
        className="book-wrapper"
        initial={{ rotateX: 25, rotateZ: -15 }}
        animate={{ rotateX: 25, rotateZ: -15 }}
        whileHover={{ rotateX: 15, rotateZ: -5, scale: 1.05 }}
        transition={{ type: "spring", stiffness: 80 }}
      >
        {/* Hanging Charm */}
        <div className="charm-3d">
          <div className="charm-string"></div>
          <div className="charm-key">⚿</div>
        </div>

        {/* Draped Ribbon */}
        <div className="ribbon-drape">
          <div className="silk-bow">
            <div className="bow-left"></div>
            <div className="bow-right"></div>
            <div className="bow-center"></div>
            <div className="tail-left"></div>
            <div className="tail-right"></div>
          </div>
        </div>

        {/* Floating Flowers */}
        <div className="floating-florals">
          <img src={PressedFlowers.pressed1} className="flower-3d top-flower" alt="" />
          <img src={PressedFlowers.pressed4} className="flower-3d bottom-flower" alt="" />
        </div>

        {/* The Book Cover */}
        <motion.div
          className="book-cover"
          animate={isOpening ? { rotateY: -180 } : { rotateY: 0 }}
          transition={{ duration: 1.5, ease: [0.34, 1.2, 0.64, 1] }}
        >
          <div className="cover-front velvet-texture">
            {/* Gold Foil Corners */}
            <div className="gold-corner top-left"></div>
            <div className="gold-corner top-right"></div>
            <div className="gold-corner bottom-left"></div>
            <div className="gold-corner bottom-right"></div>

            {/* Center 3D Wax Seal */}
            <div className="center-seal">
              <div className="seal-inner">
                <h1 className="font-['Playfair_Display'] text-2xl text-[#d4af37] tracking-widest text-center">
                  The Gallery
                </h1>
                <p className="font-['Dancing_Script'] text-[#d4af37] text-center mt-2 text-lg">
                  memories kept forever
                </p>
              </div>
            </div>

            {/* Gold Embossed Frame */}
            <div className="gold-frame"></div>
          </div>

          {/* Inside Cover */}
          <div className="cover-inside">
            <div className="inside-texture">
              <p className="font-['Dancing_Script'] text-[#d4af37] text-center mt-40 text-4xl opacity-50 px-10 leading-relaxed drop-shadow-md">
                "To look back is to live twice."
              </p>
            </div>
          </div>
        </motion.div>

        {/* The Pages & Spine */}
        <div className="book-pages"></div>
        <div className="book-spine"></div>
      </motion.div>
    </div>
  )
}
