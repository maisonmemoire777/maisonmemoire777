import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { PenLine } from 'lucide-react';
import PrimaryButton from '../../components/ui/PrimaryButton';
import { PressedFlower, CoffeeStain } from '../../components/decor';
import FloatingDust from '../../components/home/FloatingDust';
import { PressedFlowers, Coffee } from '../../assets';
import { routes } from '../../constants/routes';

function Journal() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#F8F3EA] px-4 py-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[820px] w-[820px] -translate-x-1/2 rounded-full bg-[#f7e4c9] opacity-50 blur-[160px]" />
        <div className="absolute bottom-0 right-0 h-[520px] w-[520px] rounded-full bg-[#f4d9d0] opacity-30 blur-[140px]" />
      </div>
      <FloatingDust />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <PressedFlower src={PressedFlowers.pressed4} top="40px" left="-30px" width={140} rotate={-14} opacity={0.65} zIndex={2} />
        <PressedFlower src={PressedFlowers.pressed2} top="80px" right="-20px" width={110} rotate={16} opacity={0.7} zIndex={2} />
        <CoffeeStain src={Coffee.stain1} bottom="60px" left="30px" width={160} rotate={-8} opacity={0.05} zIndex={1} />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-3xl">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p className="font-['Dancing_Script'] text-2xl text-[#a85a5a]">the journal</p>
          <h1 className="mt-2 font-['Playfair_Display'] text-4xl leading-tight text-[#3f2a1f] sm:text-5xl">
            A page for <span className="italic text-[#a85a5a]">today</span>.
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-lg italic text-[#6f4e37]">
            Nothing to keep but the moment. Write it down before it slips.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <span className="h-px w-16 bg-[#C5A059]/40" />
            <span className="text-[#C5A059]/70">❦</span>
            <span className="h-px w-16 bg-[#C5A059]/40" />
          </div>
        </motion.header>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-12 flex justify-center"
        >
          <PrimaryButton
            icon={<PenLine size={16} />}
            onClick={() => navigate(routes.letterEditor)}
          >
            Open today's page
          </PrimaryButton>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-12 text-center font-['Dancing_Script'] text-lg text-[#A68B6C]"
        >
          — some days belong only to you
        </motion.p>
      </div>
    </div>
  );
}

export default Journal;