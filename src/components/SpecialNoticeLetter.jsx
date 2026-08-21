import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Sparkles, Heart, Stamp, Unlock, RotateCcw, Send, Bell, Star } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function SpecialNoticeLetter({ title, text, videoBgUrl, recipientName, noticeTag }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const [textIndex, setTextIndex] = useState(0);

  // Typewriter effect when envelope opens
  useEffect(() => {
    if (isOpen && textIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + text.charAt(textIndex));
        setTextIndex((prev) => prev + 1);
      }, 30);
      return () => clearTimeout(timeout);
    }
  }, [isOpen, textIndex, text]);

  const handleOpenEnvelope = () => {
    if (isOpen || isAnimating) return;
    setIsAnimating(true);

    // Fire romantic heart confetti burst
    confetti({
      particleCount: 45,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#ff4757', '#ff6b81', '#ffffff', '#ffd1dc', '#ffeaa7']
    });

    setTimeout(() => {
      setIsOpen(true);
      setIsAnimating(false);
      setDisplayedText('');
      setTextIndex(0);
    }, 900);
  };

  const handleReseal = () => {
    setIsOpen(false);
    setDisplayedText('');
    setTextIndex(0);
  };

  const handleSendExtraLove = () => {
    confetti({
      particleCount: 50,
      angle: 90,
      spread: 80,
      origin: { y: 0.7 },
      colors: ['#ff4757', '#ff6b81', '#ffeaa7', '#ffffff']
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="love-letter-wrapper special-note-section-wrapper"
    >
      {/* Background Video Loop for Special Note Section */}
      {videoBgUrl && (
        <div className="section-video-bg">
          <video autoPlay loop muted playsInline src={videoBgUrl} />
          <div className="section-video-overlay" />
        </div>
      )}

      {/* Special Notice Header Badge */}
      <div className="special-notice-badge-container">
        <div className="special-notice-badge">
          <Bell size={18} className="bell-icon" />
          <span>{noticeTag || "📢 SPECIAL BIRTHDAY NOTICE"}</span>
          <Sparkles size={16} color="#ffeaa7" />
        </div>
      </div>

      <div className="envelope-main-container">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            /* SEALED ENVELOPE VIEW */
            <motion.div
              key="sealed-envelope"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.05, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="envelope-wrapper"
              onClick={handleOpenEnvelope}
            >
              {/* Floating Sparkle Particles around Envelope */}
              <motion.div
                animate={{ y: [0, -10, 0], opacity: [0.6, 1, 0.6] }}
                transition={{ repeat: Infinity, duration: 2.5 }}
                className="floating-sparkle left-sparkle"
              >
                <Sparkles size={22} color="#ffeaa7" />
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 3, delay: 0.5 }}
                className="floating-sparkle right-sparkle"
              >
                <Star size={20} color="#ff85a2" fill="#ff85a2" />
              </motion.div>

              <div className={`envelope-3d ${isAnimating ? 'opening' : ''}`}>
                {/* Background Glow */}
                <div className="envelope-glow" />

                {/* Diagonal Gold Silk Ribbon Accent */}
                <div className="envelope-silk-ribbon" />

                {/* Envelope Top Flap */}
                <div className="envelope-flap-top">
                  <div className="flap-triangle" />
                  <div className="flap-gold-edge" />
                </div>

                {/* Envelope Back Body */}
                <div className="envelope-body-back" />

                {/* Envelope Front Pocket Layers */}
                <div className="envelope-pocket">
                  {/* Gold Foil Corner Ornaments */}
                  <div className="corner-ornament top-left-ornament">🌸</div>
                  <div className="corner-ornament top-right-ornament">🌸</div>

                  {/* Decorative Vintage Airmail Stamp */}
                  <div className="envelope-stamp">
                    <div className="postmark-circle">
                      <Heart size={10} fill="#ff4757" color="#ff4757" />
                      <span>EXPRESS</span>
                    </div>
                    <div className="stamp-inner">
                      <Stamp size={18} color="#ff6b81" />
                      <span>AIR MAIL</span>
                    </div>
                  </div>

                  {/* Envelope Address / Notice Details */}
                  <div className="envelope-address">
                    <p className="notice-label">CONFIDENTIAL BIRTHDAY LETTER 🔒</p>
                    <h3 className="recipient-name">For: {recipientName || "Isuri Ayodya"}</h3>
                    <p className="seal-instruction">Tap Gold Wax Seal to Open Letter 💌</p>
                  </div>

                  {/* Enhanced 3D Gold & Wax Seal Trigger */}
                  <motion.div
                    whileHover={{ scale: 1.15, rotate: 6 }}
                    whileTap={{ scale: 0.9 }}
                    className="envelope-wax-seal"
                  >
                    <div className="wax-seal-outer-gold">
                      <div className="wax-seal-inner">
                        <Heart size={24} fill="#ffffff" color="#ffffff" />
                        <span className="seal-text">SEALED</span>
                      </div>
                    </div>
                    <div className="wax-seal-ribbon-tail left-tail" />
                    <div className="wax-seal-ribbon-tail right-tail" />
                  </motion.div>
                </div>
              </div>

              <div className="tap-hint-container">
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="tap-hint-button"
                >
                  <Mail size={18} /> Tap Envelope to Unseal & Open Letter 💌
                </motion.div>
              </div>
            </motion.div>
          ) : (
            /* OPENED LETTER CARD VIEW */
            <motion.div
              key="opened-letter"
              initial={{ y: 50, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 50, opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="glass-card love-letter-card enhanced-letterOpened"
            >
              {/* Gold Ribbon Header Edge */}
              <div className="opened-letter-gold-bar" />

              {/* Unsealed Wax Seal Marker */}
              <div className="unsealed-seal-badge">
                <Unlock size={16} color="#ff6b81" />
                <span>Letter Unsealed & Opened</span>
              </div>

              {/* Letter Header */}
              <div className="letter-header">
                <div className="icon-circle glowing-pink">
                  <Mail size={26} color="#ff6b81" />
                </div>
                <h2>{title}</h2>
                <Sparkles size={22} className="letter-sparkle" />
              </div>

              {/* Letter Body with Typewriter Text */}
              <div className="letter-body">
                <p className="typed-content">
                  {displayedText}
                  <span className="blinking-cursor">|</span>
                </p>
              </div>

              {/* Letter Footer */}
              <div className="letter-footer">
                <div className="signature-box">
                  <Heart size={20} fill="#ff4757" color="#ff4757" />
                  <span>Forever Yours & Always ❤️</span>
                </div>

                <div className="letter-actions">
                  <button onClick={handleSendExtraLove} className="action-btn love-btn">
                    <Send size={16} /> Send Hearts 💖
                  </button>
                  <button onClick={handleReseal} className="action-btn reseal-btn">
                    <RotateCcw size={16} /> Re-Seal Envelope ✉️
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
