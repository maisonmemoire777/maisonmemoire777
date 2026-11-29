import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { routes } from '../../constants/routes';
import DashboardBackground from '../../components/dashboard/DashboardBackground';
import MemoryChest from '../../components/dashboard/MemoryChest';
import Sidebar from '../../components/common/Sidebar';
import { PressedFlowers, Seals, Bouquets, Envelopes, Coffee, Clips, Tapes, Flowers } from '../../assets';
import PaperTexture from '../../components/ui/PaperTexture';
import { CoffeeStain, PressedFlower, WaxSeal, PaperClip, Envelope } from '../../components/decor';
import sampleLetters from '../../data/sampleLetters';

const SCRAPBOOK_MAX = 'max-w-[1520px] xl:max-w-[1720px]';

const TopFloralCorner = React.memo(function TopFloralCorner() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.7, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
        className="absolute top-8 left-8 z-10 pointer-events-none"
      >
        <img src={Flowers.flower1} alt="" className="h-24 w-24 opacity-30" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.7, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
        className="absolute top-12 right-12 z-10 pointer-events-none"
      >
        <img src={Flowers.flower10} alt="" className="h-20 w-20 opacity-25" />
      </motion.div>
    </>
  );
});

const JournalPage = React.memo(function JournalPage() {
  const navigate = useNavigate();

  const now = useMemo(() => new Date(), []);
  const today = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const hour = now.getHours();

  const getGreeting = (h) => {
    if (h < 5) return { word: 'Good night', quote: 'Even in the quietest hours, I am writing for you.' };
    if (h < 12) return { word: 'Good morning', quote: 'There are still so many pages waiting to be written.' };
    if (h < 17) return { word: 'Good afternoon', quote: 'The afternoon is quiet, and so is my heart for you.' };
    if (h < 21) return { word: 'Good evening', quote: 'Every evening brings me closer to the day I will meet you.' };
    return { word: 'Good night', quote: 'Even in the quietest hours, I am writing for you.' };
  };

  const { word: greeting, quote } = useMemo(() => getGreeting(hour), [hour]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
      className={`relative mx-auto my-10 flex w-full ${SCRAPBOOK_MAX} justify-center`}
    >
      <Envelope
        src={Envelopes.envelope2}
        top="-10px"
        left="8%"
        width={130}
        rotate={-18}
        opacity={0.35}
        zIndex={5}
      />

      <motion.div
        className="relative mx-auto w-full max-w-2xl lg:max-w-3xl"
        style={{
          transform: 'rotate(-1.5deg)',
          boxShadow: '0 40px 80px rgba(107,79,59,0.18), 0 0 0 8px rgba(242,228,199,0.5)',
        }}
      >
        <div
          className="relative mx-auto w-full rounded-[6px] border-2 border-[#e6d8bd] p-10 pt-12"
          style={{
            background: 'linear-gradient(158deg, #fdf9f0 0%, #f8f1e2 48%, #f2e7d2 100%)',
            minHeight: '270px',
          }}
        >
          <PaperTexture className="opacity-[0.06]" />

          <CoffeeStain
            src={Coffee.stain3}
            top="65%"
            left="12%"
            width={100}
            height={65}
            rotate={-20}
            opacity={0.035}
            scale={1.1}
            zIndex={1}
          />
          <CoffeeStain
            src={Coffee.stain4}
            top="15%"
            right="8%"
            width={75}
            height={55}
            rotate={18}
            opacity={0.03}
            scale={1}
            zIndex={1}
          />

          <PressedFlower
            src={PressedFlowers.pressed4}
            top="10px"
            left="10px"
            width={55}
            height={55}
            rotate={12}
            opacity={0.55}
            zIndex={3}
          />
          <PressedFlower
            src={PressedFlowers.pressed6}
            top="14px"
            right="14px"
            width={48}
            height={48}
            rotate={-14}
            opacity={0.5}
            zIndex={3}
          />

          <div className="relative z-[11] flex flex-col items-center text-center">
            <p className="font-['Dancing_Script'] text-[9px] uppercase tracking-[0.3em] text-[#a68b6c]">
              {today}
            </p>

            <h1 className="mt-4 font-['Playfair_Display'] text-4xl font-light leading-tight tracking-tight text-[#4a3428] sm:text-5xl">
              {greeting}, <span className="text-[#6f4e37] font-medium">Sri</span>
            </h1>

            <motion.p
              className="font-['Dancing_Script'] mt-6 max-w-md text-center text-xl italic leading-relaxed text-[#6f4e37]/90"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5, ease: 'easeOut' }}
            >
              &ldquo;{quote}&rdquo;
            </motion.p>

            <motion.button
              type="button"
              onClick={() => navigate(routes.letterEditor)}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.7, ease: 'easeOut' }}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="mt-6 font-['Dancing_Script'] inline-flex items-center gap-1 rounded-full bg-[#f8f3ea]/85 px-5 py-2.5 text-sm uppercase tracking-[0.15em] text-[#6f4e37] shadow-[0_4px_12px_rgba(107,79,59,0.18)]"
            >
              <span>✏️</span>
              <span>Write a Letter</span>
            </motion.button>
          </div>

          <WaxSeal
            src={Seals.seal3}
            bottom="8px"
            right="14px"
            width={40}
            height={40}
            rotate={-8}
            opacity={0.65}
            zIndex={5}
          />
        </div>
      </motion.div>

      <PaperClip
        src={Clips.clip1}
        top="50%"
        right="-30px"
        width={42}
        rotate={-14}
        opacity={0.65}
        zIndex={8}
      />
    </motion.section>
  );
});

const ScrapbookDivider = React.memo(function ScrapbookDivider({ delay = 0 }) {
  return (
    <motion.div
      className="relative mx-auto my-14 flex items-center justify-center"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3 + delay, ease: 'easeOut' }}
    >
      <div className="absolute inset-0 flex items-center">
        <div className={`h-px w-full ${SCRAPBOOK_MAX} bg-[#c5a059]/20`} />
      </div>
      <div className="relative flex items-center gap-3 bg-[#f8f3ea]/90 px-5 py-1.5 shadow">
        <img src={PressedFlowers.pressed3} alt="" className="h-7 w-7 opacity-55" />
        <span className="font-['Dancing_Script'] text-[#6f4e37] text-xl opacity-50">·</span>
        <span className="font-['Dancing_Script'] text-[#6f4e37] text-xl opacity-50">·</span>
        <span className="font-['Dancing_Script'] text-[#6f4e37] text-xl opacity-50">·</span>
        <img src={PressedFlowers.pressed7} alt="" className="h-6 w-6 opacity-45" />
      </div>
    </motion.div>
  );
});

const BottomFlorals = React.memo(function BottomFlorals() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.7, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.8, ease: 'easeOut' }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 h-48 w-48 opacity-30 pointer-events-none"
      >
        <img src={Bouquets.boquet4} alt="" className="h-full w-full object-contain" />
      </motion.div>

      <motion.img
        src={Flowers.flower2}
        alt=""
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.9, ease: 'easeOut' }}
        className="absolute bottom-2 right-8 h-16 w-16 opacity-20 pointer-events-none"
      />

      <motion.img
        src={PressedFlowers.pressed1}
        alt=""
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 1.1, ease: 'easeOut' }}
        className="absolute bottom-6 left-6 h-12 w-12 opacity-20 pointer-events-none"
      />
    </>
  );
});

const HandwrittenStat = ({ icon, title, value, delay, rotate }) => (
  <motion.div
    className="relative inline-block"
    initial={{ opacity: 0, y: 20, scale: 0.85 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    whileHover={{ y: -3, scale: 1.04 }}
    style={{ rotate: `${rotate}deg` }}
  >
    <motion.div
      className="relative flex items-center gap-2 rounded-[12px] bg-[#fdf9f0]/60 border border-[#e8e0d0]/30 px-4 py-2 opacity-85 shadow-[0_4px_12px_rgba(107,79,59,0.06)]"
    >
      <span className="text-lg">{icon}</span>
      <div className="flex flex-col">
        <span className="font-['Dancing_Script'] text-[9px] uppercase text-[#a68b6c]/70">
          {title}
        </span>
        <span className="font-['Dancing_Script'] text-[1.3rem] text-[#5d4037]/80">
          {value}
        </span>
      </div>
      <PaperClip
        src={Clips.clip3}
        top="-6px"
        right="-2px"
        width={26}
        rotate={20}
        opacity={0.35}
        zIndex={3}
      />
      <CoffeeStain
        src={Coffee.stain1}
        top="50%"
        left="50%"
        width={36}
        height={26}
        rotate={-10}
        opacity={0.03}
        scale={1}
        zIndex={-1}
      />
    </motion.div>
  </motion.div>
);

const HandwrittenStats = React.memo(function HandwrittenStats() {
  const stats = useMemo(() => {
    const total = sampleLetters.length;
    const favorites = sampleLetters.filter((l) => l.favorite).length;
    const earliest = sampleLetters.reduce(
      (min, l) =>
        new Date(l.createdAt) < new Date(min.createdAt) ? l : min,
      sampleLetters[0],
    );
    const daysWaiting = Math.ceil(
      (new Date() - new Date(earliest.createdAt)) / (1000 * 60 * 60 * 24),
    );
    return [
      { icon: '✉️', title: 'Letters Written', value: total.toLocaleString() },
      { icon: '♡', title: 'Moments Saved', value: favorites.toLocaleString() },
      { icon: '🌸', title: 'Days Waiting', value: daysWaiting.toLocaleString() },
    ];
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 1.0, ease: 'easeOut' }}
      className="relative mx-auto my-12 flex flex-wrap justify-center gap-4"
    >
      {stats.map((stat, i) => (
        <HandwrittenStat
          key={stat.title}
          icon={stat.icon}
          title={stat.title}
          value={stat.value}
          delay={0.2 + i * 0.15}
          rotate={i === 0 ? -3 : i === 1 ? 2 : -1}
        />
      ))}
    </motion.div>
  );
});

const LetterNote = ({ letter, index, onClick }) => {
  const [rotation] = useState(() => Math.random() * 4 - 2);

  return (
    <motion.div
      className="relative cursor-pointer"
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -8, rotate: 0 }}
      style={{ rotate: `${rotation}deg` }}
      onClick={onClick}
    >
      <motion.div
        className="relative w-full max-w-[200px]"
        style={{
          boxShadow: '0 20px 50px rgba(107,79,59,0.18)',
        }}
      >
        <Envelope
          src={Envelopes.envelope4}
          top="-8px"
          left="50%"
          width={150}
          rotate={0}
          opacity={0.5}
          zIndex={2}
        />

        <div
          className="relative mx-auto rounded-[6px] border-2 border-[#e6d8bd] p-4 pt-6"
          style={{
            background: 'linear-gradient(158deg, #fdf9f0 0%, #f8f1e2 48%, #f2e7d2 100%)',
          }}
        >
          <CoffeeStain
            src={Coffee.stain1}
            top="30%"
            left="15%"
            width={42}
            height={30}
            rotate={-15}
            opacity={0.03}
            scale={1}
            zIndex={1}
          />

          <PressedFlower
            src={PressedFlowers.pressed2}
            top="4px"
            right="4px"
            width={32}
            height={32}
            rotate={10}
            opacity={0.55}
            zIndex={3}
          />

          <PaperClip
            src={Clips.clip1}
            top="6px"
            right="8px"
            width={32}
            rotate={14}
            opacity={0.6}
            zIndex={4}
          />

          <div className="relative z-[11]">
            <h3 className="font-['Cormorant_Garamond'] text-lg font-light text-[#5d4037] leading-tight">
              {letter.title}
            </h3>
            <time className="font-['Dancing_Script'] text-xs text-[#a68b6c]">
              {letter.date}
            </time>
            <p className="font-['Poppins'] mt-2 line-clamp-2 text-[10px] text-[#6f4e37]/70 italic leading-relaxed">
              {letter.content.slice(0, 55)}...
            </p>
          </div>

          <WaxSeal
            src={Seals.seal2}
            bottom="-6px"
            right="-6px"
            width={28}
            height={28}
            rotate={-5}
            opacity={0.7}
            zIndex={2}
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

const ScrapbookLetterStrip = React.memo(function ScrapbookLetterStrip() {
  const navigate = useNavigate();

  const latestThree = useMemo(
    () =>
      [...sampleLetters]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 3),
    [],
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 1.5, ease: 'easeOut' }}
      className="relative mx-auto my-16"
    >
      <div className="relative mb-10 flex items-center justify-center">
        <h2 className="font-['Cormorant_Garamond'] text-center text-2xl font-light text-[#5d4037]">
          Recent Letters
        </h2>
        <span className="font-['Poppins'] ml-3 text-xs text-[#a68b6c]">
          · · ·
        </span>
      </div>

      <motion.div
        className="mx-auto flex flex-wrap justify-center gap-8"
        initial="hidden"
        animate="visible"
      >
        {latestThree.map((letter, index) => (
          <LetterNote
            key={letter.id}
            letter={letter}
            index={index}
            onClick={() => navigate(`/letters/${letter.id}`)}
          />
        ))}
      </motion.div>
    </motion.section>
  );
});

const ScrapbookContinueWriting = React.memo(function ScrapbookContinueWriting() {
  const navigate = useNavigate();
  const latest = useMemo(() => {
    const sorted = [...sampleLetters].sort(
      (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt),
    );
    return sorted[0] || null;
  }, []);

  const preview = latest
    ? latest.content.length > 120
      ? latest.content.slice(0, 120) + '…'
      : latest.content
    : null;

  const lastEdited = latest
    ? new Date(latest.updatedAt).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : null;

  const [rotation] = useState(() => Math.random() * 2 - 1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.7, ease: 'easeOut' }}
      className={`relative mx-auto my-16 ${SCRAPBOOK_MAX}`}
    >
      <Envelope
        src={Envelopes.envelope5}
        top="-14px"
        left="12%"
        width={90}
        rotate={-16}
        opacity={0.3}
        zIndex={2}
      />

      <motion.div
        className="relative mx-auto w-full max-w-2xl"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        <img
          src={Tapes.tape1}
          alt=""
          className="absolute top-[-6px] left-1/2 -translate-x-1/2 h-5 w-44 opacity-65"
        />

        <div
          className="relative mx-auto rounded-[6px] border-2 border-[#e6d8bd] p-8 pt-12"
          style={{
            background: 'linear-gradient(158deg, #fdf9f0 0%, #f8f1e2 48%, #f2e7d2 100%)',
            boxShadow: '0 35px 70px rgba(107,79,59,0.16)',
          }}
        >
          <PaperTexture className="opacity-[0.05]" />

          <CoffeeStain
            src={Coffee.stain2}
            top="55%"
            left="10%"
            width={80}
            height={55}
            rotate={-10}
            opacity={0.04}
            scale={1.1}
            zIndex={1}
          />
          <CoffeeStain
            src={Coffee.stain4}
            top="15%"
            right="10%"
            width={55}
            height={40}
            rotate={15}
            opacity={0.03}
            scale={1}
            zIndex={1}
          />

          <PressedFlower
            src={PressedFlowers.pressed3}
            top="8px"
            left="8px"
            width={50}
            height={50}
            rotate={14}
            opacity={0.6}
            zIndex={3}
          />

          <PaperClip
            src={Clips.clip1}
            top="8px"
            right="10px"
            width={38}
            rotate={12}
            opacity={0.65}
            zIndex={4}
          />

          <div className="relative z-[11] flex flex-col items-center text-center">
            <h2 className="font-['Cormorant_Garamond'] text-2xl font-light text-[#5d4037] leading-tight">
              Continue Writing
            </h2>

            <p className="font-['Poppins'] mt-3 text-sm text-[#6f4e37cc] italic">
              Every unfinished letter is another conversation waiting to happen.
            </p>

            {latest && (
              <>
                <h3 className="font-['Cormorant_Garamond'] mt-5 text-xl font-light text-[#5d4037] leading-tight">
                  {latest.title}
                </h3>

                <p className="font-['Poppins'] mt-1 text-xs text-[#b39273] italic">
                  Last edited: {lastEdited}
                </p>

                <p className="font-['Poppins'] mt-3 line-clamp-2 text-sm text-[#6f4e37] italic leading-relaxed">
                  {preview}
                </p>
              </>
            )}

            <motion.button
              type="button"
              onClick={() => latest && navigate(`/editor/${latest.id}`)}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="mt-6 font-['Dancing_Script'] text-sm underline decoration-[#a68b6c]/30 hover:text-[#5d4037] hover:decoration-[#6f4e37]/50"
            >
              Continue Writing →
            </motion.button>
          </div>

          <WaxSeal
            src={Seals.seal2}
            bottom="8px"
            right="10px"
            width={36}
            height={36}
            rotate={-6}
            opacity={0.75}
            zIndex={5}
          />
        </div>
      </motion.div>
    </motion.div>
  );
});

function Dashboard() {
  const [chestOpen, setChestOpen] = useState(false);

  return (
    <div className="relative h-screen bg-[#f8f3ea] text-[#5d4037] antialiased overflow-hidden">
      <DashboardBackground />

      <TopFloralCorner />

      <Sidebar />

      <main
        className="relative z-10 h-screen w-full overflow-y-auto overflow-x-hidden lg:ml-[280px] lg:w-[calc(100vw-280px)]"
        role="main"
      >
        <div
          className={`relative mx-auto w-full ${SCRAPBOOK_MAX} px-4 pt-16 sm:pt-6 pb-24 sm:px-6 lg:px-8`}
        >
          <PaperTexture className="opacity-[0.03]" />

          <JournalPage />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          >
            <MemoryChest isOpen={chestOpen} onToggle={() => setChestOpen(!chestOpen)} />
          </motion.div>

          <AnimatePresence>
            {chestOpen && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
              >
                <ScrapbookDivider delay={0.1} />
                <ScrapbookLetterStrip />
              </motion.div>
            )}
          </AnimatePresence>

          <BottomFlorals />
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
