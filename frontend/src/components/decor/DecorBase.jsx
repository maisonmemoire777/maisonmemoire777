import { memo, useMemo } from "react";
import { motion } from "framer-motion";

const animationPresets = {
  static({ opacity, rotate, scale }) {
    return {
      initial: { opacity, rotate, scale },
      animate: { opacity, rotate, scale },
    };
  },

  fadeIn({ opacity, rotate, scale }) {
    return {
      initial: { opacity: 0, rotate, scale },
      animate: { opacity, rotate, scale },
      transition: { duration: 1.5, ease: "easeOut" },
    };
  },

  sway({ opacity, rotate, scale }) {
    return {
      initial: { opacity: 0, rotate, scale },
      animate: {
        opacity,
        rotate: [rotate - 1, rotate + 1, rotate - 1],
        scale,
      },
      transition: {
        opacity: { duration: 1.5, ease: "easeOut" },
        rotate: {
          duration: 10,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        },
      },
    };
  },

  float({ opacity, rotate, scale }) {
    return {
      initial: { opacity: 0, y: 0 },
      animate: {
        opacity,
        y: [-2, 2, -2],
        rotate,
        scale,
      },
      transition: {
        opacity: { duration: 1.5, ease: "easeOut" },
        y: {
          duration: 4,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        },
      },
    };
  },

  pop({ opacity, rotate, scale }) {
    return {
      initial: { opacity: 0, scale: 0.3 },
      animate: { opacity, rotate, scale },
      transition: { duration: 0.6, ease: "easeOut" },
    };
  },

  hoverRotate({ opacity, rotate, scale }) {
    return {
      initial: { opacity, rotate, scale },
      animate: { opacity, rotate, scale },
      whileHover: { rotate: rotate + 2 },
      transition: { duration: 0.2, ease: "easeOut" },
    };
  },

  hoverLift({ opacity, rotate, scale }) {
    return {
      initial: { opacity, rotate, scale },
      animate: { opacity, rotate, scale },
      whileHover: { y: -6, rotate, scale: scale * 1.1 },
      transition: { duration: 0.3, ease: "easeOut" },
    };
  },
};

function DecorBase({
  src,
  top,
  left,
  right,
  bottom,
  width,
  height,
  rotate = 0,
  opacity = 1,
  scale = 1,
  zIndex,
  className = "",
  style,
  animation = "static",
  ...rest
}) {
  const baseStyle = useMemo(
    () => ({
      position: "absolute",
      top,
      left,
      right,
      bottom,
      width,
      height,
      zIndex,
      filter: "drop-shadow(3px 8px 10px rgba(0,0,0,.15))",
      ...style,
    }),
    [top, left, right, bottom, width, height, zIndex, style],
  );

  const motionProps = useMemo(
    () => animationPresets[animation]
      ? animationPresets[animation]({ opacity, rotate, scale })
      : {},
    [animation, opacity, rotate, scale],
  );

  return (
    <motion.img
      src={src}
      loading="lazy"
      decoding="async"
      className={`pointer-events-none select-none ${className}`}
      style={baseStyle}
      {...motionProps}
      {...rest}
    />
  );
}

export default memo(DecorBase);

