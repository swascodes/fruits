import React from 'react';
import { motion } from 'framer-motion';

interface StartScreenProps {
  onStart: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center z-10 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Title panel */}
      <motion.div
        className="pixel-panel max-w-lg w-full text-center p-6 sm:p-8"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6, type: 'spring' }}
      >
        <h1
          className="pixel-font text-lg sm:text-2xl md:text-3xl text-yellow-300 mb-2 leading-relaxed"
          style={{ textShadow: '3px 3px 0 #5d4037, -1px -1px 0 #795548' }}
        >
          BLOCKHARVEST
        </h1>
        <p
          className="pixel-font text-xs sm:text-sm text-green-300 mb-6"
          style={{ textShadow: '2px 2px 0 #1b5e20' }}
        >
          FRUIT SORTER
        </p>

        <motion.div
          className="pixel-panel-inner p-4 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="pixel-font text-[10px] sm:text-xs text-gray-200 mb-4 leading-relaxed">
            Sort fresh and rotten fruits into the correct baskets.
          </p>

          <div className="flex justify-around mb-2">
            <div className="text-center">
              <span className="pixel-font text-[10px] sm:text-xs text-red-400">⬅ ROTTEN</span>
              <div className="pixel-font text-[8px] text-gray-400 mt-1">Left Arrow</div>
            </div>
            <div className="text-center">
              <span className="pixel-font text-[10px] sm:text-xs text-green-400">FRESH ➡</span>
              <div className="pixel-font text-[8px] text-gray-400 mt-1">Right Arrow</div>
            </div>
          </div>
        </motion.div>

        <motion.button
          id="start-game-button"
          className="pixel-button pixel-font text-xs sm:text-sm px-8 py-3 w-full sm:w-auto"
          onClick={onStart}
          whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(76, 175, 80, 0.5)' }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          aria-label="Start Game"
        >
          ▶ START GAME
        </motion.button>
      </motion.div>

      {/* Floating pixel decorations */}
      {['🍎', '🍌', '🍊', '🍐', '🍓', '🥭'].map((emoji, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl sm:text-3xl pointer-events-none"
          style={{
            top: `${15 + (i % 3) * 25}%`,
            left: `${5 + i * 15}%`,
            filter: 'drop-shadow(2px 2px 2px rgba(0,0,0,0.3))',
          }}
          animate={{
            y: [0, -12, 0],
            rotate: [0, i % 2 === 0 ? 8 : -8, 0],
          }}
          transition={{
            duration: 2.5 + i * 0.3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {emoji}
        </motion.div>
      ))}
    </motion.div>
  );
};

export default StartScreen;
