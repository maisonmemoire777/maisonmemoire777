import { memo } from 'react';
import { motion } from 'framer-motion';
import {
  PressedFlower,
  CoffeeStain,
  Bouquet,
  WaxSeal,
  Sunlight,
  FloatingDust,
  RoseDecoration,
} from '../decor';
import {
  PressedFlowers,
  Coffee,
  Bouquets,
  Seals,
  Pages,
} from '../../assets';

/**
 * Layered vintage background for the Dashboard. Warm paper tone, soft sunlight,
 * pressed flowers at the corners, faint coffee stains and floating dust. The
 * decoration stays behind the content so text always reads cleanly.
 */
function DashboardBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* warm paper base + grain is handled by the page; here we add depth */}

      <Sunlight />

      <FloatingDust />

      {/* soft corner blooms */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: 'easeOut' }}
        className="absolute -left-28 -top-28"
      >
        <PressedFlower
          src={PressedFlowers.pressed4}
          width={340}
          rotate={-18}
          opacity={0.85}
          zIndex={1}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, delay: 0.15, ease: 'easeOut' }}
        className="absolute -right-32 -bottom-24"
      >
        <PressedFlower
          src={PressedFlowers.pressed1}
          width={300}
          rotate={16}
          opacity={0.8}
          zIndex={1}
        />
      </motion.div>

      {/* bouquet near the top-right, tucked behind the hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, delay: 0.3, ease: 'easeOut' }}
        className="absolute right-4 top-24 sm:right-12 sm:top-32"
      >
        <Bouquet
          src={Bouquets.boquet3}
          width={150}
          rotate={-6}
          opacity={0.5}
          zIndex={2}
        />
      </motion.div>

      {/* faint coffee stains for age */}
      <CoffeeStain
        src={Coffee.stain3}
        top="60%"
        left="6%"
        width={200}
        rotate={-14}
        opacity={0.05}
        scale={1.2}
        zIndex={1}
      />

      <CoffeeStain
        src={Coffee.stain2}
        bottom="8%"
        right="10%"
        width={180}
        rotate={10}
        opacity={0.045}
        scale={1.1}
        zIndex={1}
      />

      {/* wax seal decoration, lower left */}
      <motion.div
        initial={{ opacity: 0, scale: 0.4 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.5, ease: 'easeOut' }}
        className="absolute left-8 bottom-10"
      >
        <WaxSeal
          src={Seals.seal1}
          width={56}
          rotate={-8}
          opacity={0.8}
          zIndex={3}
        />
      </motion.div>

      <RoseDecoration />
    </div>
  );
}

export default memo(DashboardBackground);