import React from 'react';
import { motion } from 'framer-motion';

interface BasketProps {
  side: 'left' | 'right';
  label: string;
  glowColor: string | null; // 'green' | 'red' | null
}

const BasketSvg: React.FC = () => (
  <svg viewBox="0 0 48 36" width="100%" height="100%" style={{ imageRendering: 'pixelated' }}>
    {/* Basket rim */}
    <rect x="4" y="0" width="40" height="4" fill="#a1887f" />
    <rect x="2" y="4" width="44" height="4" fill="#8d6e63" />
    {/* Basket body - woven pattern */}
    <rect x="6" y="8" width="36" height="4" fill="#6d4c41" />
    <rect x="8" y="12" width="32" height="4" fill="#8d6e63" />
    <rect x="6" y="12" width="4" height="4" fill="#5d4037" />
    <rect x="34" y="12" width="4" height="4" fill="#5d4037" />
    <rect x="10" y="16" width="28" height="4" fill="#6d4c41" />
    <rect x="8" y="16" width="4" height="4" fill="#5d4037" />
    <rect x="32" y="16" width="4" height="4" fill="#5d4037" />
    <rect x="12" y="20" width="24" height="4" fill="#8d6e63" />
    <rect x="10" y="20" width="4" height="4" fill="#5d4037" />
    <rect x="30" y="20" width="4" height="4" fill="#5d4037" />
    <rect x="14" y="24" width="20" height="4" fill="#6d4c41" />
    {/* Bottom */}
    <rect x="16" y="28" width="16" height="4" fill="#5d4037" />
  </svg>
);

const Basket: React.FC<BasketProps> = ({ side, label, glowColor }) => {
  return (
    <motion.div
      className={`flex flex-col items-center ${side === 'left' ? 'ml-2 sm:ml-8' : 'mr-2 sm:mr-8'}`}
      animate={
        glowColor === 'red'
          ? { x: [0, -4, 4, -4, 4, 0] }
          : {}
      }
      transition={{ duration: 0.4 }}
    >
      <div
        className="relative"
        style={{ width: 80, height: 60 }}
      >
        {/* Glow effect */}
        {glowColor && (
          <motion.div
            className="absolute inset-0 rounded-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.6, 0] }}
            transition={{ duration: 0.5 }}
            style={{
              background: glowColor === 'green'
                ? 'rgba(76, 175, 80, 0.5)'
                : 'rgba(244, 67, 54, 0.5)',
              filter: 'blur(12px)',
              zIndex: -1,
            }}
          />
        )}
        <BasketSvg />
      </div>
      <div
        className="pixel-font text-[8px] sm:text-[10px] mt-1 px-2 py-1 rounded"
        style={{
          background: side === 'left' ? 'rgba(211, 47, 47, 0.7)' : 'rgba(76, 175, 80, 0.7)',
          color: 'white',
        }}
      >
        {label}
      </div>
    </motion.div>
  );
};

export default Basket;
