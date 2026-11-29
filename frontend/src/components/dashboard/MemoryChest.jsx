import { memo, useCallback, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { routes } from '../../constants/routes';
import {
  Envelopes,
  Pages,
  Polaroids,
  PressedFlowers,
  Coffee,
  Seals,
  Clips,
} from '../../assets';
import PaperTexture from '../ui/PaperTexture';
import DecorativeTape from '../ui/DecorativeTape';
import './MemoryChest.css';

// Lazy load the heavy 3D component
const RomanticBox3D = lazy(() => import('../three/RomanticBox3D'));

const MEMORIES = [
  {
    id: 'letters',
    title: 'Letters',
    caption: 'envelopes kept close',
    src: Envelopes.envelope3,
    to: routes.letters,
    rotate: -7,
  },
  {
    id: 'journal',
    title: 'Journal',
    caption: "tonight's pages",
    src: Pages.page5,
    to: routes.journal,
    rotate: 5,
  },
  {
    id: 'gallery',
    title: 'Gallery',
    caption: 'developed by heart',
    src: Polaroids.polaroid2,
    to: routes.gallery,
    rotate: -4,
  },
  {
    id: 'timeline',
    title: 'Timeline',
    caption: 'the shape of us',
    src: Pages.page2,
    to: routes.timeline,
    rotate: 8,
  },
];

function MemoryObject({ memory, index, className = '' }) {
  const navigate = useNavigate();
  const handleClick = useCallback(() => navigate(memory.to), [navigate, memory.to]);

  return (
    <motion.button
      type="button"
      aria-label={memory.title}
      onClick={handleClick}
      initial={{ opacity: 0, scale: 0.82, y: 24, rotate: memory.rotate - 3 }}
      animate={{ opacity: 1, scale: 1, y: 0, rotate: memory.rotate }}
      transition={{
        duration: 0.7,
        ease: 'easeOut',
        delay: 0.5 + index * 0.12,
        type: 'tween',
      }}
      whileHover={{
        y: -10,
        scale: 1.05,
        rotate: 0,
        transition: { duration: 0.2, ease: 'easeOut', type: 'tween' },
      }}
      whileTap={{ scale: 0.96 }}
      style={{
        '--sway-duration': `${7 + index * 0.6}s`,
        '--sway-delay': `${index * 0.6}s`,
      }}
      className={`
        memory-object
        relative flex w-full max-w-[180px] xl:max-w-[200px] 2xl:max-w-[220px] flex-col items-center
        cursor-pointer select-none
        rounded-[18px]
        bg-[#faf7f1]
        border border-[#e8e0d0]
        p-3 pt-4
        outline-none
        ${className}
      `}
    >
      <div className="relative mb-3 h-32 xl:h-36 w-full shrink-0 overflow-hidden rounded-[14px] bg-[#fffaf3] shadow-inner">
        <img src={memory.src} alt="" className="h-full w-full object-contain p-1" />
        <div className="absolute top-[3px] left-[3px] h-4 w-12 -translate-y-1/2 rotate-[28deg] rounded-sm bg-[#F2E4C7]/85 shadow" />
        <img
          src={Clips.clip1}
          alt=""
          className="absolute -top-[3px] right-[3px] h-5 w-5 opacity-60"
        />
      </div>

      <div className="-mt-1 rounded-[10px] bg-[#f8f3ea]/75 px-3 py-1.5 shadow">
        <p className="font-['Dancing_Script'] text-base text-[#5d4037] leading-tight">
          {memory.title}
        </p>
        <p className="font-['Poppins'] text-[8px] uppercase tracking-[0.2em] text-[#a68b6c]">
          {memory.caption}
        </p>
      </div>
    </motion.button>
  );
}

function MemoryChest({ isOpen, onToggle }) {
  return (
    <section
      className={`memory-chest relative mx-auto flex min-h-[80vh] w-full max-w-[1520px] flex-col items-center px-4 pt-12 pb-8 ${!isOpen ? 'justify-center' : ''}`}
    >
      <PaperTexture className="opacity-[0.05]" />

      <img
        src={PressedFlowers.pressed2}
        alt=""
        className="pointer-events-none absolute top-8 left-5 h-16 w-16 opacity-35 object-contain"
      />
      <img
        src={Envelopes.envelope2}
        alt=""
        className="pointer-events-none absolute top-10 right-5 h-14 w-14 opacity-25 object-contain"
      />
      <img
        src={Seals.seal3}
        alt=""
        className="pointer-events-none absolute bottom-14 left-5 h-13 w-13 opacity-40 object-contain"
      />
      <img
        src={PressedFlowers.pressed5}
        alt=""
        className="pointer-events-none absolute bottom-12 right-6 h-14 w-14 opacity-30 object-contain"
      />

      <div className="relative z-10 mb-0 text-center">
        <p className="font-['Poppins'] text-[10px] uppercase tracking-[0.34em] text-[#a68b6c]">
          The memory box
        </p>
        <h2 className="font-['Playfair_Display'] text-3xl font-light tracking-tight text-[#4a3428] sm:text-4xl">
          Memory Chest
        </h2>
        <p className="font-['Dancing_Script'] mt-1 text-[#6f4e37]/80">
          {isOpen ? 'pieces of my life kept inside this box' : 'click the chest to open'}
        </p>
        <div className="mt-4 flex items-center justify-center gap-3">
          <span className="h-px w-16 bg-[#c5a059]/40" />
          <span className="floret font-['Dancing_Script'] text-[#c5a059]">❦</span>
          <span className="h-px w-16 bg-[#c5a059]/40" />
        </div>
      </div>

      <img
        src={Coffee.stain4}
        alt=""
        className="pointer-events-none absolute top-1/2 left-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 opacity-[0.04] blur-[2px]"
      />

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="chest-closed"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="relative z-20 mx-auto mt-2 flex w-full max-w-[520px] items-center justify-center"
          >
            <Suspense
              fallback={
                <div className="flex h-[500px] w-full items-center justify-center font-['Dancing_Script'] text-[#a68b6c] animate-pulse">
                  Loading 3D Box...
                </div>
              }
            >
              <RomanticBox3D isOpen={isOpen} onToggle={onToggle} />
            </Suspense>
          </motion.div>
        ) : (
          <motion.div
            key="chest-open"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="chest-open relative z-10 mt-2"
          >
            <div className="hidden lg:block">
              <div className="mx-auto w-max">
                <div className="grid grid-cols-[180px_420px_180px] items-center justify-center gap-x-6 gap-y-8 xl:grid-cols-[200px_460px_200px] xl:gap-x-8 xl:gap-y-10 2xl:grid-cols-[220px_500px_220px] 2xl:gap-x-10 2xl:gap-y-12">
                  <MemoryObject memory={MEMORIES[0]} index={0} className="col-start-1 row-start-1 justify-self-end" />
                  <MemoryObject memory={MEMORIES[1]} index={1} className="col-start-3 row-start-1 justify-self-start" />

                  <div className="col-start-2 row-start-1 row-span-3 flex items-center justify-center self-stretch">
                    <Suspense
                      fallback={
                        <div className="h-[400px] flex items-center justify-center font-['Dancing_Script'] text-[#a68b6c] animate-pulse">
                          Loading 3D Box...
                        </div>
                      }
                    >
                      <RomanticBox3D isOpen={isOpen} onToggle={onToggle} />
                    </Suspense>
                  </div>

                  <MemoryObject memory={MEMORIES[2]} index={2} className="col-start-1 row-start-3 justify-self-end" />
                  <MemoryObject memory={MEMORIES[3]} index={3} className="col-start-3 row-start-3 justify-self-start" />
                </div>
              </div>
            </div>

            <div className="lg:hidden flex flex-col items-center gap-6">
              <div className="relative z-20 w-full flex justify-center items-center">
                <Suspense
                  fallback={
                    <div className="h-[400px] flex items-center justify-center font-['Dancing_Script'] text-[#a68b6c] animate-pulse">
                      Loading 3D Box...
                    </div>
                  }
                >
                  <RomanticBox3D isOpen={isOpen} onToggle={onToggle} />
                </Suspense>
              </div>
              <div className="grid w-full grid-cols-2 gap-4">
                {MEMORIES.map((memory, index) => (
                  <MemoryObject key={memory.id} memory={memory} index={index} />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <DecorativeTape className="bottom-4 left-1/2 -translate-x-1/2 rotate-[6deg]" />
    </section>
  );
}

export default memo(MemoryChest);
