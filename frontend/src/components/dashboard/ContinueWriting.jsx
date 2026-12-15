import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import PaperCard from "../ui/PaperCard";
import PrimaryButton from "../ui/PrimaryButton";
import { CoffeeStain, PressedFlower } from "../decor";
import { Coffee, PressedFlowers } from "../../assets";
import sampleLetters from "../../data/sampleLetters";

function ContinueWriting({ className = "" }) {
  const navigate = useNavigate();

  const latest = useMemo(() => {
    const sorted = [...sampleLetters].sort(
      (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt),
    );
    return sorted[0] || null;
  }, []);

  const preview = latest
    ? latest.content.length > 120
      ? latest.content.slice(0, 120) + "…"
      : latest.content
    : null;

  const lastEdited = latest
    ? new Date(latest.updatedAt).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : null;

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
          top="50%"
          left="10%"
          width={110}
          height={70}
          rotate={-10}
          opacity={0.06}
          scale={1.1}
          zIndex={-1}
          className="pointer-events-none"
        />

        <div className="relative z-10 flex flex-col items-center text-center">
          <h2 className="font-['Cormorant_Garamond'] text-2xl font-light text-[#5d4037] leading-tight">
            Continue Writing
          </h2>

          <p className="font-['Poppins'] mt-2 text-sm text-[#6f4e37cc] italic">
            Every unfinished letter is another conversation waiting to happen.
          </p>

          {latest && (
            <>
              <h3 className="font-['Cormorant_Garamond'] mt-5 text-xl font-light text-[#5d4037] leading-tight">
                {latest.title}
              </h3>

              <p className="font-['Poppins'] mt-1 text-xs text-[#b39273] italic">
                Last edited: {lastEdited}
              </p>

              <p className="font-['Poppins'] mt-3 text-sm text-[#6f4e37] line-clamp-2">
                {preview}
              </p>
            </>
          )}

          <div className="mt-5 w-full">
            <PrimaryButton
              onClick={() => latest && navigate(`/editor/${latest.id}`)}
            >
              Continue Writing →
            </PrimaryButton>
          </div>
        </div>

        <PressedFlower
          src={PressedFlowers.pressed3}
          bottom="0"
          right="0"
          width={80}
          height={80}
          rotate={18}
          opacity={0.8}
          zIndex={10}
          className="pointer-events-none"
        />
      </PaperCard>
    </motion.div>
  );
}

export default ContinueWriting;