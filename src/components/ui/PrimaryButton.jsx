import { motion } from "framer-motion";

function PrimaryButton({
  children,
  onClick,
  type = "button",
  className = "",
  icon,
}) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{
        y: -3,
        scale: 1.02,
        filter: "brightness(1.08)",
        boxShadow: "0px 25px 50px rgba(80,50,30,0.35)",
      }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={`
        relative inline-flex items-center justify-center gap-2 rounded-full
        bg-gradient-to-r from-[#6B4F3B] to-[#8B6A4E]
        px-10 py-4 text-lg font-medium text-white
        shadow-xl transition-all duration-300
        ${className}
      `}
    >
      {icon && (
        <motion.span
          whileHover={{ scale: 1.3 }}
          transition={{ duration: 0.2 }}
          className="inline-block"
        >
          {icon}
        </motion.span>
      )}
      <span>{children}</span>
    </motion.button>
  );
}

export default PrimaryButton;
