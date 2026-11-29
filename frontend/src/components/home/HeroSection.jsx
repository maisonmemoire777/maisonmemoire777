import { motion } from "framer-motion";
import { useState } from "react";
import {
  PressedFlower,
  CoffeeStain,
  PaperClip,
  Ribbon,
  WaxSeal,
  Polaroid,
  Sunlight,
  VintageDesk,
  FloatingDust,
  RoseDecoration,
} from "../decor";
import BackgroundDecor from "./BackgroundDecor";
import MemoryCluster from "./MemoryCluster";
import PaperCard from "../ui/PaperCard";
import PrimaryButton from "../ui/PrimaryButton";
import SectionTitle from "../ui/SectionTitle";

import {
  PressedFlowers,
  Coffee,
  Clips,
  Ribbon as RibbonAssets,
  Seals,
  Tapes,
} from "../../assets";

const paperEnter = {
  initial: { opacity: 0, scale: 0.95, rotate: -2, y: 60 },
  animate: { opacity: 1, scale: 1, rotate: 0, y: 0 },
  transition: { duration: 1.2, ease: "easeOut" },
};

const fadeIn = (delay = 0) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.7, delay },
});

function HeroSection() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = ((clientX / innerWidth) - 0.5) * 16;
    const y = ((clientY / innerHeight) - 0.5) * 16;
    setMouse({ x, y });
  };

  return (
    <section
      className="relative min-h-screen overflow-hidden bg-[#F7F2EA]"
      onMouseMove={handleMouseMove}
    >
      <motion.div
        animate={{ x: mouse.x, y: mouse.y }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <Sunlight />

        <BackgroundDecor />

        <VintageDesk />

        <MemoryCluster />

        <Polaroid
          top="20"
          right="24"
          width={160}
          height={190}
          rotate={6}
          opacity={0.95}
          zIndex={3}
        />

        <motion.div {...fadeIn(0.15)}>
          <PressedFlower
            src={PressedFlowers.pressed4}
            top="-30px"
            left="-40px"
            width={320}
            rotate={-18}
            opacity={0.9}
            zIndex={2}
          />
        </motion.div>

        <motion.div {...fadeIn(0.3)}>
          <PressedFlower
            src={PressedFlowers.pressed1}
            bottom="-30px"
            right="-40px"
            width={300}
            rotate={18}
            opacity={0.85}
            zIndex={2}
          />
        </motion.div>

        <motion.div {...fadeIn(0.4)}>
          <CoffeeStain
            src={Coffee.stain2}
            bottom="40px"
            left="40px"
            width={180}
            rotate={-12}
            opacity={0.18}
            zIndex={1}
          />
        </motion.div>

        <motion.div {...fadeIn(0.5)}>
          <CoffeeStain
            src={Coffee.stain3}
            bottom="60px"
            right="60px"
            width={160}
            rotate={8}
            opacity={0.12}
            zIndex={1}
          />
        </motion.div>

        <motion.div {...fadeIn(0.25)}>
          <PaperClip
            src={Clips.clip1}
            top="80px"
            right="40px"
            width={120}
            rotate={18}
            opacity={0.75}
            zIndex={2}
          />
        </motion.div>

        <motion.div {...fadeIn(0.7)}>
          <WaxSeal
            src={Seals.seal2}
            bottom="180px"
            left="50%"
            width={80}
            rotate={-5}
            opacity={0.9}
            zIndex={4}
          />
        </motion.div>

        <motion.div {...fadeIn(0.8)}>
          <Ribbon
            src={RibbonAssets.ribbon3}
            bottom="110px"
            right="140px"
            width={100}
            rotate={25}
            opacity={0.85}
            zIndex={3}
          />
        </motion.div>

        <RoseDecoration />

        <FloatingDust />
      </motion.div>

      <div className="relative z-10 flex min-h-screen items-center justify-center px-6">

        <motion.div {...paperEnter}>
          <PaperCard className="max-w-4xl text-center" dateStamp="July 2026" tape={Tapes.tape2}>

            <SectionTitle
              title="Until We Meet"
              subtitle="Every page is waiting for you."
            />

            <p className="text-xl text-[#6B4F3B] leading-10 mb-10">
              There are words I have never spoken,
              <br />
              dreams I have never shared,
              <br />
              and memories that don&apos;t exist yet.
              <br />
              <br />
              I&apos;m writing them anyway...
              <br />
              <br />
              because one day,
              <br />
              I hope they&apos;ll belong to you.
            </p>

            <PrimaryButton icon="♡">
              Open My Heart
            </PrimaryButton>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 2 }}
              className="mt-14 italic text-[#8B6A4E] text-lg"
            >
              "One day these pages will finally belong to someone besides me."
            </motion.p>

            <p className="mt-8 text-right text-2xl text-[#8B6A4E] font-['Dancing_Script'] opacity-85">
              — Sri
            </p>

          </PaperCard>
        </motion.div>

      </div>

    </section>
  );
}

export default HeroSection;
