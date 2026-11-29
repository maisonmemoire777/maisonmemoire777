import { useMemo } from "react";
import { motion } from "framer-motion";
import PaperCard from "../ui/PaperCard";
import { CoffeeStain, PressedFlower, WaxSeal, Ribbon } from "../decor";
import { Coffee, PressedFlowers, Ribbon as RibbonAssets, Seals } from "../../assets";

const quotes = [
  "Some stories begin long before two people meet.",
  "I wrote these pages hoping they'd someday feel like home.",
  "Love often begins with words never sent.",
  "The smallest memories become the biggest treasures.",
  "One day these letters will have your fingerprints too.",
  "Distance only changes the pages, never the feelings.",
  "Maybe we're already part of each other's story.",
  "Some promises are written before they're spoken.",
  "Every page is another heartbeat.",
  "The waiting makes the meeting beautiful.",
  "I keep writing because I still believe in someday.",
  "The ink fades, but the intention remains.",
  "Every word is a small act of faith.",
  "Letters are the closest thing to time travel.",
  "What we share in private becomes ours forever.",
  "The quietest love leaves the loudest echoes.",
  "I write to the future you won't yet recognize.",
  "Some conversations only happen on paper.",
  "The best stories are the ones still being written.",
  "A letter outlasts the moment it was written.",
  "Hope is just a word until you give it a page.",
];

function FavoriteQuote({ className = "" }) {
  const quote = useMemo(
    () => quotes[Math.floor(Math.random() * quotes.length)],
    [],
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`inline-block w-full ${className}`}
    >
      <PaperCard className="w-full">
        <CoffeeStain
          src={Coffee.stain2}
          top="60%"
          left="15%"
          width={90}
          height={55}
          rotate={-10}
          opacity={0.05}
          scale={1.1}
          zIndex={-1}
          className="pointer-events-none"
        />

        <div className="relative z-10 flex flex-col items-center text-center">
          <h2 className="font-['Cormorant_Garamond'] text-lg font-light text-[#5d4037] leading-tight tracking-wide uppercase">
            Today&apos;s Thought
          </h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            className="font-['Cormorant_Garamond'] mt-5 text-xl font-light text-[#5d4037] italic leading-relaxed"
          >
            &ldquo;{quote}&rdquo;
          </motion.p>

          <p className="font-['Cormorant_Garamond'] mt-5 text-sm text-[#8B6A4E] italic">
            — Until We Meet
          </p>
        </div>

        <PressedFlower
          src={PressedFlowers.pressed3}
          top="12px"
          right="12px"
          width={55}
          height={55}
          rotate={18}
          opacity={0.7}
          zIndex={10}
          className="pointer-events-none"
        />

        <WaxSeal
          src={Seals.seal2}
          bottom="20px"
          left="20px"
          width={45}
          height={45}
          rotate={-5}
          opacity={0.85}
          zIndex={10}
          className="pointer-events-none"
        />

        <Ribbon
          src={RibbonAssets.ribbon3}
          bottom="10px"
          right="10px"
          width={40}
          height={70}
          rotate={-12}
          opacity={0.3}
          zIndex={10}
          className="pointer-events-none"
        />
      </PaperCard>
    </motion.div>
  );
}

export default FavoriteQuote;
