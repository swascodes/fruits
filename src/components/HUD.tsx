import React from 'react';
import { motion } from 'framer-motion';

interface HUDProps {
  score: number;
  level: number;
  highScore: number;
  muted: boolean;
  onToggleMute: () => void;
}

const HUD: React.FC<HUDProps> = ({ score, level, highScore, muted, onToggleMute }) => {
  return (
    <div className="absolute top-0 left-0 right-0 z-30 p-2 sm:p-3 flex justify-between items-start pointer-events-none">
      {/* Score & Level */}
      <div className="pixel-panel-hud p-2 sm:p-3 pointer-events-auto">
        <motion.div
          key={score}
          className="pixel-font text-[10px] sm:text-xs text-yellow-300 mb-1"
          initial={{ scale: 1.3 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.2 }}
        >
          SCORE: {score}
        </motion.div>
        <motion.div
          key={`level-${level}`}
          className="pixel-font text-[8px] sm:text-[10px] text-green-300"
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.2 }}
        >
          LEVEL: {level}
        </motion.div>
      </div>

      {/* High Score & Mute */}
      <div className="flex items-start gap-2 pointer-events-auto">
        <div className="pixel-panel-hud p-2 sm:p-3">
          <div className="pixel-font text-[8px] sm:text-[10px] text-gray-300">
            HI: {highScore}
          </div>
        </div>
        <button
          id="mute-toggle"
          onClick={onToggleMute}
          className="pixel-panel-hud p-2 sm:p-3 cursor-pointer hover:bg-white/10 transition-colors"
          aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
        >
          <span className="text-base sm:text-lg">{muted ? '🔇' : '🔊'}</span>
        </button>
      </div>
    </div>
  );
};

export default HUD;
