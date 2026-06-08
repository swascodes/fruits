import React from 'react';
import { motion } from 'framer-motion';
import { ActiveFruit, SortChoice } from '../types';
import { getFruitSvg } from '../data/fruits';

interface FruitProps {
  fruit: ActiveFruit;
  progress: number; // 0 (far) to 1 (close)
  sortingTo: SortChoice | null;
  sortResult: 'correct' | 'wrong' | null;
}

const Fruit: React.FC<FruitProps> = ({ fruit, progress, sortingTo, sortResult }) => {
  // Pseudo-3D approach: fruit starts tiny at horizon, grows as it approaches
  const scale = 0.15 + progress * 0.85;
  const yPos = 5 + progress * 55; // percentage from top: 5% → 60%
  const opacity = 0.3 + progress * 0.7;
  const shadowScale = progress * 20;
  const fruitSize = 60 + progress * 60; // 60px → 120px

  if (sortingTo) {
    // Animate fruit flying into basket
    const targetX = sortingTo === 'rotten' ? '-40vw' : '40vw';
    const targetY = '30vh';

    return (
      <motion.div
        className="absolute left-1/2 flex flex-col items-center pointer-events-none"
        style={{
          top: `${yPos}%`,
          zIndex: 20,
        }}
        initial={{
          x: '-50%',
          scale,
          opacity: 1,
        }}
        animate={{
          x: targetX,
          y: targetY,
          scale: 0.3,
          opacity: 0,
          rotate: sortingTo === 'rotten' ? -45 : 45,
        }}
        transition={{ duration: 0.35, ease: 'easeIn' }}
      >
        <div
          style={{ width: fruitSize, height: fruitSize }}
          className={sortResult === 'correct' ? 'fruit-correct-glow' : sortResult === 'wrong' ? 'fruit-wrong-glow' : ''}
        >
          {getFruitSvg(fruit.kind, fruit.state)}
        </div>
      </motion.div>
    );
  }

  return (
    <div
      className="absolute left-1/2 flex flex-col items-center pointer-events-none"
      style={{
        top: `${yPos}%`,
        transform: `translateX(-50%) scale(${scale})`,
        opacity,
        transition: 'none',
        zIndex: 20,
        willChange: 'transform, opacity',
      }}
    >
      {/* Fruit */}
      <div style={{ width: fruitSize, height: fruitSize }}>
        {getFruitSvg(fruit.kind, fruit.state)}
      </div>

      {/* Shadow beneath fruit */}
      <div
        className="mt-1 rounded-full"
        style={{
          width: shadowScale * 3,
          height: shadowScale * 0.6,
          background: 'rgba(0,0,0,0.2)',
          filter: `blur(${Math.max(2, shadowScale * 0.3)}px)`,
        }}
      />


    </div>
  );
};

export default Fruit;
