import { motion } from 'framer-motion';
import { LETTER_COPY } from '../../constants/letters';
import PrimaryButton from '../ui/PrimaryButton';

const COPY = LETTER_COPY.emptyState;

/**
 * The box is empty, not the app. Wording lives in constants/letters.js so it
 * can be rewritten later without touching this component.
 */
function LetterEmpty({
  onWriteFirst,
  icon = COPY.icon,
  title = COPY.title,
  line = COPY.line,
  hint = COPY.hint,
  action = COPY.action,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="flex flex-col items-center justify-center px-4 py-24 text-center"
    >
      <motion.div
        initial={{ scale: 0.86, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.6, ease: 'easeOut' }}
        className="relative mb-8"
      >
        <span className="relative flex h-28 w-28 items-center justify-center rounded-full border border-dashed border-[#D8C6A6] bg-[#FBF6EC]/70">
          <span className="text-4xl">{icon}</span>
          <span className="absolute -bottom-1 -right-1 text-lg">❀</span>
        </span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className="max-w-xl font-['Cormorant_Garamond'] text-3xl leading-tight tracking-tight text-[#5D4037] md:text-4xl"
      >
        {title}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.42, duration: 0.7 }}
        className="mt-4 max-w-md font-['Cormorant_Garamond'] text-lg italic leading-relaxed text-[#6F4E37]/85"
      >
        {line}
      </motion.p>

      {hint && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.52, duration: 0.7 }}
          className="mt-3 max-w-sm font-['Poppins'] text-xs leading-relaxed text-[#A68B6C]"
        >
          {hint}
        </motion.p>
      )}

      {onWriteFirst && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.62, duration: 0.6 }}
          className="mt-10"
        >
          <PrimaryButton onClick={onWriteFirst}>{action}</PrimaryButton>
        </motion.div>
      )}
    </motion.div>
  );
}

export default LetterEmpty;
