import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useCurrentUser } from '../../hooks/useLetters';
import { routes } from '../../constants/routes';

const QUOTES = {
  morning: 'There are still so many pages waiting to be written.',
  afternoon: 'The afternoon is quiet, and so is my heart for you.',
  evening: 'Every evening brings me closer to the day I will meet you.',
  night: 'Even in the quietest hours, I am writing for you.',
};

function getGreeting(hour) {
  if (hour < 5) return { key: 'night', word: 'Good night' };
  if (hour < 12) return { key: 'morning', word: 'Good morning' };
  if (hour < 17) return { key: 'afternoon', word: 'Good afternoon' };
  if (hour < 21) return { key: 'evening', word: 'Good evening' };
  return { key: 'night', word: 'Good night' };
}

function formatDate(date) {
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

/**
 * A warm welcome that greets the user by the time of day. The name comes from
 * the existing auth/user context when available; otherwise it falls back to
 * "friend" so the page still reads like a personal journal.
 */
function WelcomeSection() {
  const navigate = useNavigate();
  const user = useCurrentUser();
  const name = user?.name || user?.username || 'friend';

  const { greeting, quote, today } = useMemo(() => {
    const now = new Date();
    const g = getGreeting(now.getHours());
    return {
      greeting: g.word,
      quote: QUOTES[g.key],
      today: formatDate(now),
    };
  }, []);

  return (
    <section className="relative mx-auto w-full max-w-6xl px-4 pt-10 pb-2 sm:px-6 sm:pt-14 sm:pb-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="flex flex-col items-start text-left"
      >
        <p className="font-['Poppins'] text-[10px] uppercase tracking-[0.34em] text-[#A68B6C]">
          {today}
        </p>

        <h1 className="mt-2 font-['Playfair_Display'] text-4xl leading-tight tracking-tight text-[#4A342A] sm:text-5xl">
          {greeting}, <span className="text-[#6F4E37]">{name}</span>
          <span className="ml-1 text-2xl">🤍</span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.9, ease: 'easeOut' }}
          className="mt-4 max-w-xl font-['Cormorant_Garamond'] text-lg italic leading-relaxed text-[#6F4E37]/85"
        >
          &ldquo;{quote}&rdquo;
        </motion.p>

        <motion.button
          type="button"
          onClick={() => navigate(routes.letterEditor)}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6, ease: 'easeOut' }}
          whileHover={{ y: -3, scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#D8C6A6] bg-[#FBF6EC]/70 px-6 py-2.5 font-['Poppins'] text-xs uppercase tracking-[0.2em] text-[#6F4E37] shadow-[0_10px_24px_rgba(107,79,59,0.18)] transition-colors hover:bg-[#F3E8D6]"
        >
          <span>✏️</span>
          Write a Letter
        </motion.button>
      </motion.div>
    </section>
  );
}

export default WelcomeSection;
