import { motion } from 'framer-motion';

const DEVANAGARI_RE = /[\u0900-\u097F]/;

export default function SectionHeading({ text, className = '' }) {
  const isDevanagari = DEVANAGARI_RE.test(text);
  const tokens = isDevanagari ? text.split(' ') : text.split(' ');

  return (
    <motion.h2
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: isDevanagari ? 0.09 : 0.06,
          },
        },
      }}
    >
      {tokens.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap">
          {isDevanagari ? (
            <motion.span
              className="inline-block"
              variants={{
                hidden: { opacity: 0, y: 14 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, ease: 'easeOut' },
                },
              }}
            >
              {word}
            </motion.span>
          ) : (
            word.split('').map((char, cIdx) => (
              <motion.span
                key={`${char}-${cIdx}`}
                className="inline-block"
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.35, ease: 'easeOut' },
                  },
                }}
              >
                {char}
              </motion.span>
            ))
          )}
          {wIdx < tokens.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </motion.h2>
  );
}
