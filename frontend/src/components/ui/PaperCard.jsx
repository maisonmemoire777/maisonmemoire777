import { motion } from "framer-motion";
import DecorativeTape from "./DecorativeTape";

function PaperCard({ children, className = "", dateStamp, tape }) {
  return (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.01,
        boxShadow: "0px 35px 90px rgba(107,79,59,0.22)",
      }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`
        relative
        rounded-[32px]
        border
        border-[#E8D8C0]
        bg-[#FFFDF8]
        p-16
        shadow-[0_25px_70px_rgba(107,79,59,0.18)]
        backdrop-blur-sm
        before:absolute
        before:inset-0
        before:rounded-[32px]
        before:bg-gradient-to-br
        before:from-white/30
        before:to-transparent
        before:pointer-events-none
        ${className}
      `}
    >
      {tape ? (
        <img
          src={tape}
          alt=""
          className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 h-7 w-40 rotate-1"
          style={{ filter: "drop-shadow(0 5px 8px rgba(0,0,0,.18))" }}
        />
      ) : (
        <DecorativeTape className="left-1/2 top-0 -translate-x-1/2 -translate-y-1/2" />
      )}

      {dateStamp && (
        <div className="absolute right-12 top-12 text-sm italic text-[#B39273]">
          {dateStamp}
        </div>
      )}

      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
}

export default PaperCard;
