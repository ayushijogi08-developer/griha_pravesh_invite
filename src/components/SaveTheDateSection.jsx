import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import SafeImage from './SafeImage';
import SectionHeading from './SectionHeading';
import { inviteData } from '../data/invite';

// Marigold, jasmine white, and leaf green only
const PETAL_COLORS = ['#F2B33D', '#FFFDF5', '#5F8D4E'];

function buildBurstItems() {
  return Array.from({ length: 42 }, (_, i) => {
    const angle = (i / 42) * Math.PI * 2 + ((i % 5) - 2) * 0.14;
    const distance = 70 + ((i * 29) % 115);
    return {
      id: i,
      isConfetti: i % 3 === 0,
      burstX: Math.cos(angle) * distance,
      burstY: Math.sin(angle) * distance * 0.7 - 35,
      fallY: 165 + ((i * 37) % 130),
      driftX: (i % 2 === 0 ? 1 : -1) * (15 + ((i * 13) % 35)),
      rotate: ((i * 53) % 360) - 180,
      scale: 0.7 + (i % 4) * 0.18,
      duration: 1.5 + (i % 5) * 0.22,
      delay: 0.2 + (i % 6) * 0.03,
      color: PETAL_COLORS[i % PETAL_COLORS.length],
    };
  });
}

function getTimeRemaining(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { passed: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { passed: false, days, hours, minutes, seconds };
}

function RollDigitCard({ value, label }) {
  const formatted = String(value).padStart(2, '0');

  return (
    <div className="flex flex-col items-center rounded-md border border-gold bg-ivory px-2 py-3 shadow-sm">
      <div className="relative flex h-9 w-full items-center justify-center overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={{ y: -18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 18, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="block font-serif text-2xl font-bold tabular-nums text-ink will-change-transform"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-emerald">
        {label}
      </span>
    </div>
  );
}

export default function SaveTheDateSection({ lang }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.1 });
  const [isRevealed, setIsRevealed] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [timeLeft, setTimeLeft] = useState(() =>
    getTimeRemaining(inviteData.eventDateTime)
  );

  const burstItems = useMemo(() => buildBurstItems(), []);
  const t = inviteData.translations[lang];
  const { images } = inviteData.assets;

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining(inviteData.eventDateTime));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleKalashTap = () => {
    if (isRevealed) return;
    setBurstKey((k) => k + 1);
    setIsRevealed(true);
  };

  const handleReset = () => {
    setIsRevealed(false);
  };

  const countdownItems = [
    { value: timeLeft.days, label: t.countdownUnits[0] },
    { value: timeLeft.hours, label: t.countdownUnits[1] },
    { value: timeLeft.minutes, label: t.countdownUnits[2] },
    { value: timeLeft.seconds, label: t.countdownUnits[3] },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-sage to-butter px-3 py-6"
    >
      <div className="double-gold-frame relative rounded-sm px-5 pb-8 pt-4 text-center">
        {/* Top Floral Accent */}
        <SafeImage
          src={images.floralTop}
          alt="Floral border accent"
          className="mx-auto -mt-2 mb-3 w-full max-w-[300px] object-contain"
        />

        <SectionHeading
          text={t.saveTheDateHeading}
          className="font-serif text-lg font-bold uppercase leading-relaxed tracking-[0.18em] text-emerald"
        />

        {/* Interactive Kalash, Confetti & Petals Stage */}
        <div
          className="relative mt-5 flex min-h-[250px] flex-col items-center justify-center"
          style={{ perspective: '800px' }}
        >
          {/* Confetti & Petals Burst */}
          <AnimatePresence>
            {isRevealed && (
              <div
                key={burstKey}
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-20 z-20"
              >
                {burstItems.map((item) => (
                  <motion.span
                    key={item.id}
                    className={`absolute block will-change-transform ${
                      item.isConfetti
                        ? 'h-2.5 w-1.5 rounded-[1px]'
                        : 'h-3 w-2 rounded-tl-full rounded-br-full'
                    }`}
                    style={{ backgroundColor: item.color }}
                    initial={{ x: 0, y: 0, scale: 0.3, rotate: 0, opacity: 1 }}
                    animate={{
                      x: [0, item.burstX, item.burstX + item.driftX],
                      y: [0, item.burstY, item.fallY],
                      scale: [0.3, item.scale, item.scale * 0.85],
                      rotate: [0, item.rotate, item.rotate * 1.6],
                      opacity: [1, 1, 0],
                    }}
                    transition={{
                      duration: item.duration,
                      delay: item.delay,
                      ease: 'easeOut',
                    }}
                  />
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Kalash Button: floats gently, shakes on tap */}
          <motion.button
            type="button"
            onClick={handleKalashTap}
            aria-label={t.tapKalash}
            className={`relative z-10 flex flex-col items-center focus:outline-none ${
              isRevealed ? 'cursor-default' : 'cursor-pointer'
            }`}
            whileTap={!isRevealed ? { scale: 0.96 } : undefined}
          >
            {/* Soft Marigold Aura */}
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 m-auto h-28 w-28 rounded-full bg-marigold/35 blur-xl will-change-transform"
              animate={
                isRevealed
                  ? { opacity: [0.4, 1, 0.6], scale: [1, 1.35, 1.15] }
                  : isInView
                  ? { opacity: [0.25, 0.55, 0.25], scale: [0.95, 1.05, 0.95] }
                  : { opacity: 0.25, scale: 1 }
              }
              transition={
                isRevealed
                  ? { duration: 1.1, ease: 'easeOut' }
                  : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
              }
            />

            <motion.div
              className="will-change-transform"
              animate={
                isRevealed
                  ? { rotate: [0, -11, 11, -8, 8, -4, 0], scale: [1, 1.08, 1] }
                  : isInView
                  ? { y: [0, -7, 0] }
                  : { y: 0 }
              }
              transition={
                isRevealed
                  ? { duration: 0.65, ease: 'easeInOut' }
                  : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
              }
            >
              <SafeImage
                src={images.kalash}
                alt="Sacred Kalash"
                className="relative h-28 w-28 object-contain drop-shadow-md"
              />
            </motion.div>

            {!isRevealed && (
              <span className="mt-3 rounded-full bg-emerald px-5 py-2 font-serif text-base font-semibold tracking-wide text-ivory shadow-sm transition hover:opacity-95">
                {t.tapKalash}
              </span>
            )}
          </motion.button>

          {/* Revealed Date, Day, Muhurat flips in */}
          <AnimatePresence>
            {isRevealed && (
              <motion.div
                initial={{ opacity: 0, rotateX: -90, scale: 0.9 }}
                animate={{ opacity: 1, rotateX: 0, scale: 1 }}
                exit={{ opacity: 0, rotateX: 45, scale: 0.92 }}
                transition={{ duration: 0.55, delay: 0.25, ease: 'easeOut' }}
                style={{ transformOrigin: 'top center' }}
                className="relative z-10 mt-4 w-full rounded-md border border-gold bg-ivory px-4 py-4 shadow-sm will-change-transform"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-emerald">
                  {t.dateLabel} &amp; {t.dayLabel}
                </p>
                <p className="mt-1 font-serif text-2xl font-bold text-ink">
                  {inviteData.date}
                </p>
                <p className="font-serif text-base italic text-ink">
                  {inviteData.day}
                </p>

                <div className="mx-auto my-2.5 h-px w-20 bg-gold/60" />

                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-emerald">
                  {t.muhuratLabel}
                </p>
                <p className="mt-0.5 font-serif text-lg font-semibold text-ink">
                  {inviteData.muhurat}
                </p>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-3 inline-block rounded-full bg-emerald px-4 py-1.5 font-serif text-sm font-semibold tracking-wider text-ivory transition hover:opacity-95"
                >
                  {t.tapAgain}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Live Rolling Countdown */}
        <div className="mt-7 border-t border-gold/50 pt-6">
          {timeLeft.passed ? (
            <p className="rounded-md border border-gold bg-ivory px-4 py-3 font-serif text-lg font-semibold italic text-ink">
              {t.celebrationBegun}
            </p>
          ) : (
            <div className="grid grid-cols-4 gap-2">
              {countdownItems.map((item) => (
                <RollDigitCard
                  key={item.label}
                  value={item.value}
                  label={item.label}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
