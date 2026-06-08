import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LevelUpProps {
  level: number;
  show: boolean;
  onDone: () => void;
}

const LevelUp: React.FC<LevelUpProps> = ({ level, show, onDone }) => {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(onDone, 1500);
      return () => clearTimeout(timer);
    }
  }, [show, onDone]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center z-40 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Flash overlay */}
          <motion.div
            className="absolute inset-0"
            style={{ background: 'rgba(255, 235, 59, 0.15)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 0.6 }}
          />

          <div className="text-center">
            <motion.div
              className="pixel-font text-3xl sm:text-5xl text-yellow-300 mb-2"
              style={{ textShadow: '4px 4px 0 #e65100, -2px -2px 0 #ff8f00' }}
              initial={{ scale: 0.2, opacity: 0, rotate: -10 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 1.5, opacity: 0 }}
              transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
            >
              LEVEL UP!
            </motion.div>
            <motion.div
              className="pixel-font text-xl sm:text-2xl text-white"
              style={{ textShadow: '2px 2px 0 rgba(0,0,0,0.5)' }}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.3 }}
            >
              Level {level}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LevelUp;
