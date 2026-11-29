import { memo } from 'react';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import Envelope from './Envelope';
import LetterEmpty from './LetterEmpty';
import { envelopeLook } from '../../utils/envelopeLook';

function DeleteButton({ onClick, title }) {
  return (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        onClick();
      }}
      title={`Delete “${title}”`}
      aria-label={`Delete the letter ${title}`}
      className="absolute -right-1 -top-1 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#E0CFB0] bg-[#FDF8EE]/92 text-[#8B3A3A] opacity-0 shadow-[0_6px_18px_rgba(107,79,59,0.22)] backdrop-blur-sm transition-all duration-300 hover:border-[#8B3A3A]/50 hover:bg-[#FBF0F0] focus-visible:opacity-100 focus-visible:outline-none group-hover:opacity-100 sm:-right-2 sm:-top-2"
    >
      <Trash2 size={14} strokeWidth={1.8} />
    </button>
  );
}

/**
 * The collection is a desk, not a list: every envelope keeps its own tilt,
 * offset and shadow so the grid never reads as a table of cards. A letter can
 * always be let go from here, without opening it first.
 */
function EnvelopeGrid({
  letters,
  onOpen,
  onWriteFirst,
  onRequestDelete,
  isLoading = false,
  emptyState,
}) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-10 pb-16 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-14 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="aspect-[1.52/1] animate-pulse rounded-[6px] bg-[#E8DCC8]/45"
          />
        ))}
      </div>
    );
  }

  if (letters.length === 0) {
    return <LetterEmpty {...emptyState} onWriteFirst={onWriteFirst} />;
  }

  return (
    <div className="grid grid-cols-1 items-start gap-x-8 gap-y-14 pb-20 sm:grid-cols-2 lg:grid-cols-3">
      {letters.map((letter, index) => {
        const look = envelopeLook(letter);

        return (
          <motion.div
            key={letter.id}
            className="group relative w-full"
            style={{ translate: `${look.offsetX}px ${look.offsetY}px` }}
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: Math.min(index, 8) * 0.07, ease: 'easeOut' }}
          >
            <button
              type="button"
              onClick={() => onOpen(letter)}
              className="block w-full cursor-pointer pb-6 focus:outline-none"
              aria-label={`Open the letter ${letter.title}`}
            >
              <span
                className="pointer-events-none absolute -inset-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(197,160,89,0.14) 0%, rgba(197,160,89,0) 70%)',
                }}
              />
              <span className="relative block">
                <Envelope
                  letter={letter}
                  rotation={look.rotation}
                  onOpen={() => onOpen(letter)}
                  className="transition-transform duration-300 group-focus-within:scale-[1.02]"
                />
              </span>
              <span
                className="pointer-events-none mt-4 block text-center font-['Poppins'] text-[10px] uppercase tracking-[0.24em] text-[#A68B6C] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
              >
                Open
              </span>
            </button>

            {onRequestDelete && (
              <DeleteButton title={letter.title} onClick={() => onRequestDelete(letter)} />
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

export default memo(EnvelopeGrid);
