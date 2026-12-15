import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { isLetterLocked, daysUntilUnlock } from '../../utils/letterModel';
import {
  ArrowLeft,
  Heart,
  Pencil,
  Share2,
  Trash2,
  Eye,
  Check,
  Lock,
} from 'lucide-react';
import LetterSheet from './LetterSheet';
import { LETTER_COPY, VISIBILITY_OPTIONS, getVisibilityOption } from '../../constants/letters';
import { PressedFlowers } from '../../assets';

const ICONS = {
  onlyMe: Lock,
  partner: Share2,
  family: Heart,
  public: Eye,
};

function ReaderAction({ icon: Icon, label, onClick, active = false, tone = 'default' }) {
  const toneClass =
    tone === 'danger'
      ? 'text-[#8B3A3A] hover:bg-[#8B3A3A]/8'
      : active
        ? 'bg-[#5D4037] text-[#FBF6EC] hover:bg-[#6F4E37]'
        : 'text-[#6F4E37] hover:bg-[#6F4E37]/8';

  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      className={`flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 hover:scale-105 active:scale-95 ${toneClass}`}
    >
      <Icon size={17} strokeWidth={1.6} fill={active && tone !== 'danger' ? 'currentColor' : 'none'} />
    </button>
  );
}

function ShareMenu({ visibility, onChange }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [open]);

  const current = getVisibilityOption(visibility);

  return (
    <div ref={containerRef} className="relative">
      <ReaderAction
        icon={Share2}
        label={`Visibility: ${current.label}`}
        onClick={() => setOpen((value) => !value)}
      />
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="absolute bottom-14 right-0 z-30 w-60 rounded-2xl border border-[#E6D8BD] bg-[#FDF8EE]/97 p-2 shadow-[0_24px_60px_rgba(107,79,59,0.24)] backdrop-blur-sm"
          >
            <p className="px-3 pb-2 pt-1 font-['Poppins'] text-[9px] uppercase tracking-[0.28em] text-[#A68B6C]">
              Who can read this
            </p>
            {VISIBILITY_OPTIONS.map((option) => {
              const active = option.value === visibility;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                  className="flex w-full items-start gap-2.5 rounded-xl px-3 py-2 text-left transition-colors hover:bg-[#6F4E37]/6"
                >
                  <Check
                    size={13}
                    className={`mt-1 shrink-0 ${active ? 'text-[#C5A059]' : 'text-transparent'}`}
                  />
                  <span>
                    <span className="block font-['Poppins'] text-[13px] text-[#5D4037]">
                      {option.label}
                    </span>
                    <span className="block font-['Poppins'] text-[11px] leading-snug text-[#A68B6C]">
                      {option.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * The letter as it is read: paper only, chrome kept to a whisper.
 *
 * Both permissions default to false — a partner must never see edit or delete
 * by accident, so a caller has to opt in rather than opt out.
 */
function LetterReader({
  letter,
  canModify = false,
  canDelete = false,
  onBack,
  onEdit,
  onToggleFavorite,
  onVisibilityChange,
  onRequestDelete,
}) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [letter?.id]);

  if (!letter) return null;
    

  const locked = isLetterLocked(letter);
  if (locked) {
    const days = daysUntilUnlock(letter);
    const unlockDate = new Date(letter.unlockAt).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F8F3EA] px-4 py-16">
        <div
          className="pointer-events-none fixed inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />
        <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,244,224,0.9)_0%,rgba(248,243,234,0)_62%)]" />

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-md rounded-[28px] border border-[#E6D8BD] bg-[#FDF8EE]/95 px-8 py-12 text-center shadow-[0_30px_70px_-20px_rgba(107,79,59,0.5)] backdrop-blur-sm"
        >
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#C5A059]/40 bg-[#C5A059]/10">
            <Lock size={32} className="text-[#6F4E37]" strokeWidth={1.6} />
          </div>

          <p className="font-['Poppins'] text-[10px] uppercase tracking-[0.34em] text-[#A68B6C]">
            a sealed letter
          </p>
          <h2 className="mt-3 font-['Playfair_Display'] text-3xl leading-tight text-[#4A342A]">
            Not yet.
          </h2>
          <p className="mt-4 font-['Cormorant_Garamond'] text-lg italic leading-relaxed text-[#6F4E37]/90">
            &ldquo;{letter.title || 'This page'} will open on {unlockDate}.&rdquo;
          </p>
          <p className="mt-2 font-['Poppins'] text-[11px] uppercase tracking-[0.28em] text-[#A68B6C]">
            {days === 1 ? 'In 1 day' : `In ${days} days`}
          </p>

          <button
            type="button"
            onClick={onBack}
            className="mt-10 rounded-full border border-[#C9B392] px-6 py-2.5 font-['Poppins'] text-xs uppercase tracking-[0.2em] text-[#6F4E37] transition-colors hover:bg-[#6F4E37]/6"
          >
            Back to the box
          </button>
        </motion.div>
      </div>
    );
  }

  const visibility = getVisibilityOption(letter.visibility);
  const VisibilityIcon = ICONS[visibility.value] || Lock;

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#F8F3EA] pb-32">
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,244,224,0.9)_0%,rgba(248,243,234,0)_62%)]" />

      <header className="relative z-20 flex items-center justify-between gap-4 px-4 py-5 sm:px-8">
        <button
          type="button"
          onClick={onBack}
          className="group flex items-center gap-2 font-['Poppins'] text-xs uppercase tracking-[0.22em] text-[#A68B6C] transition-colors hover:text-[#5D4037]"
        >
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
          Back to the box
        </button>

        <div className="flex items-center gap-2">
          {letter.isDraft && (
            <span className="rounded-full border border-[#D8C6A6] px-3 py-1 font-['Poppins'] text-[9px] uppercase tracking-[0.24em] text-[#A68B6C]">
              {LETTER_COPY.reader.draft}
            </span>
          )}
          <span className="flex items-center gap-1.5 rounded-full border border-[#D8C6A6] px-3 py-1 font-['Poppins'] text-[9px] uppercase tracking-[0.24em] text-[#A68B6C]">
            <VisibilityIcon size={11} strokeWidth={1.8} />
            {visibility.label}
          </span>
          {!canModify && (
            <span className="rounded-full border border-[#D8C6A6] px-3 py-1 font-['Poppins'] text-[9px] uppercase tracking-[0.24em] text-[#A68B6C]">
              {LETTER_COPY.reader.readOnly}
            </span>
          )}
        </div>
      </header>

      <motion.main
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 mx-auto w-full max-w-4xl px-4 sm:px-6"
      >
        <div className="relative">
          <motion.img
            src={PressedFlowers.pressed3}
            alt=""
            aria-hidden="true"
            initial={{ opacity: 0, rotate: 26 }}
            animate={{ opacity: 0.55, rotate: 12 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="pointer-events-none absolute -right-2 -top-6 h-16 w-16 select-none drop-shadow-sm sm:-right-6 sm:h-20 sm:w-20"
          />
          <LetterSheet letter={letter} />
        </div>

        <p className="mt-10 text-center font-['Poppins'] text-[11px] leading-relaxed text-[#A68B6C]">
          Written {new Date(letter.createdAt).toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
          {letter.updatedAt !== letter.createdAt ? ' · last revised since then' : ''}
        </p>
      </motion.main>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.6, ease: 'easeOut' }}
        className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2"
      >
        <div className="flex items-center gap-1 rounded-full border border-[#E6D8BD] bg-[#FDF8EE]/92 p-1.5 shadow-[0_22px_55px_rgba(107,79,59,0.28)] backdrop-blur-md">
          <ReaderAction
            icon={Heart}
            label={letter.isFavorite ? 'Remove from favorites' : 'Mark as favorite'}
            active={letter.isFavorite}
            onClick={() => onToggleFavorite?.(letter)}
          />
          {canModify && (
            <>
              <ReaderAction icon={Pencil} label="Edit letter" onClick={() => onEdit?.(letter)} />
              <ShareMenu
                visibility={letter.visibility}
                onChange={(value) => onVisibilityChange?.(letter, value)}
              />
            </>
          )}
          {canDelete && (
            <ReaderAction
              icon={Trash2}
              label="Delete letter"
              tone="danger"
              onClick={() => onRequestDelete?.(letter)}
            />
          )}
          {!canModify && (
            <span className="px-3 font-['Dancing_Script'] text-lg text-[#A68B6C]">
              Kept by {letter.authorId === 'owner-sri' ? 'Sri' : 'your partner'}
            </span>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default LetterReader;
