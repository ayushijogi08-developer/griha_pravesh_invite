import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SafeImage from './SafeImage';
import SectionHeading from './SectionHeading';
import { inviteData } from '../data/invite';

const LANTERNS = [
  { id: 1, left: '12%', delay: 0, duration: 9, drift: 14 },
  { id: 2, left: '34%', delay: 2.2, duration: 10.5, drift: -12 },
  { id: 3, left: '66%', delay: 1.1, duration: 9.5, drift: 16 },
  { id: 4, left: '86%', delay: 3.4, duration: 11, drift: -14 },
];

export default function ThankYouSection({ lang }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.1 });
  const t = inviteData.translations[lang];
  const { images } = inviteData.assets;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-emerald via-[#175748] to-[#0F3D32] px-3 pb-8 pt-6 text-ivory"
    >
      <div className="double-gold-frame relative overflow-hidden rounded-sm px-6 pt-10 text-center">
        {/* Floating Lanterns Rising (paused when off-screen) */}
        {isInView && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            {LANTERNS.map((lantern) => (
              <motion.div
                key={lantern.id}
                className="absolute bottom-4 flex flex-col items-center will-change-transform"
                style={{ left: lantern.left }}
                initial={{ y: 0, x: 0, opacity: 0 }}
                animate={{
                  y: [0, -290],
                  x: [0, lantern.drift, -lantern.drift * 0.5],
                  opacity: [0, 0.85, 0.75, 0],
                }}
                transition={{
                  duration: lantern.duration,
                  delay: lantern.delay,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              >
                <span className="block h-5 w-4 rounded-t-md rounded-b-sm border border-marigold bg-gradient-to-t from-marigold via-butter to-ivory" />
                <span className="block h-1 w-2 bg-gold" />
              </motion.div>
            ))}
          </div>
        )}

        <SectionHeading
          text={t.rsvpHeading}
          className="relative z-10 font-serif text-lg font-bold uppercase leading-relaxed tracking-[0.2em] text-butter"
        />

        {/* Warm Message */}
        <p className="relative z-10 mx-auto mt-4 max-w-[300px] font-serif text-base italic leading-relaxed text-ivory">
          {t.thankYouMessage}
        </p>

        {/* Family Name in Script (Gold) */}
        <h3 className="relative z-10 mt-5 font-script text-4xl text-marigold">
          {inviteData.familyName}
        </h3>

        <div className="relative z-10 mt-4 space-y-1">
          {inviteData.hosts.map((name, i) => (
            <motion.p
              key={name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="font-serif text-base tracking-wide text-butter"
            >
              {name}
            </motion.p>
          ))}
        </div>

        {/* Three Diyas Lighting One After Another */}
        <div
          className="relative z-10 mt-6 flex items-end justify-center gap-6"
          aria-hidden="true"
        >
          {[0.2, 0.55, 0.9].map((delay, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <motion.span
                initial={{ opacity: 0, scale: 0.2 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.45, delay, ease: 'easeOut' }}
                className="diya-flame block h-4 w-2.5 rounded-full bg-gradient-to-t from-marigold via-butter to-ivory will-change-transform"
              />
              <span className="mt-0.5 block h-2 w-6 rounded-b-full border border-gold bg-gradient-to-b from-gold to-marigold" />
            </div>
          ))}
        </div>

        {/* Flowers Bloom From the Bottom */}
        <motion.div
          initial={{ y: 55, scale: 0.92, opacity: 0 }}
          whileInView={{ y: 0, scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: 'easeOut' }}
          className="relative z-10 -mx-4 mt-6 will-change-transform"
        >
          <SafeImage
            src={images.floralBottom}
            alt="Floral bottom border"
            className="mx-auto w-full max-w-[360px] object-contain"
          />
        </motion.div>
      </div>
    </section>
  );
}
