import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import PaperCard from '../../components/ui/PaperCard';
import Divider from '../../components/ui/Divider';
import { PressedFlower, CoffeeStain } from '../../components/decor';
import FloatingDust from '../../components/home/FloatingDust';
import { PressedFlowers, Coffee } from '../../assets';
import { PAPER_STYLES } from '../../constants/letters';

const NAME_KEY = 'uwm.name';

function Settings() {
  const [name, setName] = useState(() => {
    try {
      return localStorage.getItem(NAME_KEY) || '';
    } catch {
      return '';
    }
  });
  const [paperStyle, setPaperStyle] = useState('classicCream');
  const [soundOn, setSoundOn] = useState(true);
  const [motionOn, setMotionOn] = useState(true);

  const saveName = (value) => {
    setName(value);
    try {
      localStorage.setItem(NAME_KEY, value.trim());
    } catch {
      // storage unavailable
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#F8F3EA] px-4 py-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[820px] w-[820px] -translate-x-1/2 rounded-full bg-[#f7e4c9] opacity-50 blur-[160px]" />
      </div>
      <FloatingDust />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <PressedFlower src={PressedFlowers.pressed6} top="60px" right="-20px" width={120} rotate={14} opacity={0.6} zIndex={2} />
        <CoffeeStain src={Coffee.stain4} bottom="60px" left="20px" width={150} rotate={-8} opacity={0.05} zIndex={1} />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-2xl">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p className="font-['Dancing_Script'] text-2xl text-[#a85a5a]">make it yours</p>
          <h1 className="mt-2 font-['Playfair_Display'] text-4xl leading-tight text-[#3f2a1f] sm:text-5xl">
            Settings
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-lg italic text-[#6f4e37]">
            Small choices. The paper doesn't mind either way.
          </p>
        </motion.header>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12"
        >
          <PaperCard className="text-left">
            <div>
              <p className="font-['Poppins'] text-[10px] uppercase tracking-[0.28em] text-[#A68B6C]">
                Your name
              </p>
              <input
                value={name}
                onChange={(e) => saveName(e.target.value)}
                placeholder="the name you'd like to be called"
                className="mt-3 w-full rounded-full border border-[#E6D8BD] bg-[#FDF8EE]/80 px-5 py-3 font-['Cormorant_Garamond'] text-lg text-[#3f2a1f] outline-none placeholder:text-[#B9A88F] focus:border-[#C5A059]"
              />
              <p className="mt-2 font-['Poppins'] text-[10px] italic text-[#A68B6C]">
                Used for the dashboard greeting and the letters you sign.
              </p>
            </div>

            <Divider className="my-8" />

            <div>
              <p className="font-['Poppins'] text-[10px] uppercase tracking-[0.28em] text-[#A68B6C]">
                Preferred paper
              </p>
              <p className="mt-1 font-['Poppins'] text-[11px] italic text-[#A68B6C]">
                A sheet you like to look at.
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {PAPER_STYLES.map((style) => {
                  const active = style.value === paperStyle;
                  return (
                    <button
                      key={style.value}
                      type="button"
                      onClick={() => setPaperStyle(style.value)}
                      className={`group relative flex flex-col items-center gap-2 rounded-xl border px-3 py-3 transition-all ${
                        active
                          ? 'border-[#C5A059] shadow-md'
                          : 'border-[#E6D8BD] hover:border-[#C9B392]'
                      }`}
                    >
                      <span
                        className="relative block h-12 w-full overflow-hidden rounded-[3px] border"
                        style={{ background: style.background, borderColor: style.border }}
                      >
                        <span
                          className="absolute inset-0"
                          style={{ backgroundImage: style.edgeGlow }}
                        />
                        {active && (
                          <span className="absolute inset-0 flex items-center justify-center">
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C5A059] text-white shadow">
                              <Check size={13} strokeWidth={3} />
                            </span>
                          </span>
                        )}
                      </span>
                      <span className="font-['Poppins'] text-[10px] text-[#6F4E37]">
                        {style.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <Divider className="my-8" />

            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-['Cormorant_Garamond'] text-lg text-[#3f2a1f]">
                    Soft sounds
                  </p>
                  <p className="font-['Poppins'] text-[11px] text-[#A68B6C]">
                    Paper rustles, distant music.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSoundOn((v) => !v)}
                  aria-pressed={soundOn}
                  className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                    soundOn ? 'bg-[#7A8F6A]' : 'bg-[#D8C6A6]'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform ${
                      soundOn ? 'translate-x-[22px]' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-['Cormorant_Garamond'] text-lg text-[#3f2a1f]">
                    Gentle motion
                  </p>
                  <p className="font-['Poppins'] text-[11px] text-[#A68B6C]">
                    Pressed flowers drifting, dust in sunlight.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMotionOn((v) => !v)}
                  aria-pressed={motionOn}
                  className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                    motionOn ? 'bg-[#7A8F6A]' : 'bg-[#D8C6A6]'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform ${
                      motionOn ? 'translate-x-[22px]' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </div>
            </div>

            <Divider className="my-8" />

            <div>
              <p className="font-['Poppins'] text-[10px] uppercase tracking-[0.28em] text-[#A68B6C]">
                About
              </p>
              <p className="mt-2 font-['Cormorant_Garamond'] text-base italic leading-relaxed text-[#6f4e37]">
                <em>Until We Meet</em> — a scrapbook for letters you haven't sent yet. Everything lives in this browser, waiting quietly.
              </p>
              <p className="mt-3 font-['Dancing_Script'] text-lg text-[#a85a5a]">
                — kept with care, Sri
              </p>
            </div>
          </PaperCard>
        </motion.div>
      </div>
    </div>
  );
}

export default Settings;