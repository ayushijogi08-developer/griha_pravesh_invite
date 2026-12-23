import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './effects.css';

const COLORS = ['#F2B33D', '#E8892B', '#FFF8E7', '#9DBF9E', '#B8892E'];
const range = (n) => Array.from({ length: n }, (_, i) => i);

/* Section entrance: rises, tilts and grows into view every time */
export function Reveal({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 90, scale: 0.9, rotateX: 14 }}
      whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{ type: 'spring', stiffness: 60, damping: 14 }}
      style={{ transformPerspective: 900 }}
    >
      {children}
    </motion.div>
  );
}

function Garland({ side }) {
  return (
    <div className="fx-garland" style={{ [side]: 2 }}>
      {range(9).map((i) => <span key={i} className="fx-flower" />)}
      <span className="fx-bell" />
    </div>
  );
}

export default function Effects() {
  const [taps, setTaps] = useState([]);

  // Sparkle burst wherever the guest taps
  useEffect(() => {
    const onTap = (e) => {
      const id = Date.now() + Math.random();
      setTaps((list) => [...list.slice(-4), { id, x: e.clientX, y: e.clientY }]);
    };
    window.addEventListener('pointerdown', onTap);
    return () => window.removeEventListener('pointerdown', onTap);
  }, []);

  // Gentle auto-scroll, stops as soon as the guest touches or scrolls
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let frame;
    let last;
    let y;
    const events = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
    const stop = () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
    const step = (now) => {
      y += last ? ((now - last) / 1000) * 55 : 0;
      last = now;
      window.scrollTo(0, y);
      if (y < document.body.scrollHeight - window.innerHeight) frame = requestAnimationFrame(step);
    };
    const timer = setTimeout(() => {
      y = window.scrollY;
      frame = requestAnimationFrame(step);
    }, 5000);
    events.forEach((n) => window.addEventListener(n, stop, { passive: true }));
    return () => {
      stop();
      events.forEach((n) => window.removeEventListener(n, stop));
    };
  }, []);

  return (
    <div aria-hidden="true" className="fx-layer">
      <div className="fx-column">
        <Garland side="left" />
        <Garland side="right" />

        {/* Grand flower shower when the doors open */}
        {range(70).map((i) => (
          <motion.span
            key={`s${i}`}
            className="fx-petal"
            style={{ left: `${(i * 41) % 100}%`, background: COLORS[i % COLORS.length] }}
            initial={{ y: -40, opacity: 1 }}
            animate={{ y: '105vh', x: [0, 30, -30, 10], rotate: 720, opacity: [1, 1, 0] }}
            transition={{ duration: 3 + (i % 5) * 0.5, delay: (i % 14) * 0.12, ease: 'easeIn' }}
          />
        ))}

        {/* Sky lanterns floating up */}
        {range(5).map((i) => (
          <span
            key={`l${i}`}
            className="fx-lantern"
            style={{ left: `${8 + i * 20}%`, animationDelay: `${i * 2.6}s` }}
          />
        ))}
      </div>

      {taps.map((t) =>
        range(10).map((i) => (
          <motion.span
            key={`${t.id}-${i}`}
            className="fx-spark"
            style={{ left: t.x, top: t.y, background: COLORS[i % 2] }}
            initial={{ scale: 1, opacity: 1 }}
            animate={{
              x: Math.cos((i / 10) * Math.PI * 2) * 60,
              y: Math.sin((i / 10) * Math.PI * 2) * 60,
              scale: 0,
              opacity: 0,
            }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        )),
      )}
    </div>
  );
}
