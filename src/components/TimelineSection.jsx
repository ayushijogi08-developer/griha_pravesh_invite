import { useRef } from 'react';
import { motion, useInView, useScroll, useSpring } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { inviteData } from '../data/invite';

function CeremonyLineIcon({ id, isInView }) {
  const strokeProps = {
    stroke: '#1F6F5C',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    fill: 'none',
  };

  const draw = (delay = 0) => ({
    initial: { pathLength: 0, opacity: 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: { once: true, amount: 0.4 },
    transition: { duration: 0.85, delay, ease: 'easeInOut' },
  });

  if (id === 'ganesh-puja') {
    return (
      <svg viewBox="0 0 36 36" className="h-8 w-8" aria-hidden="true">
        <motion.path
          d="M18 6c-2.8 3.2-4 5.5-4 7.8a4 4 0 0 0 8 0c0-2.3-1.2-4.6-4-7.8Z"
          {...strokeProps}
          stroke="#B8892E"
          {...draw(0)}
        />
        <motion.path
          d="M8 21h20c-1.2 4.4-5.2 7-10 7s-8.8-2.6-10-7Z"
          {...strokeProps}
          {...draw(0.2)}
        />
        <motion.path d="M12 31h12" {...strokeProps} {...draw(0.35)} />
      </svg>
    );
  }

  if (id === 'vastu-havan') {
    // Havan Kund with flickering marigold flame (paused when off-screen)
    return (
      <svg viewBox="0 0 36 36" className="h-8 w-8" aria-hidden="true">
        <motion.path
          d="M18 6c-2 2.4-3 4.2-3 6a3 3 0 0 0 6 0c0-1.8-1-3.6-3-6Z"
          {...strokeProps}
          stroke="#F2B33D"
          style={{ transformOrigin: '18px 15px' }}
          animate={
            isInView
              ? { scale: [1, 1.14, 0.94, 1.1, 1], opacity: [0.85, 1, 0.78, 1, 0.85] }
              : { scale: 1, opacity: 1 }
          }
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path d="M7 18h22l-3 7H10l-3-7Z" {...strokeProps} {...draw(0.2)} />
        <motion.path d="M10 25l-1 4h18l-1-4" {...strokeProps} {...draw(0.35)} />
      </svg>
    );
  }

  if (id === 'griha-pravesh') {
    return (
      <svg viewBox="0 0 36 36" className="h-8 w-8" aria-hidden="true">
        <motion.path
          d="M8 30V16a10 10 0 0 1 20 0v14"
          {...strokeProps}
          {...draw(0)}
        />
        <motion.path
          d="M13 30V20a5 5 0 0 1 10 0v10"
          {...strokeProps}
          stroke="#B8892E"
          {...draw(0.2)}
        />
        <motion.path d="M6 30h24" {...strokeProps} {...draw(0.35)} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 36 36" className="h-8 w-8" aria-hidden="true">
      <motion.path
        d="M7 20h22a11 11 0 0 1-22 0Z"
        {...strokeProps}
        {...draw(0)}
      />
      <motion.path d="M11 31h14" {...strokeProps} {...draw(0.2)} />
      <motion.path
        d="M14 10c0 2 1.5 2.5 1.5 4.5M18 9c0 2 1.5 2.5 1.5 4.5M22 10c0 2 1.5 2.5 1.5 4.5"
        {...strokeProps}
        stroke="#B8892E"
        {...draw(0.35)}
      />
    </svg>
  );
}

export default function TimelineSection({ lang }) {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.1 });
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 65%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 22,
    restDelta: 0.001,
  });

  const t = inviteData.translations[lang];

  return (
    <section
      ref={sectionRef}
      className="relative bg-gradient-to-b from-butter to-ivory px-3 py-6"
    >
      <div className="double-gold-frame rounded-sm px-5 py-8 text-center">
        <SectionHeading
          text={t.scheduleHeading}
          className="font-serif text-lg font-bold uppercase leading-relaxed tracking-[0.18em] text-emerald"
        />

        {/* Timeline Container with 3D perspective for card flip-ins */}
        <div
          ref={timelineRef}
          className="relative mt-8 space-y-6 pb-2"
          style={{ perspective: '900px' }}
        >
          {/* Background track line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-1/2 top-4 w-px -translate-x-1/2 bg-gold/30"
          />

          {/* Self-drawing gold vertical line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="pointer-events-none absolute bottom-4 left-1/2 top-4 w-[2.5px] -translate-x-1/2 bg-gradient-to-b from-gold via-marigold to-gold will-change-transform"
          />

          {inviteData.events.map((event, idx) => {
            const fromLeft = idx % 2 === 0;
            return (
              <motion.article
                key={event.id}
                initial={{
                  opacity: 0,
                  x: fromLeft ? -28 : 28,
                  rotateY: fromLeft ? -45 : 45,
                }}
                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                whileHover={{ y: -4 }}
                whileTap={{ y: -4, scale: 0.99 }}
                className="relative z-10 mx-auto max-w-[310px] cursor-pointer rounded-t-[155px] rounded-b-xl border-2 border-gold bg-ivory px-5 pb-6 pt-8 shadow-sm transition-shadow hover:shadow-md will-change-transform"
              >
                {/* Top arch inner hairline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-1.5 rounded-t-[148px] rounded-b-lg border border-gold/40"
                />

                {/* Line Icon */}
                <div className="relative mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold bg-butter/45">
                  <CeremonyLineIcon id={event.id} isInView={isInView} />
                </div>

                {/* Event Title */}
                <h3 className="relative mt-3 font-serif text-xl font-bold leading-snug text-ink">
                  {event.title[lang]}
                </h3>

                {/* Date & Time */}
                <p className="relative mt-1 text-base font-semibold tracking-wide text-emerald">
                  {event.date || inviteData.date} · {event.time}
                </p>

                {/* Short Description */}
                <p className="relative mt-2 font-serif text-base leading-relaxed text-ink">
                  {event.description[lang]}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
