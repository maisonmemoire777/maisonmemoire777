/* eslint-disable react-hooks/purity */
import { motion } from "framer-motion";
import { useMemo, memo } from "react";

function FloatingDust() {
  const particles = useMemo(() => {
    return Array.from({ length: 12 }, () => ({
      size: Math.random() * 4 + 2,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      duration: Math.random() * 6 + 6,
      delay: Math.random() * 5,
      opacityMax: Math.random() * 0.2 + 0.1,
    }));
  }, []);

  return (
    <>
      {particles.map((p, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -15, 0],
            opacity: [0, p.opacityMax, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute rounded-full bg-white"
          style={{
            width: p.size,
            height: p.size,
            left: p.left,
            top: p.top,
          }}
        />
      ))}
    </>
  );
}

export default memo(FloatingDust);
