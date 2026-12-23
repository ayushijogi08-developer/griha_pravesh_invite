import { motion } from 'framer-motion';
import { inviteData } from '../data/invite';

export default function LanguageToggle({ lang, onSelectLang }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      role="group"
      aria-label="Language switcher"
      className="fixed bottom-5 left-5 z-50 flex items-center gap-1 rounded-full border border-gold bg-ivory/95 p-1 shadow-lg backdrop-blur-sm"
    >
      {Object.keys(inviteData.translations).map((code) => {
        const isActive = lang === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => onSelectLang(code)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold leading-normal tracking-wide transition ${
              isActive
                ? 'bg-emerald text-ivory shadow-sm'
                : 'text-ink hover:bg-sage'
            }`}
          >
            {inviteData.translations[code].langLabel}
          </button>
        );
      })}
    </motion.div>
  );
}
