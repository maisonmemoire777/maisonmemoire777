import { motion } from "framer-motion";
import { CoffeeStain, PressedFlower } from "../decor";
import { Coffee, PressedFlowers } from "../../assets";

function DashboardHeader() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="relative mx-auto max-w-6xl px-4 pt-10 pb-8 text-center"
    >
      <CoffeeStain
        src={Coffee.stain2}
        top="28%"
        left="10%"
        width={240}
        height={160}
        rotate={-12}
        opacity={0.06}
        scale={1.2}
        className="pointer-events-none"
      />

      <div className="relative z-10">
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="font-['Cormorant_Garamond'] text-4xl font-light text-[#5d4037] leading-tight tracking-tight sm:text-5xl md:text-6xl"
        >
          Good Evening,
          <br />
          Sri 🌿
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
          className="font-['Poppins'] mt-4 max-w-xl text-pretty text-sm italic text-[#6f4e37] sm:text-base"
        >
          Today&apos;s page is still blank.
          <br />
          Write something your future partner may one day smile about.
        </motion.p>
      </div>

      <PressedFlower
        src={PressedFlowers.pressed3}
        top="0"
        right="0"
        width={108}
        height={108}
        rotate={18}
        opacity={0.85}
        zIndex={20}
        className="pointer-events-none"
      />
    </motion.header>
  );
}

export default DashboardHeader;
