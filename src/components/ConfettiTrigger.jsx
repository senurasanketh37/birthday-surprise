import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, PartyPopper } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ConfettiTrigger() {
  const launchFireworks = () => {
    // Left side burst
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.7, x: 0.2 },
      colors: ['#ff6b81', '#ff85a2', '#ffeaa7', '#a29bfe']
    });

    // Right side burst
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.7, x: 0.8 },
      colors: ['#ff6b81', '#ff85a2', '#ffeaa7', '#a29bfe']
    });
  };

  return (
    <div className="celebration-footer-box">
      <motion.button
        whileHover={{ scale: 1.08, boxShadow: '0 12px 30px rgba(255, 107, 129, 0.6)' }}
        whileTap={{ scale: 0.92 }}
        onClick={launchFireworks}
        className="glow-button celebration-btn"
      >
        <PartyPopper size={22} /> Send Love Fireworks 🎉
      </motion.button>
    </div>
  );
}
