import { motion } from "framer-motion";

function PressedFlower({ size = 80, className = "" }) {
  return (
    <motion.div
      animate={{ rotate: [0, 3, -2, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className={`relative ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="30" r="14" fill="#D4A5A5" opacity="0.85" />
        <circle cx="34" cy="48" r="14" fill="#D4A5A5" opacity="0.65" />
        <circle cx="66" cy="48" r="14" fill="#D4A5A5" opacity="0.65" />
        <circle cx="40" cy="65" r="14" fill="#D4A5A5" opacity="0.5" />
        <circle cx="60" cy="65" r="14" fill="#D4A5A5" opacity="0.5" />
        <circle cx="50" cy="42" r="8" fill="#C6A87D" opacity="0.7" />
      </svg>
    </motion.div>
  );
}

export default PressedFlower;
