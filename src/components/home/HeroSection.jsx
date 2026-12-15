import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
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
import { routes } from "../../constants/routes";
import {
  PressedFlowers,
  Coffee,
  Clips,
  Ribbon as RibbonAssets,
  Seals,
  Tapes,
} from "../../assets";

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: 0.5 + i * 0.15,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

function HeroSection() {
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const yFlowersFar = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const yFlowersNear = useTransform(scrollYProgress, [0, 1], [0, -280]);
  const yCard = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const opacityCard = useTransform(scrollYProgress, [0, 0.7], [1, 0.3]);

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMouse({ x: x * 14, y: y * 14 });
    setTilt({ x: -y * 3, y: x * 3 });
  };

  const resetMouse = () => {
    setMouse({ x: 0, y: 0 });
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetMouse}
      className="relative min-h-screen overflow-hidden bg-[#F7F2EA]"
    >
      {/* Far layer — barely moves on scroll */}
      <motion.div style={{ y: yFlowersFar }} className="absolute inset-0 pointer-events-none">
        <Sunlight />
        <BackgroundDecor />
        <VintageDesk />
        <MemoryCluster />

        <PressedFlower
          src={PressedFlowers.pressed4}
          top="-30px"
          left="-40px"
          width={320}
          rotate={-18}
          opacity={0.9}
          zIndex={2}
        />
        <PressedFlower
          src={PressedFlowers.pressed1}
          bottom="-30px"
          right="-40px"
          width={300}
          rotate={18}
          opacity={0.85}
          zIndex={2}
        />

        <CoffeeStain
          src={Coffee.stain2}
          bottom="40px"
          left="40px"
          width={180}
          rotate={-12}
          opacity={0.18}
          zIndex={1}
        />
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

      {/* Near layer — moves more on scroll */}
      <motion.div style={{ y: yFlowersNear }} className="absolute inset-0 pointer-events-none">
        <RoseDecoration />
        <FloatingDust />
      </motion.div>

      {/* Mouse parallax layer */}
      <motion.div
        animate={{ x: mouse.x, y: mouse.y }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 pointer-events-none"
      >
        <Polaroid
          top="20px"
          right="24px"
          width={160}
          height={190}
          rotate={6}
          opacity={0.95}
          zIndex={3}
        />
        <PaperClip
          src={Clips.clip1}
          top="80px"
          right="40px"
          width={120}
          rotate={18}
          opacity={0.75}
          zIndex={2}
        />

        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute"
          style={{ bottom: "180px", left: "50%", transform: "translateX(-50%)" }}
        >
          <WaxSeal src={Seals.seal2} width={80} rotate={-5} opacity={0.9} zIndex={4} />
        </motion.div>

        <motion.div
          animate={{ rotate: [24, 27, 24] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute"
          style={{ bottom: "110px", right: "140px" }}
        >
          <Ribbon src={RibbonAssets.ribbon3} width={100} rotate={25} opacity={0.85} zIndex={3} />
        </motion.div>
      </motion.div>

      {/* Hero card: scroll drift + 3D tilt */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 py-20">
        <motion.div
          style={{ y: yCard, opacity: opacityCard }}
          className="flex w-full justify-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            style={{
              rotateX: tilt.x,
              rotateY: tilt.y,
              transformPerspective: 1200,
            }}
            className="w-full max-w-4xl"
          >
            <PaperCard className="w-full text-center" dateStamp="July 2026" tape={Tapes.tape2}>
              <motion.div variants={reveal} initial="hidden" animate="show" custom={0}>
                <SectionTitle title="Until We Meet" subtitle="Every page is waiting for you." />
              </motion.div>

              <motion.div variants={reveal} initial="hidden" animate="show" custom={1}>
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
              </motion.div>

              <motion.div variants={reveal} initial="hidden" animate="show" custom={2}>
                <PrimaryButton icon="♡" onClick={() => navigate(routes.dashboard)}>
                  Open My Heart
                </PrimaryButton>
              </motion.div>

              <motion.p
                variants={reveal}
                initial="hidden"
                animate="show"
                custom={3}
                className="mt-14 italic text-[#8B6A4E] text-lg"
              >
                &ldquo;One day these pages will finally belong to someone besides me.&rdquo;
              </motion.p>

              <motion.p
                variants={reveal}
                initial="hidden"
                animate="show"
                custom={4}
                className="mt-8 text-right text-2xl text-[#8B6A4E] font-['Dancing_Script'] opacity-85"
              >
                — Sri
              </motion.p>
            </PaperCard>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        style={{ opacity: opacityCard }}
        className="pointer-events-none absolute bottom-8 left-1/2 z-20 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1"
        >
          <span className="font-['Dancing_Script'] text-sm text-[#8B6A4E]/70">scroll gently</span>
          <span className="text-lg text-[#8B6A4E]/50">↓</span>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default HeroSection;