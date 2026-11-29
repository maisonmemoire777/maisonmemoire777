import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import PaperCard from "../ui/PaperCard";
import PrimaryButton from "../ui/PrimaryButton";
import { CoffeeStain, PressedFlower, Ribbon } from "../decor";
import { Coffee, PressedFlowers, Ribbon as RibbonAssets, Tapes } from "../../assets";

const prompts = [
  "What made you smile today?",
  "What would you tell your future partner about today?",
  "What is one thing you hope never changes?",
  "What song reminds you of your future?",
  "What made today unforgettable?",
  "If they were beside you today, what would you have said?",
  "What are you grateful for today?",
  "What little detail do you hope they notice about you?",
  "What dream feels closer today?",
  "What memory do you hope to create together?",
  "What quiet moment from today stays with you?",
  "What would you write in a letter you never send?",
  "What color describes the feeling of today?",
  "What small act of kindness touched you?",
  "What do you wish you could tell the version of you from last year?",
  "What sound or smell brought you comfort today?",
  "What would your future self thank you for doing today?",
  "What is one thing you want to feel more of this week?",
  "What moment from today would you frame on a wall?",
  "What does the sky remind you of right now?",
];

function DailyPrompt({ className = "" }) {
  const navigate = useNavigate();

  const prompt = useMemo(
    () => prompts[Math.floor(Math.random() * prompts.length)],
    [],
  );

  return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`inline-block w-full ${className}`}
      >
      <PaperCard className="w-full" tape={Tapes.tape2}>
        <CoffeeStain
          src={Coffee.stain2}
          top="55%"
          left="12%"
          width={100}
          height={65}
          rotate={-8}
          opacity={0.06}
          scale={1.1}
          zIndex={-1}
          className="pointer-events-none"
        />

        <div className="relative z-10 flex flex-col items-center text-center">
          <h2 className="font-['Cormorant_Garamond'] text-2xl font-light text-[#5d4037] leading-tight">
            Today&apos;s Prompt
          </h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="font-['Poppins'] mt-4 text-sm text-[#6f4e37] italic leading-relaxed"
          >
            &ldquo;{prompt}&rdquo;
          </motion.p>

          <div className="mt-6 w-full">
            <PrimaryButton
              onClick={() => navigate("/editor")}
            >
              Start Writing →
            </PrimaryButton>
          </div>
        </div>

        <PressedFlower
          src={PressedFlowers.pressed3}
          bottom="0"
          right="0"
          width={70}
          height={70}
          rotate={18}
          opacity={0.75}
          zIndex={10}
          className="pointer-events-none"
        />

        <Ribbon
          src={RibbonAssets.ribbon3}
          top="4px"
          right="4px"
          width={36}
          height={90}
          rotate={14}
          opacity={0.35}
          zIndex={10}
          className="pointer-events-none"
        />
      </PaperCard>
    </motion.div>
  );
}

export default DailyPrompt;