import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Stars } from 'lucide-react';

export default function BirthdayHeader({ name, subtitle }) {
  return (
    <div className="header-container">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="badge-glow"
      >
        <Stars size={18} /> Happy Birthday My Love <Heart size={16} fill="#ff4757" color="#ff4757" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="main-birthday-title"
      >
        Happy Birthday, <br />
        <span className="hero-name-gradient">{name}</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="hero-subtitle"
      >
        {subtitle}
      </motion.p>
    </div>
  );
}
