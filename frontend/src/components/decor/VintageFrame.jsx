import { memo } from "react";
import { motion } from "framer-motion";

function VintageFrame({
  src,
  children,
  top,
  left,
  right,
  bottom,
  width = 256,
  height = 256,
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
        absolute pointer-events-none select-none overflow-hidden
        rounded-lg border-2 border-[#D4C0A1] bg-[#FAFAF7]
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
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="relative h-full w-full">
          {children}
        </div>
      )}
    </motion.div>
  );
}

export default memo(VintageFrame);

