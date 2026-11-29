import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { sanitizeLetterHtml } from '../../utils/letterContent';
import { envelopeArtFor, artImageStyle } from '../../constants/envelopeArt';

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function useBodyLock(active) {
  useEffect(() => {
    if (!active) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [active]);
}

/**
 * CSS 3D opening/closing ritual that preserves the watercolor envelope artwork.
 * Open:  zoom/tilt in → flap folds back (rotateX) → letter slides out → expand to reader.
 * Close: reverse — fold letter in → flap seals → hand off to navigate.
 */
function EnvelopeAnimation({ letter, mode = 'open', onOpened, onClosed }) {
  const [phase, setPhase] = useState(mode === 'open' ? 'enter' : 'fold');
  const callbacks = useRef({ onOpened, onClosed });
  const reduced = useMemo(() => prefersReducedMotion(), []);

  useEffect(() => {
    callbacks.current = { onOpened, onClosed };
  }, [onOpened, onClosed]);

  useBodyLock(true);

  const art = useMemo(() => envelopeArtFor(letter), [letter]);
  const html = useMemo(() => sanitizeLetterHtml(letter?.content), [letter?.content]);
  const apex = art ? Math.min(Math.max(art.flapApex, 0.3), 0.85) : 0.59;
  const bodyImage = art ? artImageStyle(art) : null;
  const flapImage = art ? artImageStyle(art, 1 / apex) : null;

  useEffect(() => {
    if (reduced) {
      if (mode === 'open') callbacks.current.onOpened?.();
      else callbacks.current.onClosed?.();
      return;
    }

    const openSeq = [
      ['enter', 450, 'flap'],
      ['flap', 900, 'letter'],
      ['letter', 950, 'expand'],
      ['expand', 650, 'done'],
    ];
    const closeSeq = [
      ['fold', 700, 'seal'],
      ['seal', 800, 'done'],
    ];
    const seq = mode === 'open' ? openSeq : closeSeq;
    const step = seq.find(([p]) => p === phase);
    if (!step) return;
    if (step[2] === 'done') {
      const t = setTimeout(() => {
        if (mode === 'open') callbacks.current.onOpened?.();
        else callbacks.current.onClosed?.();
      }, 30);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setPhase(step[2]), step[1]);
    return () => clearTimeout(t);
  }, [phase, mode, reduced]);

  const flapOpen = ['flap', 'letter', 'expand', 'done'].includes(phase);
  const letterOut = ['letter', 'expand', 'done'].includes(phase);
  const expanded = phase === 'expand' || phase === 'done';
  const closingFold = phase === 'fold';
  const closingSeal = phase === 'seal' || phase === 'done';

  const flapAngle = mode === 'open' ? (flapOpen ? -178 : 0) : closingFold ? -178 : 0;
  const letterY = mode === 'open' ? (letterOut ? -58 : 0) : closingFold ? -58 : 0;
  const letterScale = mode === 'open' ? (expanded ? 1.18 : 0.92) : closingFold ? 0.92 : 0.88;
  const envOpacity = mode === 'open' ? (expanded ? 0 : 1) : closingFold ? 1 : 1;
  const envScale = mode === 'open' ? (phase === 'enter' ? 0.84 : expanded ? 0.92 : 1) : closingSeal ? 0.96 : 1;
  const envTiltX = mode === 'open' ? (phase === 'enter' ? 10 : 0) : 6;
  const envTiltY = mode === 'open' ? (phase === 'enter' ? -10 : 0) : -4;

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center overflow-hidden px-4 py-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      style={{
        background:
          'radial-gradient(ellipse at 50% 42%, rgba(255,246,232,0.96) 0%, rgba(214,196,168,0.72) 70%, rgba(168,142,110,0.52) 100%)',
      }}
    >
      <div style={{ perspective: 1600 }} className="relative flex w-full items-center justify-center">
        <motion.div
          className="relative w-[min(88vw,520px)]"
          style={{ transformStyle: 'preserve-3d' }}
          initial={{ opacity: 0, y: 30 }}
          animate={{
            opacity: 1,
            y: 0,
            scale: envScale,
            rotateX: envTiltX,
            rotateY: envTiltY,
          }}
          transition={{ duration: 0.55, ease: [0.22, 0.68, 0.24, 1] }}
        >
          {/* Letter sliding out (behind front pocket, above back) */}
          <motion.div
            className="pointer-events-none absolute inset-x-[7%] top-[18%] z-[5]"
            initial={false}
            animate={{
              y: `${letterY}%`,
              scaleY: letterOut ? 1 : 0.35,
              scale: letterScale,
              opacity: letterOut || closingFold ? 1 : 0,
              rotateX: letterOut ? 0 : -22,
            }}
            transition={{ duration: 0.9, ease: [0.22, 0.68, 0.24, 1] }}
            style={{ transformOrigin: 'bottom center', transformStyle: 'preserve-3d' }}
          >
            <div
              className="overflow-hidden rounded-[3px] border border-[#E6D8BD] bg-[#FDF8EE] px-6 pt-5 pb-4"
              style={{ boxShadow: '0 -18px 40px rgba(107,79,59,0.22), 0 10px 26px rgba(107,79,59,0.14)' }}
            >
              <p className="text-center font-['Poppins'] text-[9px] uppercase tracking-[0.3em] text-[#A68B6C]">
                {letter?.recipient ? `To ${letter.recipient}` : 'A letter for you'}
              </p>
              <h2 className="mt-2 text-center font-['Playfair_Display'] text-lg text-[#4A342A]">
                {letter?.title || 'Untitled'}
              </h2>
              <div
                className="letter-content mt-3 line-clamp-6 font-['Cormorant_Garamond'] text-[15px] leading-relaxed text-[#6B4F3A]"
                dangerouslySetInnerHTML={{ __html: html }}
              />
              <div className="mt-3 text-center font-['Poppins'] text-[9px] uppercase tracking-[0.18em] text-[#A68B6C]">
                Opening…
              </div>
            </div>
          </motion.div>

          {/* Envelope assembly */}
          <motion.div
            className="relative w-full"
            style={{ aspectRatio: art ? `${art.aspect}` : '1.52 / 1', transformStyle: 'preserve-3d' }}
            animate={{ opacity: envOpacity }}
            transition={{ duration: 0.45 }}
          >
            {/* Back */}
            <div
              className="absolute inset-0"
              style={{
                background: art ? '#e8dcc6' : '#e8dcc6',
                borderRadius: art ? '0' : 6,
                boxShadow: '0 24px 50px rgba(107,79,59,0.28)',
              }}
            />

            {/* Front pocket (artwork body) */}
            <div className="absolute inset-0 z-[10] overflow-hidden" style={{ clipPath: 'inset(0)' }}>
              {art && bodyImage ? (
                <img
                  src={art.src}
                  alt=""
                  aria-hidden="true"
                  draggable="false"
                  className="absolute max-w-none select-none"
                  style={bodyImage}
                />
              ) : (
                <div className="absolute inset-0 bg-[#f4ead8]" />
              )}
              <div
                className="absolute inset-0"
                style={{
                  clipPath: `polygon(0 100%, 100% 100%, 50% ${(apex - 0.04) * 100}%)`,
                  background: 'rgba(74,52,42,0.08)',
                }}
              />
            </div>

            {/* 3D hinged flap (top region of same artwork) */}
            <motion.div
              className="absolute left-0 right-0 top-0 z-[20] overflow-hidden"
              style={{
                height: `${apex * 100}%`,
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'hidden',
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              }}
              initial={false}
              animate={{ rotateX: flapAngle }}
              transition={{ duration: 0.85, ease: [0.34, 1.2, 0.64, 1] }}
            >
              {art && flapImage ? (
                <img
                  src={art.src}
                  alt=""
                  aria-hidden="true"
                  draggable="false"
                  className="absolute max-w-none select-none"
                  style={flapImage}
                />
              ) : (
                <div className="absolute inset-0 bg-[#e8dcc6]" />
              )}
              <span
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.04) 55%, rgba(74,52,42,0.18) 100%)',
                }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default EnvelopeAnimation;
