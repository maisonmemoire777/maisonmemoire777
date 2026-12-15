import { motion } from "framer-motion";

const dashboardGrid = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.25 },
  },
};

function DashboardGrid({ children, className = "" }) {
  return (
    <motion.div
      variants={dashboardGrid}
      initial="initial"
      animate="animate"
      className={`
        mx-auto
        grid w-full
        grid-cols-1
        md:grid-cols-2
        lg:grid-cols-3
        gap-8
        px-4
        md:px-6
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}

export default DashboardGrid;
