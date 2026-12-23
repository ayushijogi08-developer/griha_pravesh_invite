import { motion } from 'framer-motion';

const DOTS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  delay: (i % 6) * 1.1,
  duration: 7 + (i % 5),
}));

export default function GoldDust() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {DOTS.map((d) => (
        <motion.span
          key={d.id}
          className="absolute bottom-0 block h-1.5 w-1.5 rounded-full bg-marigold"
          style={{ left: d.left, boxShadow: '0 0 8px 2px rgba(242,179,61,0.7)' }}
          initial={{ opacity: 0 }}
          animate={{ y: ['0vh', '-100vh'], opacity: [0, 0.9, 0] }}
          transition={{ duration: d.duration, delay: d.delay, repeat: Infinity, ease: 'linear' }}
        />
      ))}
    </div>
  );
}
