import React from 'react';

export default function GiftBoxSvg({ isOpen, size = 60 }) {
  return (
    <div className={`gift-box-svg-wrapper ${isOpen ? 'box-is-open' : ''}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        className="beautiful-gift-svg"
      >
        <defs>
          {/* Box Body Gradient */}
          <linearGradient id="boxBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff4757" />
            <stop offset="50%" stopColor="#ff6b81" />
            <stop offset="100%" stopColor="#c0392b" />
          </linearGradient>

          {/* Lid Gradient */}
          <linearGradient id="boxLidGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff6b81" />
            <stop offset="50%" stopColor="#ff4757" />
            <stop offset="100%" stopColor="#d63031" />
          </linearGradient>

          {/* Gold Ribbon Gradient */}
          <linearGradient id="goldRibbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffeaa7" />
            <stop offset="50%" stopColor="#fdcb6e" />
            <stop offset="100%" stopColor="#e1b12c" />
          </linearGradient>

          {/* Glow Filter */}
          <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Shadow underneath */}
        <ellipse cx="50" cy="90" rx="35" ry="6" fill="#000000" opacity="0.3" />

        {/* Main Box Base Container */}
        <g className="gift-base-group">
          {/* Box Front Face */}
          <rect x="18" y="42" width="64" height="44" rx="8" fill="url(#boxBodyGrad)" stroke="#ff85a2" strokeWidth="1.5" />

          {/* Vertical Gold Ribbon */}
          <rect x="44" y="42" width="12" height="44" fill="url(#goldRibbonGrad)" />

          {/* Horizontal Gold Ribbon */}
          <rect x="18" y="60" width="64" height="10" fill="url(#goldRibbonGrad)" />

          {/* Heart Accent on Ribbon */}
          <path
            d="M 50,68 C 47,63 41,63 41,67 C 41,71 50,75 50,75 C 50,75 59,71 59,67 C 59,63 53,63 50,68 Z"
            fill="#ff4757"
            stroke="#ffffff"
            strokeWidth="0.8"
          />
        </g>

        {/* Lid & Bow Group (Animates Upwards on Open) */}
        <g className="gift-lid-group">
          {/* Lid Rectangle */}
          <rect x="14" y="32" width="72" height="14" rx="5" fill="url(#boxLidGrad)" stroke="#ffeaa7" strokeWidth="1.2" />
          <rect x="43" y="32" width="14" height="14" fill="url(#goldRibbonGrad)" />

          {/* Bow Loops Left */}
          <path
            d="M 50,30 C 40,12 22,18 36,31 Z"
            fill="url(#goldRibbonGrad)"
            stroke="#e1b12c"
            strokeWidth="1"
            filter="url(#goldGlow)"
          />
          {/* Bow Loops Right */}
          <path
            d="M 50,30 C 60,12 78,18 64,31 Z"
            fill="url(#goldRibbonGrad)"
            stroke="#e1b12c"
            strokeWidth="1"
            filter="url(#goldGlow)"
          />

          {/* Bow Center Knot */}
          <circle cx="50" cy="30" r="5" fill="#ffeaa7" stroke="#e1b12c" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}
