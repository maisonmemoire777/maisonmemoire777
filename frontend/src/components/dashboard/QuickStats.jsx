import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import PaperCard from "../ui/PaperCard";
import { CoffeeStain, PressedFlower, PaperClip } from "../decor";
import { Coffee, PressedFlowers, Clips } from "../../assets";
import sampleLetters from "../../data/sampleLetters";

function StatNote({ icon, title, value, delay = 0 }) {
  const [tilt] = useState(() => Math.random() * 6 - 3);

  return (
    <motion.div
      style={{ rotate: `${tilt}deg` }}
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className="inline-block w-full"
    >
      <PaperCard className="w-full p-8">
        <CoffeeStain
          src={Coffee.stain2}
          top="50%"
          left="10%"
          width={70}
          height={45}
          rotate={-10}
          opacity={0.06}
          scale={1.1}
          zIndex={-1}
          className="pointer-events-none"
        />

        <PaperClip
          src={Clips.clip1}
          top="6px"
          right="10px"
          width={50}
          rotate={14}
          opacity={0.7}
          zIndex={15}
          className="pointer-events-none"
        />

        <div className="relative z-10 flex flex-col items-center text-center">
          <span className="text-3xl">{icon}</span>
          <h3 className="font-['Cormorant_Garamond'] mt-2 text-base font-light text-[#5d4037] leading-tight">
            {title}
          </h3>
          <p className="font-['Cormorant_Garamond'] mt-3 text-4xl font-light text-[#5d4037]">
            {value}
          </p>
          <span className="mt-3 text-[#D4A5A5] text-sm">♡</span>
        </div>

        <PressedFlower
          src={PressedFlowers.pressed3}
          bottom="0"
          right="0"
          width={45}
          height={45}
          rotate={18}
          opacity={0.6}
          zIndex={10}
          className="pointer-events-none"
        />
      </PaperCard>
    </motion.div>
  );
}

function QuickStats({ className = "" }) {
  const stats = useMemo(() => {
    const total = sampleLetters.length;
    const favorites = sampleLetters.filter((l) => l.favorite).length;
    const earliest = sampleLetters.reduce(
      (min, l) =>
        new Date(l.createdAt) < new Date(min.createdAt) ? l : min,
      sampleLetters[0],
    );
    const daysWaiting = Math.ceil(
      (new Date() - new Date(earliest.createdAt)) / (1000 * 60 * 60 * 24),
    );

    return [
      { icon: "✉️", title: "Letters Written", value: total.toLocaleString() },
      { icon: "♡", title: "Moments Saved", value: favorites.toLocaleString() },
      { icon: "🌸", title: "Days Waiting", value: daysWaiting.toLocaleString() },
    ];
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`col-span-1 md:col-span-2 lg:col-span-3 ${className}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <StatNote key={i} {...stat} delay={i * 0.1} />
        ))}
      </div>
    </motion.div>
  );
}

export default QuickStats;
