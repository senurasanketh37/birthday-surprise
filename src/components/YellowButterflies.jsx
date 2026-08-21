import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function YellowButterflies({ butterflies }) {
  return (
    <div className="butterflies-container" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 999, overflow: 'hidden' }}>
      <AnimatePresence>
        {butterflies.map((b) => (
          <motion.div
            key={b.id}
            initial={{
              left: b.x,
              top: b.y,
              opacity: b.opacity || 0.9,
              scale: 0.2,
              rotate: b.startAngle || 0
            }}
            animate={{
              left: b.x + b.dx,
              top: b.y + b.dy,
              opacity: [0.9, 1, 1, 0],
              scale: [0.4, b.sizeScale, b.sizeScale * 0.9, 0.2],
              rotate: [b.startAngle || 0, b.startAngle + b.rotDirection * 30, b.startAngle + b.rotDirection * 60]
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: b.duration,
              ease: 'easeOut'
            }}
            style={{ position: 'absolute' }}
          >
            <div className="fluttering-butterfly">
              <svg width="42" height="42" viewBox="0 0 60 60" className="yellow-butterfly-svg">
                <defs>
                  <linearGradient id={`yellowGrad-${b.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fff200" />
                    <stop offset="50%" stopColor="#ffb142" />
                    <stop offset="100%" stopColor="#ff5252" />
                  </linearGradient>
                  <filter id={`glow-${b.id}`} x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="1.5" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Left Wing */}
                <g className="wing left-wing">
                  <path
                    d="M 30,30 C 15,5 0,15 5,35 C 10,48 25,40 30,30 Z"
                    fill={`url(#yellowGrad-${b.id})`}
                    stroke="#ffda79"
                    strokeWidth="1"
                    filter={`url(#glow-${b.id})`}
                  />
                  <path d="M 30,30 C 20,15 10,22 12,32 Z" fill="#d1ccc0" opacity="0.4" />
                </g>

                {/* Right Wing */}
                <g className="wing right-wing">
                  <path
                    d="M 30,30 C 45,5 60,15 55,35 C 50,48 35,40 30,30 Z"
                    fill={`url(#yellowGrad-${b.id})`}
                    stroke="#ffda79"
                    strokeWidth="1"
                    filter={`url(#glow-${b.id})`}
                  />
                  <path d="M 30,30 C 40,15 50,22 48,32 Z" fill="#d1ccc0" opacity="0.4" />
                </g>

                {/* Butterfly Body */}
                <ellipse cx="30" cy="30" rx="2" ry="12" fill="#2d3436" />
                {/* Antennae */}
                <path d="M 30,20 C 28,14 22,10 20,12" stroke="#2d3436" strokeWidth="1.2" fill="none" />
                <path d="M 30,20 C 32,14 38,10 40,12" stroke="#2d3436" strokeWidth="1.2" fill="none" />
              </svg>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
