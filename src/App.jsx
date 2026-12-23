import Effects, { Reveal } from './components/Effects';
import GoldDust from './components/GoldDust';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { inviteData } from './data/invite';
import OpeningScreen from './components/OpeningScreen';
import AudioToggle from './components/AudioToggle';
import LanguageToggle from './components/LanguageToggle';
import FallingPetals from './components/FallingPetals';
import LotusDivider from './components/LotusDivider';
import WelcomeSection from './components/WelcomeSection';
import SaveTheDateSection from './components/SaveTheDateSection';
import TimelineSection from './components/TimelineSection';
import JourneySection from './components/JourneySection';
import VenueSection from './components/VenueSection';
import ThankYouSection from './components/ThankYouSection';

export default function App() {
  const [lang, setLang] = useState('en');
  const [isOpening, setIsOpening] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioMissing, setAudioMissing] = useState(false);
  const audioRef = useRef(null);

  const t = inviteData.translations[lang];

  // Lock scrolling until the doors have finished opening
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    if (!hasOpened) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [hasOpened]);

  const startMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      audio.volume = 0.45;
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio || audioMissing) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      await startMusic();
    }
  };

  const handleStartOpen = () => {
    setIsOpening(true);
    startMusic();
  };

  const handleOpenComplete = () => {
    setHasOpened(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-hidden bg-ivory text-ink">
        {/* Background music element */}
        <audio
          ref={audioRef}
          src={inviteData.assets.audio.bgMusic}
          loop
          preload="auto"
          onError={() => setAudioMissing(true)}
        />

        {/* Desktop blurred paper backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 hidden bg-cover bg-center opacity-50 blur-xl md:block"
          style={{ backgroundImage: `url(${inviteData.assets.images.paperBg})` }}
        />

        {/* Slow falling petals across the page (transform & opacity only) */}
        {hasOpened && <FallingPetals />}
        {hasOpened && <GoldDust />}
        {hasOpened && <Effects />}

        {/* Opening Door Screen */}
        <AnimatePresence>
          {!hasOpened && (
            <OpeningScreen
              onStartOpen={handleStartOpen}
              onOpenComplete={handleOpenComplete}
              tapLabel={t.tapToOpen}
            />
          )}
        </AnimatePresence>

        {/* Floating Language Switcher & Mute/Unmute Controls */}
        {(isOpening || hasOpened) && (
          <>
            <LanguageToggle lang={lang} onSelectLang={setLang} />
            <AudioToggle
              isPlaying={isPlaying}
              isMissing={audioMissing}
              onToggle={toggleMusic}
              label={isPlaying ? t.musicPause : t.musicPlay}
            />
          </>
        )}

        {/* Centered mobile-first invitation column (max 430px) */}
        <motion.main
          className="relative mx-auto min-h-screen w-full max-w-invite overflow-x-hidden bg-ivory shadow-2xl"
          initial={{ scale: 1 }}
          animate={isOpening || hasOpened ? { scale: 1 } : { scale: 1 }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={lang}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
            >
              <WelcomeSection isRevealed={hasOpened} lang={lang} />
              <LotusDivider bgClass="bg-sage" />
              <Reveal><SaveTheDateSection lang={lang} /></Reveal>
              <LotusDivider bgClass="bg-butter" />
              <Reveal><TimelineSection lang={lang} /></Reveal>
              <LotusDivider bgClass="bg-ivory" />
              <Reveal><JourneySection lang={lang} /></Reveal>
              <LotusDivider bgClass="bg-sage" />
              <Reveal><VenueSection lang={lang} /></Reveal>
              <LotusDivider bgClass="bg-gradient-to-b from-butter to-emerald" />
              <Reveal><ThankYouSection lang={lang} /></Reveal>
            </motion.div>
          </AnimatePresence>
        </motion.main>
      </div>
    </MotionConfig>
  );
}
