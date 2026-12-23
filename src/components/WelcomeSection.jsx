import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import SafeImage from './SafeImage';
import { inviteData } from '../data/invite';

function DiyaAccent({ delay = '0s' }) {
  return (
    <div className="flex flex-col items-center" aria-hidden="true">
      <span
        className="diya-flame block h-2.5 w-1.5 rounded-full bg-gradient-to-t from-marigold via-butter to-ivory"
        style={{ animationDelay: delay }}
      />
      <span className="mt-0.5 block h-1 w-3.5 rounded-b-full border border-gold bg-gradient-to-b from-gold to-ink" />
    </div>
  );
}

export default function WelcomeSection({ isRevealed, lang }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.1 });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

  const t = inviteData.translations[lang];
  const { images } = inviteData.assets;

  const fadeUp = (index) => ({
    initial: { opacity: 0, y: 20 },
    animate: isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    transition: {
      duration: 0.55,
      delay: isRevealed ? index * 0.2 : 0,
      ease: 'easeOut',
    },
  });

  const houseChars = inviteData.houseName.split('');

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-ivory to-sage"
    >
      {/* Slowly Zooming Parallax Arch Background (no white card, full vibrancy) */}
      <motion.div
        aria-hidden="true"
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 -top-6 -bottom-6"
      >
        <motion.div
          className="h-full w-full will-change-transform"
          animate={isInView ? { scale: [1, 1.07, 1] } : { scale: 1 }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        >
          <SafeImage
            src={window.innerWidth >= 768 ? images.heroArch.replace('.webp', '-wide.webp') : images.heroArch}
            alt="Floral arch background"
            loading="eager"
            className="h-full w-full object-cover object-bottom"
          />
        </motion.div>
      </motion.div>

      {/* Two Peacocks Gliding In From the Sides */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, x: -70 }}
        animate={isRevealed ? { opacity: 0.95, x: 0 } : { opacity: 0, x: -70 }}
        transition={{ duration: 1.1, delay: 0.5, ease: 'easeOut' }}
        className="pointer-events-none absolute bottom-12 left-1 z-10 w-16"
      >
        <SafeImage
          src={images.peacock}
          alt=""
          loading="eager"
          className="h-auto w-full object-contain drop-shadow-sm"
        />
      </motion.div>

      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, x: 70 }}
        animate={isRevealed ? { opacity: 0.95, x: 0 } : { opacity: 0, x: 70 }}
        transition={{ duration: 1.1, delay: 0.5, ease: 'easeOut' }}
        className="pointer-events-none absolute bottom-12 right-1 z-10 w-16"
      >
        <SafeImage
          src={images.peacock}
          alt=""
          loading="eager"
          className="h-auto w-full -scale-x-100 object-contain drop-shadow-sm"
        />
      </motion.div>

      {/* Butterflies Fluttering on Curved Paths */}
      {isRevealed && isInView && (
        <>
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute left-5 top-10 z-20 w-8 will-change-transform"
            animate={{
              x: [0, 32, 56, 24, 0],
              y: [0, -14, 10, 20, 0],
              rotate: [-8, 12, -6, 10, -8],
              opacity: [0.85, 1, 0.9, 1, 0.85],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <SafeImage src={images.butterfly} alt="" className="h-auto w-full object-contain" />
          </motion.div>

          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute right-5 top-16 z-20 w-7 will-change-transform"
            animate={{
              x: [0, -28, -52, -20, 0],
              y: [0, 16, -8, -18, 0],
              rotate: [10, -10, 8, -12, 10],
              opacity: [0.85, 1, 0.9, 1, 0.85],
            }}
            transition={{ duration: 9.5, delay: 1, repeat: Infinity, ease: 'easeInOut' }}
          >
            <SafeImage
              src={images.butterfly}
              alt=""
              className="h-auto w-full -scale-x-100 object-contain"
            />
          </motion.div>
        </>
      )}

      {/* Thin Double Gold Frame with Text Placed Directly in Cream Sky Above House */}
      <div className="double-gold-frame relative z-10 m-3 flex flex-1 flex-col items-center justify-between rounded-sm px-5 pb-16 pt-6 text-center">
        <div className="flex w-full max-w-[270px] flex-col items-center pt-1">
          {/* 1. Ganesha with Rotating Gold Halo */}
          <motion.div
            {...fadeUp(0)}
            className="relative flex items-end justify-center gap-3"
          >
            <DiyaAccent delay="0s" />
            <div className="relative flex items-center justify-center">
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                className="pointer-events-none absolute h-20 w-20 will-change-transform"
                animate={isInView ? { rotate: 360 } : { rotate: 0 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              >
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#B8892E"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  opacity="0.8"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="39"
                  fill="none"
                  stroke="#F2B33D"
                  strokeWidth="1"
                  strokeDasharray="2 6"
                  opacity="0.65"
                />
              </motion.svg>
              <SafeImage
                src={images.ganesha}
                alt="Lord Ganesha"
                loading="eager"
                className="relative z-10 h-16 w-16 object-contain drop-shadow-sm"
              />
            </div>
            <DiyaAccent delay="0.9s" />
          </motion.div>

          {/* 2. Invocation */}
          <motion.p
            {...fadeUp(1)}
            className="mt-2 py-0.5 font-devanagari text-sm font-semibold leading-relaxed tracking-wide text-emerald"
          >
            {t.invocation}
          </motion.p>

          {/* 3. Blessing Line */}
          <motion.p
            {...fadeUp(2)}
            className="mt-1 font-serif text-base italic leading-snug text-ink"
          >
            {t.blessing}
          </motion.p>

          {/* 4. Griha Pravesh & Grah Shanti */}
          <motion.p
            {...fadeUp(3)}
            className="mt-2 border-y border-gold/60 px-2.5 py-1 font-serif text-xs font-bold uppercase leading-relaxed tracking-[0.12em] text-emerald"
          >
            {t.ceremonySubtitle}
          </motion.p>

          {/* 5. House Name Writes In Left to Right */}
          <h1
            aria-label={inviteData.houseName}
            className="mt-2 px-1 py-0.5 font-script text-4xl leading-tight text-gold"
          >
            {inviteData.houseName.split(' ').map((word, idx) => (
              <motion.span
                key={`${word}-${idx}`}
                className="mx-1 inline-block whitespace-nowrap"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.8, delay: isRevealed ? 0.85 + idx * 0.3 : 0 }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {/* 6. Family Name */}
          <motion.p
            {...fadeUp(5)}
            className="mt-0.5 font-serif text-lg font-semibold tracking-wide text-ink"
          >
            {inviteData.familyName}
          </motion.p>
        </div>

        {/* Bouncing Scroll Arrow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isRevealed ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="pt-2"
        >
          <motion.div
            animate={isInView ? { y: [0, 7, 0] } : { y: 0 }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gold bg-ivory/90 text-emerald shadow-sm"
            aria-label="Scroll down"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
