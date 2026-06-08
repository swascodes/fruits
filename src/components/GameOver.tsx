import React from 'react';
import { motion } from 'framer-motion';
import { GameStats } from '../types';
import { calculateAccuracy } from '../utils/scoring';

interface GameOverProps {
  score: number;
  highScore: number;
  level: number;
  stats: GameStats;
  onRestart: () => void;
}

const GameOver: React.FC<GameOverProps> = ({ score, highScore, level, stats, onRestart }) => {
  const accuracy = calculateAccuracy(stats.correctAnswers, stats.totalFruits);
  const isNewHighScore = score >= highScore && score > 0;

  const statLines = [
    { label: 'FINAL SCORE', value: score.toString(), color: 'text-yellow-300' },
    { label: 'HIGHEST SCORE', value: highScore.toString(), color: 'text-yellow-100' },
    { label: 'LEVEL REACHED', value: level.toString(), color: 'text-green-300' },
    { label: 'FRUITS SORTED', value: stats.totalFruits.toString(), color: 'text-blue-300' },
    { label: 'CORRECT', value: stats.correctAnswers.toString(), color: 'text-green-400' },
    { label: 'WRONG', value: stats.wrongAnswers.toString(), color: 'text-red-400' },
    { label: 'ACCURACY', value: `${accuracy}%`, color: 'text-purple-300' },
  ];

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center z-40 bg-black/75 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        className="pixel-panel max-w-md w-full text-center p-6 sm:p-8"
        initial={{ scale: 0.8, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5, type: 'spring' }}
      >
        <motion.h2
          className="pixel-font text-2xl sm:text-3xl text-red-400 mb-1"
          style={{ textShadow: '3px 3px 0 #b71c1c' }}
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: 'spring' }}
        >
          GAME OVER
        </motion.h2>

        {isNewHighScore && (
          <motion.div
            className="pixel-font text-xs text-yellow-300 mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.5, 1] }}
            transition={{ delay: 0.8, duration: 1.5, repeat: Infinity }}
          >
            ★ NEW HIGH SCORE! ★
          </motion.div>
        )}

        <div className="space-y-2 my-6">
          {statLines.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="flex justify-between items-center pixel-panel-inner px-3 py-2"
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.6 + i * 0.1 }}
            >
              <span className="pixel-font text-[8px] sm:text-[10px] text-gray-400">
                {stat.label}
              </span>
              <span className={`pixel-font text-xs sm:text-sm ${stat.color}`}>
                {stat.value}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.button
          id="play-again-button"
          className="pixel-button pixel-font text-xs sm:text-sm px-8 py-3 w-full sm:w-auto"
          onClick={onRestart}
          whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(76, 175, 80, 0.5)' }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          aria-label="Play Again"
        >
          ▶ PLAY AGAIN
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default GameOver;
