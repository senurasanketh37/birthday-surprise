import React from 'react';
import { Mail, Image, Heart, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function MobileBottomNav() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSurpriseClick = () => {
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.8 },
      colors: ['#ff4757', '#ff6b81', '#ffeaa7', '#ffffff']
    });
    scrollToSection('celebrate-section');
  };

  return (
    <div className="mobile-bottom-nav">
      <button onClick={() => scrollToSection('letter-section')} className="mobile-nav-btn">
        <Mail size={20} />
        <span>Letter</span>
      </button>

      <button onClick={() => scrollToSection('gallery-section')} className="mobile-nav-btn">
        <Image size={20} />
        <span>Memories</span>
      </button>

      <button onClick={() => scrollToSection('reasons-section')} className="mobile-nav-btn">
        <Heart size={20} />
        <span>Secrets</span>
      </button>

      <button onClick={handleSurpriseClick} className="mobile-nav-btn surprise-nav-btn">
        <Sparkles size={20} color="#ffeaa7" />
        <span>Surprise</span>
      </button>
    </div>
  );
}
