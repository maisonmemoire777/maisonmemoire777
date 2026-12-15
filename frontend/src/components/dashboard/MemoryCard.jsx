import { useState } from "react";
import { motion } from "framer-motion";
import PaperCard from "../ui/PaperCard";
import { CoffeeStain, Ribbon } from "../decor";
import { Coffee, Ribbon as RibbonAssets } from "../../assets";

function MemoryCard({ title, subtitle, icon, children, rotation, className = "" }) {
  const [tilt] = useState(() =>
    rotation != null ? Number(rotation) : Math.random() * 6 - 3,
  );

  return (
    <motion.div
      style={{ rotate: `${tilt}deg` }}
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`inline-block w-full ${className}`}
    >
      <PaperCard className="w-full">
        <CoffeeStain
          src={Coffee.stain2}
          top="58%"
          left="18%"
          width={130}
          height={90}
          rotate={-8}
          opacity={0.07}
          scale={1.1}
          zIndex={-1}
          className="pointer-events-none"
        />

        <div className="relative z-10 flex flex-col items-center text-center">
          {icon && (
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F2E8DC] text-2xl shadow-sm">
              {icon}
            </span>
          )}

          {title && (
            <h2 className="font-['Cormorant_Garamond'] mt-3 text-2xl font-light text-[#5d4037] leading-tight">
              {title}
            </h2>
          )}

          {subtitle && (
            <p className="font-['Poppins'] mt-1 text-sm text-[#6f4e37cc] italic">
              {subtitle}
            </p>
          )}

          {children && <div className="mt-4 w-full">{children}</div>}
        </div>

        <Ribbon
          src={RibbonAssets.ribbon3}
          top="4px"
          right="4px"
          width={48}
          height={110}
          rotate={14}
          opacity={0.45}
          zIndex={10}
          className="pointer-events-none"
        />
      </PaperCard>
    </motion.div>
  );
}

export default MemoryCard;
