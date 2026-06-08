import React from 'react';
import { motion } from 'framer-motion';
import { SortChoice } from '../types';

interface MobileControlsProps {
  onSort: (choice: SortChoice) => void;
  disabled: boolean;
}

const MobileControls: React.FC<MobileControlsProps> = ({ onSort, disabled }) => {
  return (
    <div className="absolute bottom-0 left-0 right-0 z-30 p-3 flex justify-between gap-3 sm:hidden">
      <motion.button
        id="mobile-rotten-button"
        className="flex-1 pixel-button-mobile bg-red-900/80 border-red-700 text-red-200 active:bg-red-800"
        onTouchStart={(e) => {
          e.preventDefault();
          if (!disabled) onSort('rotten');
        }}
        whileTap={{ scale: 0.92 }}
        disabled={disabled}
        aria-label="Sort to Rotten Basket"
      >
        <span className="pixel-font text-xs">🗑 ROTTEN</span>
      </motion.button>

      <motion.button
        id="mobile-fresh-button"
        className="flex-1 pixel-button-mobile bg-green-900/80 border-green-700 text-green-200 active:bg-green-800"
        onTouchStart={(e) => {
          e.preventDefault();
          if (!disabled) onSort('fresh');
        }}
        whileTap={{ scale: 0.92 }}
        disabled={disabled}
        aria-label="Sort to Fresh Basket"
      >
        <span className="pixel-font text-xs">✅ FRESH</span>
      </motion.button>
    </div>
  );
};

export default MobileControls;
