import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { playCountdownBeep, playCountdownGo } from '../utils/sounds';

interface CountdownProps {
  onComplete: () => void;
  muted: boolean;
}

const STEPS = ['3', '2', '1', 'GO!'];

const Countdown: React.FC<CountdownProps> = ({ onComplete, muted }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step >= STEPS.length) {
      onComplete();
      return;
    }

    if (!muted) {
      if (STEPS[step] === 'GO!') {
        playCountdownGo();
      } else {
        playCountdownBeep();
      }
    }

    const timer = setTimeout(() => {
      setStep((s) => s + 1);
    }, step === STEPS.length - 1 ? 800 : 1000);

    return () => clearTimeout(timer);
  }, [step, onComplete, muted]);

  return (
    <div className="absolute inset-0 flex items-center justify-center z-30 bg-black/60">
      <AnimatePresence mode="wait">
        {step < STEPS.length && (
          <motion.div
            key={STEPS[step]}
            className="pixel-font text-center"
            style={{
              fontSize: STEPS[step] === 'GO!' ? '4rem' : '6rem',
              color: STEPS[step] === 'GO!' ? '#66bb6a' : '#fdd835',
              textShadow: '4px 4px 0 rgba(0,0,0,0.5)',
            }}
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 2, opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            {STEPS[step]}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Countdown;
