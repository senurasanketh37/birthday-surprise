import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, Gift, Lock, PackageOpen } from 'lucide-react';
import confetti from 'canvas-confetti';
import YellowButterflies from './YellowButterflies';
import GiftBoxSvg from './GiftBoxSvg';

export default function LoveReasons({ reasons }) {
  const [openIndex, setOpenIndex] = useState(null);
  const [butterflies, setButterflies] = useState([]);

  const handleCardClick = (idx, e) => {
    const isOpening = openIndex !== idx;
    setOpenIndex(isOpening ? idx : null);

    if (isOpening) {
      // Fire confetti burst for gift unwrap
      confetti({
        particleCount: 30,
        spread: 70,
        origin: { y: 0.65 },
        colors: ['#ff4757', '#ff6b81', '#ffeaa7', '#ffffff']
      });

      // Trigger yellow flying butterflies whenever a gift box is opened!
      const rect = e.currentTarget.getBoundingClientRect();
      const clickX = rect.left + rect.width / 2;
      const clickY = rect.top + rect.height / 3;

      const newButterflies = Array.from({ length: 8 }).map((_, i) => ({
        id: Date.now() + '-' + i + '-' + Math.random(),
        x: clickX + (Math.random() * 60 - 30),
        y: clickY + (Math.random() * 40 - 20),
        dx: (Math.random() - 0.5) * 280,
        dy: -200 - Math.random() * 250,
        duration: 2.2 + Math.random() * 1.5,
        startAngle: (Math.random() - 0.5) * 40,
        rotDirection: Math.random() > 0.5 ? 1 : -1,
        sizeScale: 0.8 + Math.random() * 0.5,
        opacity: 0.9 + Math.random() * 0.1
      }));

      setButterflies((prev) => [...prev, ...newButterflies]);

      setTimeout(() => {
        setButterflies((prev) => prev.filter((b) => !newButterflies.includes(b)));
      }, 4000);
    }
  };

  return (
    <div className="reasons-section">
      <YellowButterflies butterflies={butterflies} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-title-box"
      >
        <div className="title-icon-badge">
          <Gift size={28} color="#ff6b81" />
        </div>
        <h2>Why You are My Everything</h2>
        <p className="reasons-subtitle">Tap each gift box to unwrap secret notes 🎁💕</p>
      </motion.div>

      <div className="reasons-grid">
        {reasons.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`reason-gift-box-card ${isOpen ? 'gift-opened' : ''}`}
              onClick={(e) => handleCardClick(idx, e)}
            >
              {/* Gift Box Top Graphic Container */}
              <div className="gift-box-graphic-header">
                <GiftBoxSvg isOpen={isOpen} size={76} />
              </div>

              {/* Gift Box Main Body */}
              <div className="gift-box-body">
                {/* Gift Tag Badge */}
                <div className="gift-tag-badge">
                  <Sparkles size={12} color="#ffeaa7" />
                  <span>GIFT #{idx + 1}</span>
                </div>

                <div className="reason-header">
                  <span className="reason-emoji">{item.emoji}</span>
                  <h3>{item.title}</h3>
                  <div className="lock-indicator">
                    {isOpen ? (
                      <PackageOpen size={20} color="#ff4757" />
                    ) : (
                      <Lock size={18} color="#ff6b81" />
                    )}
                  </div>
                </div>

                {!isOpen ? (
                  <div className="gift-box-tap-prompt">
                    <Gift size={15} /> Gift Box Sealed • Tap to Unwrap 🎁
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: 12 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4 }}
                    className="reason-body secret-note-unfolded"
                  >
                    <div className="note-paper-header">
                      <Gift size={14} color="#ff85a2" />
                      <span>🎁 Secret Gift Note Unwrapped:</span>
                    </div>
                    <p>{item.text}</p>
                    <div className="secret-note-footer">
                      <Heart size={14} fill="#ff4757" color="#ff4757" />
                      <span>Wrapped With All My Love ❤️</span>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
