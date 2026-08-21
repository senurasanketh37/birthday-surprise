import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import GiftBoxSvg from './GiftBoxSvg';

export default function StartScreen({ onOpen, name }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    setIsOpening(true);

    // Fire big celebratory fireworks & confetti burst
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 7,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff6b81', '#ff85a2', '#ffffff', '#ffd1dc']
      });
      confetti({
        particleCount: 7,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff6b81', '#ff85a2', '#ffffff', '#ffd1dc']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    setTimeout(() => {
      onOpen();
    }, 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.8 }}
      className="start-screen-overlay"
    >
      <div className="glass-card start-card">
        <motion.div
          animate={{ scale: [1, 1.05, 1], rotate: [0, -2, 2, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
          className="gift-container"
        >
          <motion.div
            className={`gift-box-main ${isOpening ? 'opened' : ''}`}
            onClick={handleOpen}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="gift-glow"></div>
            <GiftBoxSvg isOpen={isOpening} size={120} />
            <motion.div
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="sparkle-badge"
            >
              <Sparkles size={24} color="#ffeaa7" />
            </motion.div>
          </motion.div>
        </motion.div>

        <h1 className="start-title">
          A Special Gift for <br />
          <span className="gradient-text">{name}</span> ❤️
        </h1>
        <p className="start-subtitle">Tap the gift box to unwrap your birthday surprise!</p>

        <motion.button
          whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(255, 107, 129, 0.5)' }}
          whileTap={{ scale: 0.95 }}
          onClick={handleOpen}
          className="glow-button"
        >
          <Heart size={20} className="btn-icon" /> Open Surprise
        </motion.button>
      </div>
    </motion.div>
  );
}
