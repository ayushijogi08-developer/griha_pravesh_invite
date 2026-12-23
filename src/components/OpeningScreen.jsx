import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SafeImage from './SafeImage';
import { inviteData } from '../data/invite';

const SPARKLES = [
  { id: 1, x: -78, y: -62, delay: 0 },
  { id: 2, x: 82, y: -54, delay: 0.4 },
  { id: 3, x: -92, y: 12, delay: 0.8 },
  { id: 4, x: 94, y: 18, delay: 1.2 },
  { id: 5, x: -64, y: 78, delay: 0.6 },
  { id: 6, x: 68, y: 74, delay: 1.0 },
];

function buildBurstPetals() {
  // Marigold, jasmine white, and leaf green only
  const colors = ['#F2B33D', '#FFFDF5', '#5F8D4E'];
  return Array.from({ length: 28 }, (_, i) => {
    const angle = (i / 28) * Math.PI * 2;
    const dist = 80 + ((i * 23) % 120);
    return {
      id: i,
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist + 40,
      rotate: ((i * 47) % 360) - 180,
      scale: 0.75 + (i % 3) * 0.25,
      color: colors[i % colors.length],
      delay: 0.55 + (i % 5) * 0.04,
    };
  });
}

export default function OpeningScreen({ onStartOpen, onOpenComplete, tapLabel }) {
  const [isOpening, setIsOpening] = useState(false);
  const { images } = inviteData.assets;
  const burstPetals = useMemo(() => buildBurstPetals(), []);

  const handleEnter = () => {
    if (isOpening) return;
    setIsOpening(true);
    onStartOpen?.();
  };

  return (
    <motion.div
      className="fixed inset-0 z-40 flex h-[100dvh] w-full items-stretch justify-center overflow-hidden bg-emerald"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeOut' } }}
    >
      {/* 3D Door Stage filling 100% screen height with no gap below */}
      <div
        className="relative flex h-full w-full items-stretch justify-center overflow-hidden"
        style={{ perspective: '1200px' }}
      >
        {/* Warm gold light burst from the center gap */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-40 -translate-x-1/2 bg-gradient-to-r from-transparent via-butter to-transparent blur-2xl"
          initial={{ opacity: 0, scaleX: 0.2 }}
          animate={
            isOpening
              ? { opacity: [0, 1, 0.9, 0], scaleX: [0.2, 2.4, 3.6] }
              : { opacity: 0, scaleX: 0.2 }
          }
          transition={{ duration: 1.6, ease: 'easeInOut' }}
        />

        {/* Burst of marigold, jasmine white & leaf green petals after doors swing open */}
        {isOpening && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-30"
          >
            {burstPetals.map((p) => (
              <motion.span
                key={p.id}
                className="absolute block h-3 w-2 rounded-tl-full rounded-br-full will-change-transform"
                style={{ backgroundColor: p.color }}
                initial={{ x: 0, y: 0, scale: 0.2, rotate: 0, opacity: 0 }}
                animate={{
                  x: p.x,
                  y: p.y,
                  scale: [0.2, p.scale, p.scale * 0.7],
                  rotate: p.rotate,
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 1.15,
                  delay: p.delay,
                  ease: 'easeOut',
                }}
              />
            ))}
          </div>
        )}

        {/* Left Door (full height, zero strip/gap below) */}
        <motion.div
          className="relative z-20 h-full w-1/2 overflow-hidden will-change-transform"
          style={{
            transformOrigin: 'left center',
            transformStyle: 'preserve-3d',
          }}
          initial={{ rotateY: 0 }}
          animate={isOpening ? { rotateY: -108 } : { rotateY: 0 }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
        >
          <SafeImage
            src={window.innerWidth >= 768 ? images.doorLeft.replace('.webp', '-wide.webp') : images.doorLeft}
            alt="Left carved temple door"
            loading="eager"
            className="block h-full w-full object-cover object-right"
          />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-[1px] bg-gold/80" />
        </motion.div>

        {/* Right Door (full height, zero strip/gap below) */}
        <motion.div
          className="relative z-20 h-full w-1/2 overflow-hidden will-change-transform"
          style={{
            transformOrigin: 'right center',
            transformStyle: 'preserve-3d',
          }}
          initial={{ rotateY: 0 }}
          animate={isOpening ? { rotateY: 108 } : { rotateY: 0 }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
          onAnimationComplete={() => {
            if (isOpening) {
              onOpenComplete?.();
            }
          }}
        >
          <SafeImage
            src={window.innerWidth >= 768 ? images.doorRight.replace('.webp', '-wide.webp') : images.doorRight}
            alt="Right carved temple door"
            loading="eager"
            className="block h-full w-full object-cover object-left"
          />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-[1px] bg-gold/80" />
        </motion.div>

        {/* Top Toran: drops in with spring, then swings */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 top-0 z-30 flex justify-center"
          initial={{ y: -120, opacity: 0 }}
          animate={
            isOpening
              ? { y: -40, opacity: 0, transition: { duration: 0.6, ease: 'easeIn' } }
              : { y: 0, opacity: 1 }
          }
          transition={{ type: 'spring', stiffness: 120, damping: 14 }}
        >
          <motion.div
            className="w-full will-change-transform"
            style={{ transformOrigin: 'top center' }}
            animate={{ rotate: [-2.5, 2.5, -2.5] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <SafeImage
              src={images.toran}
              alt="Marigold and mango leaf toran"
              loading="eager"
              className="mx-auto w-full max-w-invite md:max-w-xl object-contain drop-shadow-md"
            />
          </motion.div>
        </motion.div>

        {/* Center Round Gold Seal with Two Expanding Rings & Twinkling Sparkles */}
        <AnimatePresence>
          {!isOpening && (
            <div
              key="seal"
              className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
            >
              <motion.button
                type="button"
                onClick={handleEnter}
                aria-label={tapLabel || 'Tap to Enter'}
                className="pointer-events-auto relative flex h-44 w-44 cursor-pointer flex-col items-center justify-center focus:outline-none"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{
                  opacity: 0,
                  scale: 0.72,
                  transition: { duration: 0.4, ease: 'easeOut' },
                }}
              >
                {/* Expanding Gold Ring 1 */}
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute h-40 w-40 rounded-full border-2 border-gold will-change-transform"
                  animate={{ scale: [1, 1.55], opacity: [0.75, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                />
                {/* Expanding Gold Ring 2 */}
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute h-40 w-40 rounded-full border-2 border-marigold will-change-transform"
                  animate={{ scale: [1, 1.55], opacity: [0.7, 0] }}
                  transition={{
                    duration: 2.2,
                    delay: 1.1,
                    repeat: Infinity,
                    ease: 'easeOut',
                  }}
                />

                {/* Twinkling Sparkles */}
                {SPARKLES.map((s) => (
                  <motion.span
                    key={s.id}
                    aria-hidden="true"
                    className="pointer-events-none absolute h-2 w-2 rotate-45 bg-butter will-change-transform"
                    style={{ x: s.x, y: s.y, rotate: 45 }}
                    animate={{ scale: [0.4, 1.25, 0.4], opacity: [0.25, 1, 0.25] }}
                    transition={{
                      duration: 1.8,
                      delay: s.delay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                ))}

                <motion.div
                  className="seal-face relative flex h-40 w-40 items-center justify-center rounded-full"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                <span aria-hidden="true" className="seal-rays" />
                <span className="seal-core">
                  <SafeImage
                    src={images.ganesha}
                    alt="Lord Ganesha"
                    loading="eager"
                    className="h-24 w-24 object-contain"
                  />
                </span>
                <span className="seal-label">{tapLabel || 'Tap to Enter'}</span>
                </motion.div>
              </motion.button>
            </div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
