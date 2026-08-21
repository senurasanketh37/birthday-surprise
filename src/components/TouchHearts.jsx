import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TouchHearts() {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const handleTouchOrClick = (e) => {
      const x = e.clientX || (e.touches && e.touches[0] ? e.touches[0].clientX : window.innerWidth / 2);
      const y = e.clientY || (e.touches && e.touches[0] ? e.touches[0].clientY : window.innerHeight / 2);

      const newHeart = {
        id: Date.now() + '-' + Math.random(),
        x,
        y,
        size: 16 + Math.random() * 16,
        emoji: ['💖', '💕', '✨', '🌸', '❤️', '💌'][Math.floor(Math.random() * 6)],
        dx: (Math.random() - 0.5) * 60,
        dy: -60 - Math.random() * 60,
        rotate: (Math.random() - 0.5) * 40
      };

      setHearts((prev) => [...prev.slice(-15), newHeart]);

      setTimeout(() => {
        setHearts((prev) => prev.filter((h) => h.id !== newHeart.id));
      }, 1200);
    };

    window.addEventListener('pointerdown', handleTouchOrClick);
    return () => window.removeEventListener('pointerdown', handleTouchOrClick);
  }, []);

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9999, overflow: 'hidden' }}>
      <AnimatePresence>
        {hearts.map((h) => (
          <motion.div
            key={h.id}
            initial={{ left: h.x, top: h.y, opacity: 1, scale: 0.5, rotate: 0 }}
            animate={{
              left: h.x + h.dx,
              top: h.y + h.dy,
              opacity: 0,
              scale: 1.4,
              rotate: h.rotate
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              fontSize: `${h.size}px`,
              userSelect: 'none',
              transform: 'translate(-50%, -50%)'
            }}
          >
            {h.emoji}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
