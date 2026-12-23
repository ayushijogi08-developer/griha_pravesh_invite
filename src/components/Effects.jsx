import { motion } from 'framer-motion';
import './effects.css';

const COLORS = ['#F2B33D', '#E8892B', '#FFF8E7', '#9DBF9E'];

export function Reveal({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function Effects() {
  return (
    <div aria-hidden="true" className="fx-layer">
      {Array.from({ length: 18 }, (_, i) => (
        <span
          key={i}
          className="fx-petal"
          style={{
            left: `${(i * 41) % 100}%`,
            background: COLORS[i % COLORS.length],
            animationDelay: `${(i % 9) * 0.6}s`,
            animationDuration: `${6 + (i % 4)}s`,
          }}
        />
      ))}
    </div>
  );
}
