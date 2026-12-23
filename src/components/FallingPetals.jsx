import { motion, useReducedMotion } from 'framer-motion';

// Marigold, jasmine white, and leaf green only
const COLORS = ['#F2B33D', '#FFFDF5', '#5F8D4E'];

const PETALS = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  left: `${4 + ((i * 4.7) % 92)}%`,
  size: i % 3 === 0 ? 'h-3.5 w-2' : i % 2 === 0 ? 'h-3 w-2' : 'h-2.5 w-1.5',
  duration: 13 + (i % 6) * 1.4,
  delay: (i % 7) * 1.1,
  drift: (i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 5),
  color: COLORS[i % COLORS.length],
}));

export default function FallingPetals() {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {PETALS.map((petal) => (
        <motion.span
          key={petal.id}
          className={`absolute -top-6 block rounded-tl-full rounded-br-full will-change-transform ${petal.size}`}
          style={{ left: petal.left, backgroundColor: petal.color }}
          initial={{ y: '-5vh', x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: ['-5vh', '108vh'],
            x: [0, petal.drift, -petal.drift * 0.6, petal.drift * 0.4],
            rotate: [0, 140, 280, 360],
            opacity: [0, 0.78, 0.72, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}
