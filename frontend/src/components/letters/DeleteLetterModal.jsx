import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LetterPaper from './LetterPaper';
import { LETTER_COPY } from '../../constants/letters';

const COPY = LETTER_COPY.delete;

/**
 * Deleting is never a single click. The letter is always kept until the
 * confirmation below is explicitly accepted.
 */
function DeleteLetterModal({ isOpen, letterTitle, onKeep, onConfirm }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onKeep();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onKeep]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-label={COPY.title}
        >
          <button
            type="button"
            aria-label={COPY.keep}
            onClick={onKeep}
            className="absolute inset-0 cursor-default bg-[#4A342A]/45 backdrop-blur-[3px]"
          />

          <motion.div
            className="relative w-full max-w-md"
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <LetterPaper paperStyle="classicCream" className="px-8 py-10 text-center">
              <p className="font-['Poppins'] text-[10px] uppercase tracking-[0.34em] text-[#A68B6C]">
                {COPY.title}
              </p>

              <h2 className="mt-4 font-['Cormorant_Garamond'] text-2xl leading-snug text-[#4A342A]">
                {COPY.question}
              </h2>

              {letterTitle ? (
                <p className="mt-2 font-['Dancing_Script'] text-xl text-[#6F4E37]">
                  “{letterTitle}”
                </p>
              ) : null}

              <p className="mt-4 font-['Poppins'] text-xs leading-relaxed text-[#8A7561]">
                {COPY.line}
              </p>

              <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-center">
                <button
                  type="button"
                  onClick={onKeep}
                  className="rounded-full border border-[#C9B392] px-6 py-2.5 font-['Poppins'] text-sm text-[#6F4E37] transition-colors hover:bg-[#6F4E37]/5"
                >
                  {COPY.keep}
                </button>
                <button
                  type="button"
                  onClick={onConfirm}
                  className="rounded-full bg-[#8B3A3A] px-6 py-2.5 font-['Poppins'] text-sm text-[#FBF6EC] shadow-md transition-colors hover:bg-[#7A3030]"
                >
                  {COPY.confirm}
                </button>
              </div>
            </LetterPaper>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default DeleteLetterModal;
