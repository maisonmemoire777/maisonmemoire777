// import { useMemo } from 'react';
// import { motion } from 'framer-motion';
// import { Heart } from 'lucide-react';
// import VintageFrame from '../decor/VintageFrame';
// import CoffeeStain from '../decor/CoffeeStain';
// import PressedFlower from '../decor/PressedFlower';
// import PaperClip from '../decor/PaperClip';
// import MaskingTape from '../decor/MaskingTape';
// import LetterPaper from './LetterPaper';
// import LetterMood from './LetterMood';
// import LetterDate from './LetterDate';
// import { Coffee, PressedFlowers, Clips, Tapes, Pages } from '../../assets';

// function createRng(seed) {
//   let state = 2166136261 >>> 0;
//   for (let i = 0; i < seed.length; i++) {
//     state = (state ^ seed.charCodeAt(i)) >>> 0;
//     state = (Math.imul(state, 16777619)) >>> 0;
//   }
//   if (state === 0) state = 1;
//   return function next() {
//     state = (state * 1664525 + 1013904223) >>> 0;
//     return state / 0xffffffff;
//   };
// }

// const cardVariants = {
//   hidden: (c) => ({ opacity: 0, scale: 0.96, x: c.x, y: c.y + 26, rotate: c.rotate }),
//   visible: (c) => ({
//     opacity: 1,
//     scale: 1,
//     x: c.x,
//     y: c.y,
//     rotate: c.rotate,
//     transition: { duration: 0.5, delay: c.delay, ease: 'easeOut' },
//   }),
//   hover: (c) => ({
//     scale: 1.05,
//     y: c.y - 12,
//     rotate: c.rotate,
//     transition: { duration: 0.18, ease: 'easeOut' },
//   }),
// };

// function LetterCard({ letter, onClick, index }) {
//   const decorate = useMemo(() => {
//     const rng = createRng(letter.id ?? String(index));
//     const pick = (obj) => {
//       const keys = Object.keys(obj);
//       return obj[keys[Math.floor(rng() * keys.length)]];
//     };
//     const r = (min, max) => min + rng() * (max - min);
//     const rsign = () => (rng() < 0.5 ? -1 : 1);

//     const paper = pick(Pages);

//     const hasClip = rng() < 0.85;
//     const clipSide = rng() < 0.5 ? 'left' : 'right';
//     const hasFlower = rng() < 0.7;
//     const flowerSide = rng() < 0.5 ? 'left' : 'right';

//     return {
//       paper,
//       tape: {
//         src: pick(Tapes),
//         top: `${r(-9, -4)}px`,
//         left: `${r(18, 82)}%`,
//         width: r(72, 108),
//         rotate: r(-4, 5),
//         opacity: r(0.82, 0.95),
//         zIndex: 3,
//       },
//       clip: hasClip
//         ? {
//             src: pick(Clips),
//             top: `${r(6, 12)}px`,
//             [clipSide]: `${r(8, 16)}px`,
//             width: r(36, 46),
//             rotate: clipSide === 'right' ? r(-24, -8) : r(8, 24),
//             opacity: r(0.7, 0.88),
//             zIndex: 4,
//           }
//         : null,
//       flower: hasFlower
//         ? {
//             src: pick(PressedFlowers),
//             bottom: `${r(6, 12)}px`,
//             [flowerSide]: `${r(8, 16)}px`,
//             width: r(34, 44),
//             height: r(34, 44),
//             rotate: r(-16, 16),
//             opacity: r(0.6, 0.82),
//             zIndex: 3,
//           }
//         : null,
//       stain: {
//         src: pick(Coffee),
//         top: `${r(8, 80)}%`,
//         left: `${r(8, 80)}%`,
//         width: r(48, 76),
//         rotate: r(-45, 45),
//         opacity: r(0.032, 0.058),
//         scale: r(0.6, 0.9),
//         zIndex: 1,
//       },
//       frame: {
//         top: `${r(8, 16)}px`,
//         right: `${r(8, 16)}px`,
//         rotate: r(2, 6),
//         scale: r(0.7, 0.85),
//         opacity: r(0.5, 0.75),
//       },
//       rotate: rsign() * r(1, 3),
//       offsetX: rsign() * r(5, 9),
//       offsetY: rsign() * r(3, 6),
//       shadowOpacity: r(0.15, 0.24),
//       shadowRotate: rsign() * r(0.6, 2.2),
//       fold: rng() < 0.28,
//       delay: index * 0.07,
//     };
//   }, [letter.id, index]);

//   const custom = {
//     x: decorate.offsetX,
//     y: decorate.offsetY,
//     rotate: decorate.rotate,
//     delay: decorate.delay,
//   };

//   return (
//     <motion.div
//       variants={cardVariants}
//       custom={custom}
//       initial="hidden"
//       animate="visible"
//       whileHover="hover"
//       className="relative cursor-pointer group"
//       onClick={() => onClick(letter)}
//     >
//       <div
//         className="absolute inset-0 rounded-sm bg-[#E8D8C0]/35"
//         style={{
//           boxShadow: `0 26px 55px rgba(107,79,59,${decorate.shadowOpacity}), 0 8px 18px rgba(107,79,59,0.1)`,
//           rotate: `${decorate.shadowRotate}deg`,
//         }}
//       />

//       <LetterPaper
//         paper={decorate.paper}
//         deckle={true}
//         shadow={false}
//         className="overflow-visible border border-[#E8D8C0]/50 transition-shadow duration-300 group-hover:shadow-[0_32px_70px_rgba(107,79,59,0.24)]"
//       >
//         {decorate.tape && (
//           <MaskingTape
//             src={decorate.tape.src}
//             top={decorate.tape.top}
//             left={decorate.tape.left}
//             width={decorate.tape.width}
//             rotate={decorate.tape.rotate}
//             opacity={decorate.tape.opacity}
//             zIndex={decorate.tape.zIndex}
//             className="pointer-events-none -translate-x-1/2"
//           />
//         )}

//         {decorate.clip && (
//           <PaperClip
//             src={decorate.clip.src}
//             top={decorate.clip.top}
//             left={decorate.clip.left}
//             right={decorate.clip.right}
//             width={decorate.clip.width}
//             rotate={decorate.clip.rotate}
//             opacity={decorate.clip.opacity}
//             zIndex={decorate.clip.zIndex}
//             className="pointer-events-none"
//           />
//         )}

//         <VintageFrame
//           top={decorate.frame.top}
//           right={decorate.frame.right}
//           width={52}
//           height={52}
//           rotate={decorate.frame.rotate}
//           opacity={decorate.frame.opacity}
//           scale={decorate.frame.scale}
//           zIndex={7}
//           className="pointer-events-none"
//         >
//           <div className="w-full h-full bg-[#F2E8DC]/70 backdrop-blur-[2px] rounded flex items-center justify-center">
//             <span className="text-[#D4A5A5] text-base">🌸</span>
//           </div>
//         </VintageFrame>

//         {decorate.flower && (
//           <PressedFlower
//             src={decorate.flower.src}
//             bottom={decorate.flower.bottom}
//             left={decorate.flower.left}
//             right={decorate.flower.right}
//             width={decorate.flower.width}
//             height={decorate.flower.height}
//             rotate={decorate.flower.rotate}
//             opacity={decorate.flower.opacity}
//             zIndex={decorate.flower.zIndex}
//             className="pointer-events-none"
//           />
//         )}

//         <CoffeeStain
//           src={decorate.stain.src}
//           top={decorate.stain.top}
//           left={decorate.stain.left}
//           right={decorate.stain.right}
//           width={decorate.stain.width}
//           height={decorate.stain.width}
//           rotate={decorate.stain.rotate}
//           opacity={decorate.stain.opacity}
//           scale={decorate.stain.scale}
//           zIndex={decorate.stain.zIndex}
//           className="pointer-events-none"
//         />

//         {decorate.fold && (
//           <div
//             className="absolute top-0 right-0 pointer-events-none z-5"
//             style={{
//               width: 16,
//               height: 16,
//               clipPath: 'polygon(100% 0, 0 100%, 100% 100%)',
//               background: 'linear-gradient(225deg, rgba(255,255,255,0.35) 0%, rgba(0,0,0,0.1) 100%)',
//               boxShadow: '2px 2px 3px rgba(0,0,0,0.12)',
//             }}
//           />
//         )}

//         <div className="relative z-[11] p-5 pt-6">
//           <div className="flex items-start justify-between mb-2">
//             <h3 className="font-['Cormorant_Garamond'] text-lg text-[#5d4037] leading-tight pr-2">
//               {letter.title}
//             </h3>
//             <button
//               onClick={(e) => {
//                 e.stopPropagation();
//                 onClick(letter);
//               }}
//               className="flex-shrink-0 text-[#a68b6c] hover:text-[#6f4e37] transition-colors"
//             >
//               <Heart
//                 className={`w-5 h-5 ${letter.favorite ? 'fill-[#6f4e37] text-[#6f4e37]' : ''}`}
//               />
//             </button>
//           </div>

//           <LetterDate date={letter.date} />

//           <div className="mt-3">
//             <LetterMood mood={letter.mood} size="sm" />
//           </div>

//           <div className="mt-3 flex flex-wrap gap-1.5">
//             {letter.tags.slice(0, 3).map((tag) => (
//               <span
//                 key={tag}
//                 className="text-xs font-['Poppins'] text-[#5c534a] bg-[#E8D8C0]/40 px-2 py-0.5 rounded-full"
//               >
//                 #{tag}
//               </span>
//             ))}
//           </div>

//           <p className="mt-3 font-['Poppins'] text-[#5c534a] text-sm leading-relaxed line-clamp-2">
//             {letter.content}
//           </p>
//         </div>
//       </LetterPaper>
//     </motion.div>
//   );
// }

// export default LetterCard;
import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import VintageFrame from '../decor/VintageFrame';
import CoffeeStain from '../decor/CoffeeStain';
import PressedFlower from '../decor/PressedFlower';
import PaperClip from '../decor/PaperClip';
import MaskingTape from '../decor/MaskingTape';
import LetterPaper from './LetterPaper';
import LetterMood from './LetterMood';
import LetterDate from './LetterDate';
import { Coffee, PressedFlowers, Clips, Tapes, Pages } from '../../assets';

function createRng(seed) {
  let state = 2166136261 >>> 0;
  for (let i = 0; i < seed.length; i++) {
    state = (state ^ seed.charCodeAt(i)) >>> 0;
    state = Math.imul(state, 16777619) >>> 0;
  }
  if (state === 0) state = 1;
  return function next() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0xffffffff;
  };
}

const cardVariants = {
  hidden: (c) => ({ opacity: 0, scale: 0.96, x: c.x, y: c.y + 26, rotate: c.rotate }),
  visible: (c) => ({
    opacity: 1,
    scale: 1,
    x: c.x,
    y: c.y,
    rotate: c.rotate,
    transition: { duration: 0.5, delay: c.delay, ease: 'easeOut' },
  }),
  hover: (c) => ({
    scale: 1.05,
    y: c.y - 12,
    rotate: c.rotate,
    transition: { duration: 0.18, ease: 'easeOut' },
  }),
};

/**
 * Accept both raw sample data (`favorite`, `date`, plain-text `content`)
 * and normalized service data (`isFavorite`, `letterDate`, HTML `content`).
 * Everything else already matches. Keeps LetterCard usable from any caller.
 */
function normalizeForCard(letter) {
  if (!letter) {
    return { favorite: false, mood: 'Love', tags: [], title: 'Untitled', dateStr: '', plainContent: '' };
  }

  const favorite = Boolean(letter.isFavorite ?? letter.favorite ?? false);
  const mood = letter.mood || 'Love';
  const tags = Array.isArray(letter.tags) ? letter.tags : [];
  const title = letter.title || 'Untitled';

  const rawDate = typeof letter.date === 'string' ? letter.date.trim() : '';
  const isoDate = letter.letterDate || letter.createdAt || '';
  const dateStr =
    rawDate ||
    (isoDate
      ? new Date(isoDate).toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        })
      : '');

  let plainContent = typeof letter.content === 'string' ? letter.content : '';
  if (/<[a-z][\s\S]*>/i.test(plainContent)) {
    plainContent = plainContent.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  return { favorite, mood, tags, title, dateStr, plainContent };
}

function LetterCard({ letter, onClick, index }) {
  const view = useMemo(() => normalizeForCard(letter), [letter]);

  const decorate = useMemo(() => {
    const seed = letter?.id ?? String(index);
    const rng = createRng(seed);
    const pick = (obj) => {
      const keys = Object.keys(obj);
      return obj[keys[Math.floor(rng() * keys.length)]];
    };
    const r = (min, max) => min + rng() * (max - min);
    const rsign = () => (rng() < 0.5 ? -1 : 1);

    const paper = pick(Pages);

    const hasClip = rng() < 0.85;
    const clipSide = rng() < 0.5 ? 'left' : 'right';
    const hasFlower = rng() < 0.7;
    const flowerSide = rng() < 0.5 ? 'left' : 'right';

    return {
      paper,
      tape: {
        src: pick(Tapes),
        top: `${r(-9, -4)}px`,
        left: `${r(18, 82)}%`,
        width: r(72, 108),
        rotate: r(-4, 5),
        opacity: r(0.82, 0.95),
        zIndex: 3,
      },
      clip: hasClip
        ? {
            src: pick(Clips),
            top: `${r(6, 12)}px`,
            [clipSide]: `${r(8, 16)}px`,
            width: r(36, 46),
            rotate: clipSide === 'right' ? r(-24, -8) : r(8, 24),
            opacity: r(0.7, 0.88),
            zIndex: 4,
          }
        : null,
      flower: hasFlower
        ? {
            src: pick(PressedFlowers),
            bottom: `${r(6, 12)}px`,
            [flowerSide]: `${r(8, 16)}px`,
            width: r(34, 44),
            height: r(34, 44),
            rotate: r(-16, 16),
            opacity: r(0.6, 0.82),
            zIndex: 3,
          }
        : null,
      stain: {
        src: pick(Coffee),
        top: `${r(8, 80)}%`,
        left: `${r(8, 80)}%`,
        width: r(48, 76),
        rotate: r(-45, 45),
        opacity: r(0.032, 0.058),
        scale: r(0.6, 0.9),
        zIndex: 1,
      },
      frame: {
        top: `${r(8, 16)}px`,
        right: `${r(8, 16)}px`,
        rotate: r(2, 6),
        scale: r(0.7, 0.85),
        opacity: r(0.5, 0.75),
      },
      rotate: rsign() * r(1, 3),
      offsetX: rsign() * r(5, 9),
      offsetY: rsign() * r(3, 6),
      shadowOpacity: r(0.15, 0.24),
      shadowRotate: rsign() * r(0.6, 2.2),
      fold: rng() < 0.28,
      delay: index * 0.07,
    };
  }, [letter?.id, index]);

  const custom = {
    x: decorate.offsetX,
    y: decorate.offsetY,
    rotate: decorate.rotate,
    delay: decorate.delay,
  };

  return (
    <motion.div
      variants={cardVariants}
      custom={custom}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      className="relative cursor-pointer group"
      onClick={() => onClick(letter)}
    >
      <div
        className="absolute inset-0 rounded-sm bg-[#E8D8C0]/35"
        style={{
          boxShadow: `0 26px 55px rgba(107,79,59,${decorate.shadowOpacity}), 0 8px 18px rgba(107,79,59,0.1)`,
          rotate: `${decorate.shadowRotate}deg`,
        }}
      />

      <LetterPaper
        paper={decorate.paper}
        deckle={true}
        shadow={false}
        className="overflow-visible border border-[#E8D8C0]/50 transition-shadow duration-300 group-hover:shadow-[0_32px_70px_rgba(107,79,59,0.24)]"
      >
        {decorate.tape && (
          <MaskingTape
            src={decorate.tape.src}
            top={decorate.tape.top}
            left={decorate.tape.left}
            width={decorate.tape.width}
            rotate={decorate.tape.rotate}
            opacity={decorate.tape.opacity}
            zIndex={decorate.tape.zIndex}
            className="pointer-events-none -translate-x-1/2"
          />
        )}

        {decorate.clip && (
          <PaperClip
            src={decorate.clip.src}
            top={decorate.clip.top}
            left={decorate.clip.left}
            right={decorate.clip.right}
            width={decorate.clip.width}
            rotate={decorate.clip.rotate}
            opacity={decorate.clip.opacity}
            zIndex={decorate.clip.zIndex}
            className="pointer-events-none"
          />
        )}

        <VintageFrame
          top={decorate.frame.top}
          right={decorate.frame.right}
          width={52}
          height={52}
          rotate={decorate.frame.rotate}
          opacity={decorate.frame.opacity}
          scale={decorate.frame.scale}
          zIndex={7}
          className="pointer-events-none"
        >
          <div className="w-full h-full bg-[#F2E8DC]/70 backdrop-blur-[2px] rounded flex items-center justify-center">
            <span className="text-[#D4A5A5] text-base">🌸</span>
          </div>
        </VintageFrame>

        {decorate.flower && (
          <PressedFlower
            src={decorate.flower.src}
            bottom={decorate.flower.bottom}
            left={decorate.flower.left}
            right={decorate.flower.right}
            width={decorate.flower.width}
            height={decorate.flower.height}
            rotate={decorate.flower.rotate}
            opacity={decorate.flower.opacity}
            zIndex={decorate.flower.zIndex}
            className="pointer-events-none"
          />
        )}

        <CoffeeStain
          src={decorate.stain.src}
          top={decorate.stain.top}
          left={decorate.stain.left}
          right={decorate.stain.right}
          width={decorate.stain.width}
          height={decorate.stain.width}
          rotate={decorate.stain.rotate}
          opacity={decorate.stain.opacity}
          scale={decorate.stain.scale}
          zIndex={decorate.stain.zIndex}
          className="pointer-events-none"
        />

        {decorate.fold && (
          <div
            className="absolute top-0 right-0 pointer-events-none z-5"
            style={{
              width: 16,
              height: 16,
              clipPath: 'polygon(100% 0, 0 100%, 100% 100%)',
              background: 'linear-gradient(225deg, rgba(255,255,255,0.35) 0%, rgba(0,0,0,0.1) 100%)',
              boxShadow: '2px 2px 3px rgba(0,0,0,0.12)',
            }}
          />
        )}

        <div className="relative z-[11] p-5 pt-6">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-['Cormorant_Garamond'] text-lg text-[#5d4037] leading-tight pr-2">
              {view.title}
            </h3>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClick(letter);
              }}
              className="flex-shrink-0 text-[#a68b6c] hover:text-[#6f4e37] transition-colors"
            >
              <Heart
                className={`w-5 h-5 ${view.favorite ? 'fill-[#6f4e37] text-[#6f4e37]' : ''}`}
              />
            </button>
          </div>

          <LetterDate date={view.dateStr} />

          <div className="mt-3">
            <LetterMood mood={view.mood} size="sm" />
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {view.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs font-['Poppins'] text-[#5c534a] bg-[#E8D8C0]/40 px-2 py-0.5 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>

          <p className="mt-3 font-['Poppins'] text-[#5c534a] text-sm leading-relaxed line-clamp-2">
            {view.plainContent}
          </p>
        </div>
      </LetterPaper>
    </motion.div>
  );
}

export default LetterCard;