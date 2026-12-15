import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import sampleLetters from '../../data/sampleLetters';
import { LETTER_MOODS } from '../../constants/letters';
import { PressedFlower, CoffeeStain, WaxSeal } from '../../components/decor';
import FloatingDust from '../../components/home/FloatingDust';
import { PressedFlowers, Coffee, Seals } from '../../assets';

function moodEmoji(mood) {
  const entry = LETTER_MOODS.find((m) => m.value === mood);
  return entry ? entry.emoji : '💌';
}

function Timeline() {
  const navigate = useNavigate();

  const entries = useMemo(
    () =>
      [...sampleLetters].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
      ),
    [],
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#F8F3EA] px-4 py-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[820px] w-[820px] -translate-x-1/2 rounded-full bg-[#f7e4c9] opacity-50 blur-[160px]" />
      </div>
      <FloatingDust />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <PressedFlower src={PressedFlowers.pressed5} top="60px" left="-30px" width={130} rotate={-14} opacity={0.6} zIndex={2} />
        <PressedFlower src={PressedFlowers.pressed6} top="120px" right="-20px" width={100} rotate={14} opacity={0.65} zIndex={2} />
        <CoffeeStain src={Coffee.stain2} bottom="80px" right="30px" width={150} rotate={-10} opacity={0.05} zIndex={1} />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-3xl">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p className="font-['Dancing_Script'] text-2xl text-[#a85a5a]">the shape of us</p>
          <h1 className="mt-2 font-['Playfair_Display'] text-4xl leading-tight text-[#3f2a1f] sm:text-5xl">
            Every page, <span className="italic text-[#a85a5a]">in order</span>.
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-lg italic text-[#6f4e37]">
            The way the story unfolded — from a first thought to a stack of small promises.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <span className="h-px w-16 bg-[#C5A059]/40" />
            <WaxSeal src={Seals.seal1} width={26} height={26} rotate={-6} opacity={0.6} />
            <span className="h-px w-16 bg-[#C5A059]/40" />
          </div>
        </motion.header>

        <div className="relative mt-16 pl-12">
          <div className="absolute bottom-4 left-4 top-2 w-px bg-[#C5A059]/30" />

          {entries.map((letter) => {
            const date = new Date(letter.createdAt);
            const dateStr = date.toLocaleDateString('en-GB', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            });

            return (
              <motion.div
                key={letter.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative mb-10"
              >
                <span className="absolute -left-9 top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#C5A059] bg-[#F8F3EA] shadow-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C5A059]" />
                </span>

                <button
                  type="button"
                  onClick={() => navigate(`/letters/${letter.id}`)}
                  className="group block w-full rounded-[20px] border border-[#E8D8C0] bg-[#FFFDF8] p-5 text-left shadow-[0_14px_32px_-16px_rgba(107,79,59,0.4)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-18px_rgba(107,79,59,0.5)]"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{moodEmoji(letter.mood)}</span>
                    <span className="font-['Poppins'] text-[10px] uppercase tracking-[0.24em] text-[#A68B6C]">
                      {dateStr}
                    </span>
                  </div>
                  <h3 className="mt-2 font-['Playfair_Display'] text-xl text-[#3f2a1f]">
                    {letter.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 font-['Cormorant_Garamond'] text-base italic leading-relaxed text-[#6f4e37]">
                    {letter.content.slice(0, 130)}…
                  </p>
                  <span className="mt-3 inline-block font-['Dancing_Script'] text-base text-[#a85a5a] transition-transform group-hover:translate-x-1">
                    open →
                  </span>
                </button>
              </motion.div>
            );
          })}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative -ml-8 mt-2 flex justify-center"
          >
            <div className="rounded-full border border-[#E8D8C0] bg-[#FFFDF8] px-5 py-2 shadow-sm">
              <span className="font-['Dancing_Script'] text-lg text-[#a85a5a]">to be continued…</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Timeline;