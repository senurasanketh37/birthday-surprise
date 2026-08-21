import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE_CONFIG } from './config';
import BackgroundParticles from './components/BackgroundParticles';
import AudioPlayer from './components/AudioPlayer';
import StartScreen from './components/StartScreen';
import BirthdayHeader from './components/BirthdayHeader';
import LoveLetter from './components/LoveLetter';
import MemoryGallery from './components/MemoryGallery';
import LoveReasons from './components/LoveReasons';
import ConfettiTrigger from './components/ConfettiTrigger';
import TouchHearts from './components/TouchHearts';
import MobileBottomNav from './components/MobileBottomNav';
import { Heart } from 'lucide-react';

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [autoPlayAudio, setAutoPlayAudio] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
    setAutoPlayAudio(true);
  };

  return (
    <>
      <BackgroundParticles />
      <TouchHearts />
      <AudioPlayer audioUrl={SITE_CONFIG.bgMusicUrl} autoPlayTrigger={autoPlayAudio} />

      <AnimatePresence>
        {!isOpen && (
          <StartScreen onOpen={handleOpen} name={SITE_CONFIG.girlFriendName} />
        )}
      </AnimatePresence>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="app-container"
        >
          <BirthdayHeader
            name={SITE_CONFIG.girlFriendName}
            subtitle={SITE_CONFIG.subtitle}
          />

          <div id="letter-section">
            <LoveLetter
              title={SITE_CONFIG.letterTitle}
              text={SITE_CONFIG.letterText}
              videoBgUrl={SITE_CONFIG.letterVideoBgUrl}
              recipientName={SITE_CONFIG.girlFriendName}
            />
          </div>

          <div id="gallery-section">
            <MemoryGallery gallery={SITE_CONFIG.gallery} />
          </div>

          <div id="reasons-section">
            <LoveReasons reasons={SITE_CONFIG.loveReasons} />
          </div>

          <div id="celebrate-section">
            <ConfettiTrigger />
          </div>

          <footer className="main-footer">
            <p>
              Made with <Heart size={16} fill="#ff4757" color="#ff4757" inline="true" /> for{' '}
              {SITE_CONFIG.girlFriendName}
            </p>
          </footer>

          <MobileBottomNav />
        </motion.div>
      )}
    </>
  );
}
