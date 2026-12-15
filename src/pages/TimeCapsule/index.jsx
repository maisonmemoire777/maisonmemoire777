import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, PenLine, MailOpen } from 'lucide-react';
import useLetters from '../../hooks/useLetters';
import PaperCard from '../../components/ui/PaperCard';
import PrimaryButton from '../../components/ui/PrimaryButton';
import Divider from '../../components/ui/Divider';
import { PressedFlower, CoffeeStain } from '../../components/decor';
import FloatingDust from '../../components/home/FloatingDust';
import { PressedFlowers, Coffee } from '../../assets';
import { isLetterLocked, daysUntilUnlock } from '../../utils/letterModel';
import { formatLongDate } from '../../utils/letterDate';
import { routes } from '../../constants/routes';

function TimeCapsule() {
  const navigate = useNavigate();
  const { letters, isLoading } = useLetters();

  const locked = useMemo(
    () =>
      [...letters]
        .filter(isLetterLocked)
        .sort((a, b) => new Date(a.unlockAt) - new Date(b.unlockAt)),
    [letters],
  );

  const recentlyUnlocked = useMemo(
    () =>
      [...letters]
        .filter((l) => l.unlockAt && !isLetterLocked(l))
        .sort((a, b) => new Date(b.unlockAt) - new Date(a.unlockAt))
        .slice(0, 5),
    [letters],
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#F8F3EA] px-4 py-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[820px] w-[820px] -translate-x-1/2 rounded-full bg-[#f7e4c9] opacity-50 blur-[160px]" />
      </div>
      <FloatingDust />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <PressedFlower src={PressedFlowers.pressed4} top="60px" left="-20px" width={130} rotate={-14} opacity={0.7} zIndex={2} />
        <PressedFlower src={PressedFlowers.pressed7} top="100px" right="-16px" width={110} rotate={16} opacity={0.7} zIndex={2} />
        <CoffeeStain src={Coffee.stain2} bottom="80px" right="30px" width={150} rotate={-10} opacity={0.05} zIndex={1} />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-3xl">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p className="font-['Dancing_Script'] text-2xl text-[#a85a5a]">the time capsule</p>
          <h1 className="mt-2 font-['Playfair_Display'] text-4xl leading-tight text-[#3f2a1f] sm:text-5xl">
            Letters waiting <span className="italic text-[#a85a5a]">for their day</span>.
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-lg italic text-[#6f4e37]">
            Some words are not ready to be read yet. They keep until the right day arrives.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <span className="h-px w-16 bg-[#C5A059]/40" />
            <Lock size={14} className="text-[#C5A059]/70" />
            <span className="h-px w-16 bg-[#C5A059]/40" />
          </div>
        </motion.header>

        {isLoading && (
          <p className="mt-16 text-center font-['Dancing_Script'] text-xl text-[#a68b6c]">
            gathering the letters…
          </p>
        )}

        {!isLoading && locked.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12"
          >
            <PaperCard className="text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#C5A059]/40 bg-[#C5A059]/10">
                <Lock size={24} className="text-[#6F4E37]" strokeWidth={1.6} />
              </div>
              <p className="font-['Dancing_Script'] text-2xl text-[#a85a5a]">nothing sealed yet</p>
              <p className="mt-3 font-['Cormorant_Garamond'] text-lg italic text-[#6f4e37]">
                Write a letter today, lock it for a future date, and it will appear here — waiting quietly.
              </p>
              <div className="mt-8 flex justify-center">
                <PrimaryButton
                  icon={<PenLine size={16} />}
                  onClick={() => navigate(routes.letterEditor)}
                >
                  Write one now
                </PrimaryButton>
              </div>
            </PaperCard>
          </motion.div>
        )}

        {locked.length > 0 && (
          <div className="mt-12 space-y-5">
            {locked.map((letter, index) => {
              const days = daysUntilUnlock(letter);
              return (
                <motion.div
                  key={letter.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  <button
                    type="button"
                    onClick={() => navigate(`/letters/${letter.id}`)}
                    className="group block w-full rounded-[22px] border border-[#E8D8C0] bg-[#FFFDF8] p-6 text-left shadow-[0_18px_40px_-20px_rgba(107,79,59,0.45)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_56px_-22px_rgba(107,79,59,0.55)]"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <Lock size={13} className="shrink-0 text-[#A68B6C]" />
                          <span className="font-['Poppins'] text-[10px] uppercase tracking-[0.24em] text-[#A68B6C]">
                            sealed
                          </span>
                        </div>
                        <h3 className="mt-2 font-['Playfair_Display'] text-xl text-[#3f2a1f] truncate">
                          {letter.title || 'Untitled'}
                        </h3>
                        <p className="mt-1 font-['Dancing_Script'] text-base text-[#a85a5a]">
                          opens on {formatLongDate(letter.unlockAt)}
                        </p>
                      </div>

                      <div className="shrink-0 rounded-full border border-[#C5A059]/40 bg-[#C5A059]/10 px-3 py-1.5 text-center">
                        <p className="font-['Playfair_Display'] text-xl leading-none text-[#5D4037]">
                          {days}
                        </p>
                        <p className="mt-0.5 font-['Poppins'] text-[8px] uppercase tracking-[0.2em] text-[#A68B6C]">
                          {days === 1 ? 'day' : 'days'}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 line-clamp-1 font-['Cormorant_Garamond'] text-base italic text-[#6f4e37]/60">
                      Its words are still hidden until then.
                    </p>
                  </button>
                </motion.div>
              );
            })}
          </div>
        )}

        {recentlyUnlocked.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-16"
          >
            <Divider symbol="✦" />
            <p className="mb-6 mt-4 text-center font-['Poppins'] text-[10px] uppercase tracking-[0.3em] text-[#A68B6C]">
              recently opened
            </p>
            <div className="space-y-3">
              {recentlyUnlocked.map((letter) => (
                <button
                  key={letter.id}
                  type="button"
                  onClick={() => navigate(`/letters/${letter.id}`)}
                  className="group flex w-full items-center gap-3 rounded-[16px] border border-[#E8D8C0]/60 bg-[#FFFDF8]/60 px-4 py-3 text-left transition-colors hover:border-[#C5A059]/50 hover:bg-[#FFFDF8]"
                >
                  <MailOpen size={15} className="shrink-0 text-[#A68B6C]" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-['Cormorant_Garamond'] text-base text-[#3f2a1f]">
                      {letter.title || 'Untitled'}
                    </p>
                    <p className="font-['Poppins'] text-[10px] uppercase tracking-[0.2em] text-[#A68B6C]">
                      opened {formatLongDate(letter.unlockAt)}
                    </p>
                  </div>
                  <span className="font-['Dancing_Script'] text-base text-[#a85a5a] transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default TimeCapsule;