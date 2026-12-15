import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { routes } from '../../constants/routes';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import MusicPlayer from './MusicPlayer';
import { PressedFlowers, Seals, Coffee, Clips, Tapes } from '../../assets';
import PaperTexture from '../ui/PaperTexture';
import { CoffeeStain, PressedFlower, WaxSeal, Ribbon, PaperClip } from '../decor';
import { Home, Mail, BookOpen, Images, Clock, Lock, User, LogOut, Music, Menu, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

const NAV_GROUPS = [
  {
    label: 'HOME',
    items: [
      { label: 'Dashboard', path: routes.dashboard, icon: Home },
    ],
  },
  {
    label: 'MORE',
    items: [
      { label: 'Time Capsule', path: '/time-capsule', icon: Lock },
      { label: 'Partner', path: routes.partner, icon: User },
    ],
  },
  {
    label: 'SETTINGS',
    items: [
      { label: 'Settings', path: routes.settings, icon: Lock },
    ],
  },
];

const SIDEBAR_WIDTH = 280;
const MOBILE_SIDEBAR_WIDTH = 300;

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isOwner } = useCurrentUser();
  const [isMobileOpen, setIsMobileOpen] = React.useState(false);
  const [headerRotation] = React.useState(() => Math.random() * 1.5 - 0.75);
  const [coffeeStainRotation] = React.useState(() => Math.random() * 30 - 15);

  const isActive = (path) => {
    if (path === routes.dashboard) {
      return location.pathname === routes.dashboard;
    }
    return location.pathname.startsWith(path);
  };

  const handleNavClick = (path) => {
    if (isMobileOpen) setIsMobileOpen(false);
    navigate(path);
  };

  // Close mobile drawer on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isMobileOpen) {
        setIsMobileOpen(false);
      }
    };
    if (isMobileOpen) {
      document.addEventListener('keydown', handleKeyDown);
      // Prevent body scroll when drawer is open
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  return (
    <>
      <motion.button
        className="fixed top-4 left-4 z-50 lg:hidden rounded-full bg-[#fdf9f0]/95 border border-[#e6d8bd] p-2 shadow-[0_8px_25px_rgba(107,79,59,0.15)]"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsMobileOpen(true)}
        aria-label="Open menu"
      >
        <Menu className="w-6 h-6 text-[#5d4037]" />
      </motion.button>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden bg-black/30"
            onClick={() => setIsMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.aside
            initial={{ x: -MOBILE_SIDEBAR_WIDTH }}
            animate={{ x: 0 }}
            exit={{ x: -MOBILE_SIDEBAR_WIDTH }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed top-0 left-0 z-50 h-full w-[300px] max-w-[85vw] flex flex-col"
          >
            <SidebarContent
              isActive={isActive}
              onNavClick={handleNavClick}
              isOwner={isOwner}
              headerRotation={headerRotation}
              coffeeStainRotation={coffeeStainRotation}
              isMobile={true}
              onClose={() => setIsMobileOpen(false)}
            />
          </motion.aside>
        )}
      </AnimatePresence>

      <aside
        className="hidden lg:flex lg:flex-col fixed top-0 left-0 z-10 h-screen w-[280px] lg:border-r lg:border-[#e6d8bd]/50"
        style={{ width: SIDEBAR_WIDTH }}
      >
        <SidebarContent
          isActive={isActive}
          onNavClick={handleNavClick}
          isOwner={isOwner}
          headerRotation={headerRotation}
          coffeeStainRotation={coffeeStainRotation}
          isMobile={false}
        />
      </aside>
    </>
  );
}

function SidebarContent({
  isActive,
  onNavClick,
  isOwner,
  headerRotation,
  coffeeStainRotation,
  isMobile,
  onClose,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: isMobile ? -20 : 0 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="relative flex h-full flex-col"
      style={{
        background: 'linear-gradient(180deg, #fdf9f0 0%, #f8f1e2 50%, #f2e7d2 100%)',
        width: isMobile ? MOBILE_SIDEBAR_WIDTH : SIDEBAR_WIDTH,
        minWidth: isMobile ? MOBILE_SIDEBAR_WIDTH : SIDEBAR_WIDTH,
      }}
    >
      <PaperTexture className="opacity-[0.05]" />

      <CoffeeStain
        src={Coffee.stain1}
        top="8%"
        left="10%"
        width={120}
        height={80}
        rotate={coffeeStainRotation}
        opacity={0.03}
        scale={1.1}
        zIndex={1}
      />

      <PressedFlower
        src={PressedFlowers.pressed4}
        top="20px"
        left="16px"
        width={40}
        height={40}
        rotate={-8}
        opacity={0.5}
        zIndex={3}
      />

      <PaperClip
        src={Clips.clip1}
        top="24px"
        right="12px"
        width={34}
        rotate={10}
        opacity={0.55}
        zIndex={4}
      />

      <div className="relative z-10 flex flex-1 min-h-0 flex-col px-5 pt-8 pb-6 pr-2 overflow-y-auto">
        <div className="mb-10 pb-6 border-b border-[#e6d8bd]/40">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            style={{ transform: `rotate(${headerRotation}deg)` }}
          >
            <h1 className="font-['Playfair_Display'] text-xl font-light tracking-tight text-[#4a3428]">
              Until We Meet
            </h1>
            <p className="font-['Dancing_Script'] mt-1 text-[#6f4e37]/80 text-sm">
              my little corner of memories
            </p>
          </motion.div>

          <div className="mt-4 flex items-center gap-2">
            <span className="h-px flex-1 bg-[#c5a059]/30" />
            <PressedFlower
              src={PressedFlowers.pressed3}
              width={22}
              height={22}
              rotate={12}
              opacity={0.6}
              zIndex={5}
            />
            <span className="h-px flex-1 bg-[#c5a059]/30" />
          </div>
        </div>

        <nav className="flex-1" aria-label="Main navigation">
          {NAV_GROUPS.map((group, groupIndex) => (
            <div key={group.label} className="mb-8">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 + groupIndex * 0.08, ease: 'easeOut' }}
                className="font-['Poppins'] px-4 mb-3 text-[9px] uppercase tracking-[0.25em] text-[#a68b6c]"
              >
                {group.label}
              </motion.p>

              <ul className="space-y-1" role="list">
                {group.items.map((item, itemIndex) => {
                  const active = isActive(item.path);
                  return (
                    <li key={item.label}>
                      <motion.button
                        type="button"
                        onClick={() => onNavClick(item.path)}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.25 + groupIndex * 0.08 + itemIndex * 0.04, ease: 'easeOut' }}
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.98 }}
                        className={`relative flex w-full items-center gap-3 rounded-[10px] px-3 py-2.5 text-left transition-colors ${
                          active
                            ? 'bg-[#f5ebe0]/70 text-[#5d4037]'
                            : 'text-[#6f4e37]/70 hover:bg-[#f2e7d2]/50 hover:text-[#5d4037]'
                        }`}
                        style={{
                          background: active
                            ? 'linear-gradient(90deg, rgba(212,165,165,0.12) 0%, transparent 100%)'
                            : 'transparent',
                        }}
                      >
                        <item.icon
                          className={`flex-shrink-0 w-5 h-5 ${
                            active ? 'text-[#b8868f]' : 'text-[#a68b6c]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="font-['Cormorant_Garamond'] text-base leading-tight">
                          {item.label}
                        </span>
                        {active && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, ease: 'easeOut' }}
                            className="absolute right-3 flex items-center justify-center"
                          >
                            <PressedFlower
                              src={PressedFlowers.pressed5}
                              width={18}
                              height={18}
                              rotate={-6}
                              opacity={0.8}
                              zIndex={5}
                            />
                          </motion.div>
                        )}
                      </motion.button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="relative z-10 mt-auto border-t border-[#e6d8bd]/40 pt-6">
          <MusicPlayer />

          <div className="mt-6 space-y-2">
            {isOwner && (
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.8, ease: 'easeOut' }}
                whileHover={{ x: 4 }}
                className="flex w-full items-center gap-3 rounded-[10px] px-3 py-2 text-left text-[#6f4e37]/70 hover:bg-[#f2e7d2]/50 hover:text-[#5d4037] font-['Cormorant_Garamond'] text-base"
              >
                <Music className="w-5 h-5 text-[#a68b6c]" aria-hidden="true" />
                <span>Music</span>
              </motion.button>
            )}

            <motion.button
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.85, ease: 'easeOut' }}
              whileHover={{ x: 4 }}
              className="flex w-full items-center gap-3 rounded-[10px] px-3 py-2 text-left text-[#6f4e37]/70 hover:bg-[#f2e7d2]/50 hover:text-[#5d4037] font-['Cormorant_Garamond'] text-base"
            >
              <User className="w-5 h-5 text-[#a68b6c]" aria-hidden="true" />
              <span>Profile</span>
            </motion.button>

            <motion.button
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.9, ease: 'easeOut' }}
              whileHover={{ x: 4 }}
              className="flex w-full items-center gap-3 rounded-[10px] px-3 py-2 text-left text-[#a68b6c]/70 hover:bg-[#f2e7d2]/50 hover:text-[#a68b6c] font-['Cormorant_Garamond'] text-base"
            >
              <LogOut className="w-5 h-5 text-[#a68b6c]" aria-hidden="true" />
              <span>Logout</span>
            </motion.button>
          </div>

          <div className="relative mt-6">
            <div className="flex items-center justify-center gap-2">
              <span className="h-px flex-1 bg-[#c5a059]/30" />
              <WaxSeal
                src={Seals.seal2}
                width={28}
                height={28}
                rotate={-4}
                opacity={0.5}
                zIndex={5}
              />
              <span className="h-px flex-1 bg-[#c5a059]/30" />
            </div>

            <Ribbon
              src={Tapes.tape2}
              bottom="-4px"
              left="50%"
              width={50}
              height={80}
              rotate={-2}
              opacity={0.25}
              zIndex={2}
            />

            <PressedFlower
              src={PressedFlowers.pressed1}
              bottom="8px"
              left="16px"
              width={32}
              height={32}
              rotate={14}
              opacity={0.35}
              zIndex={3}
            />

            <PressedFlower
              src={PressedFlowers.pressed7}
              bottom="4px"
              right="16px"
              width={28}
              height={28}
              rotate={-10}
              opacity={0.3}
              zIndex={3}
            />
          </div>
        </div>

        {isMobile && (
          <motion.button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 rounded-full bg-[#fdf9f0]/95 border border-[#e6d8bd] p-2 shadow-[0_4px_12px_rgba(107,79,59,0.15)]"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Close menu"
          >
            <X className="w-5 h-5 text-[#5d4037]" />
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}

export default Sidebar;