import { memo } from "react";
import { motion } from "framer-motion";

function Sunlight() {
  return (
    <motion.div
      className="absolute top-0 left-0 h-full w-full pointer-events-none overflow-hidden"
      animate={{ x: [0, 40, 0], opacity: [0.55, 0.72, 0.55] }}
      transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="absolute -top-32 -left-24 h-[700px] w-[700px] rounded-full bg-yellow-100/30 blur-[140px]" />
      <div className="absolute top-0 left-0 h-full w-[450px] bg-gradient-to-r from-yellow-50/20 to-transparent" />
    </motion.div>
  );
}

export default memo(Sunlight);

