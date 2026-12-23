import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import SafeImage from './SafeImage';
import SectionHeading from './SectionHeading';
import { inviteData } from '../data/invite';

export default function JourneySection({ lang }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.1 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const photos = inviteData.assets.photos;
  const total = photos.length;
  const t = inviteData.translations[lang];

  useEffect(() => {
    if (isPaused || !isInView) return undefined;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused, isInView, total]);

  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);

  const handleDragEnd = (_event, info) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      goNext();
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      goPrev();
    }
  };

  const getOffset = (idx) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-ivory to-sage px-3 py-6"
    >
      <div className="double-gold-frame rounded-sm px-4 py-8 text-center">
        <SectionHeading
          text={t.journeyHeading}
          className="font-serif text-lg font-bold uppercase leading-relaxed tracking-[0.18em] text-emerald"
        />

        {/* Swipeable 3D Coverflow Carousel */}
        <motion.div
          className="relative mt-7 flex h-[280px] touch-pan-y items-center justify-center overflow-hidden"
          style={{ perspective: '900px' }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.15}
          onDragEnd={handleDragEnd}
          onPointerDown={() => setIsPaused(true)}
          onPointerUp={() => setIsPaused(false)}
          onPointerCancel={() => setIsPaused(false)}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {photos.map((photo, idx) => {
            const offset = getOffset(idx);
            const isCenter = offset === 0;
            const isVisible = Math.abs(offset) <= 1;

            return (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={t.journeyCaptions[idx] || `Photo ${idx + 1}`}
                initial={false}
                animate={{
                  x: offset * 122,
                  rotateY: offset * -32,
                  scale: isCenter ? 1 : 0.78,
                  opacity: isCenter ? 1 : isVisible ? 0.7 : 0,
                  zIndex: isCenter ? 20 : isVisible ? 10 : 0,
                }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="absolute flex h-[248px] w-[190px] flex-col overflow-hidden rounded-t-[100px] rounded-b-xl border-2 border-gold bg-ivory p-1.5 shadow-md focus:outline-none will-change-transform"
                style={{
                  pointerEvents: isVisible ? 'auto' : 'none',
                  transformStyle: 'preserve-3d',
                }}
              >
                <div className="h-full w-full overflow-hidden rounded-t-[92px] rounded-b-lg">
                  <SafeImage
                    src={photo.src}
                    alt={t.journeyCaptions[idx] || `Home journey ${idx + 1}`}
                    placeholderLabel={`journey-${idx + 1}.webp`}
                    className="h-full w-full object-cover"
                  />
                </div>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Active Caption */}
        <p className="mt-2 font-serif text-base font-medium italic leading-relaxed text-ink">
          {t.journeyCaptions[activeIndex]}
        </p>

        {/* Pagination Dots */}
        <div className="mt-3 flex justify-center gap-2">
          {photos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all ${idx === activeIndex ? 'w-6 bg-emerald' : 'w-2.5 bg-emerald/35'
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
