import { memo } from "react";
import { motion } from "framer-motion";

function Polaroid({
  src,
  children,
  top,
  left,
  right,
  bottom,
  width = 240,
  height = 280,
  rotate = 0,
  opacity = 1,
  scale = 1,
  zIndex,
  className = "",
  style,
  ...rest
}) {
  return (
    <motion.div
      animate={{ opacity, rotate, scale }}
      whileHover={{ y: -6, scale: scale * 1.1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`
        absolute pointer-events-none select-none
        h-48 w-36 rounded-md bg-white shadow-[0_25px_70px_rgba(107,79,59,0.18)] p-2
        ${className}
      `}
      style={{ top, left, right, bottom, width, height, zIndex, ...style }}
      {...rest}
    >
      {src ? (
        <motion.img
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover rounded-sm"
        />
      ) : (
        <div
          className="
            flex h-full w-full items-center justify-center
            rounded-sm bg-[#F7F4EE] text-center
            font-['Dancing_Script'] text-xl text-[#A68B76]
          "
        >
          {children || (
            <>
              Coming Soon<br />♡
            </>
          )}
        </div>
      )}
    </motion.div>
  );
}

export default memo(Polaroid);

