import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FloatingScoreData } from '../types';

interface FloatingScoreProps {
  scores: FloatingScoreData[];
}

const FloatingScore: React.FC<FloatingScoreProps> = ({ scores }) => {
  return (
    <AnimatePresence>
      {scores.map((s) => (
        <motion.div
          key={s.id}
          className="absolute pointer-events-none z-40 pixel-font"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            fontSize: s.points > 0 ? '1.5rem' : '1.2rem',
            color: s.points > 0 ? '#66bb6a' : '#ef5350',
            textShadow: s.points > 0
              ? '2px 2px 0 #1b5e20'
              : '2px 2px 0 #b71c1c',
          }}
          initial={{ opacity: 1, y: 0, scale: 1.3 }}
          animate={{ opacity: 0, y: -60, scale: 0.8 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          {s.points > 0 ? `+${s.points}` : s.points}
        </motion.div>
      ))}
    </AnimatePresence>
  );
};

export default FloatingScore;
