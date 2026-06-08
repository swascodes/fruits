import React, { useState, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Background from './components/Background';
import StartScreen from './components/StartScreen';
import Countdown from './components/Countdown';
import Fruit from './components/Fruit';
import Basket from './components/Basket';
import HUD from './components/HUD';
import FloatingScore from './components/FloatingScore';
import Particles from './components/Particles';
import LevelUp from './components/LevelUp';
import GameOver from './components/GameOver';
import MobileControls from './components/MobileControls';
import { useGameLoop } from './hooks/useGameLoop';
import { useKeyboard } from './hooks/useKeyboard';
import { getRandomFruit } from './data/fruits';
import { CORRECT_POINTS, WRONG_POINTS, STARTING_SCORE, isGameOver } from './utils/scoring';
import { getLevel, getApproachDuration } from './utils/levels';
import { playCorrect, playWrong, playLevelUp, playGameOver, resumeAudioContext } from './utils/sounds';
import type { GamePhase, ActiveFruit, SortChoice, GameStats, FloatingScoreData, ParticleData } from './types';

const HIGH_SCORE_KEY = 'blockharvest_highscore';

function loadHighScore(): number {
  try {
    const val = localStorage.getItem(HIGH_SCORE_KEY);
    return val ? parseInt(val, 10) || 0 : 0;
  } catch {
    return 0;
  }
}

function saveHighScore(score: number) {
  try {
    localStorage.setItem(HIGH_SCORE_KEY, score.toString());
  } catch {
    // noop
  }
}

let idCounter = 0;
function nextId() {
  return ++idCounter;
}

const App: React.FC = () => {
  // Game phase
  const [phase, setPhase] = useState<GamePhase>('menu');

  // Core state
  const [score, setScore] = useState(STARTING_SCORE);
  const [highScore, setHighScore] = useState(loadHighScore);
  const [level, setLevel] = useState(1);
  const [muted, setMuted] = useState(false);

  // Stats
  const [stats, setStats] = useState<GameStats>({
    totalFruits: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
  });

  // Current fruit
  const [currentFruit, setCurrentFruit] = useState<ActiveFruit | null>(null);
  const [fruitProgress, setFruitProgress] = useState(0);
  const [sortingTo, setSortingTo] = useState<SortChoice | null>(null);
  const [sortResult, setSortResult] = useState<'correct' | 'wrong' | null>(null);

  // Visual effects
  const [floatingScores, setFloatingScores] = useState<FloatingScoreData[]>([]);
  const [particles, setParticles] = useState<ParticleData[]>([]);
  const [basketGlow, setBasketGlow] = useState<{ left: string | null; right: string | null }>({
    left: null,
    right: null,
  });
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [screenShake, setScreenShake] = useState(false);

  // Consecutive wrong tracking for beginner protection
  const consecutiveWrongRef = useRef(0);
  const isSortingRef = useRef(false);
  const mutedRef = useRef(muted);
  mutedRef.current = muted;

  // Spawn a new fruit
  const spawnFruit = useCallback(() => {
    const { kind, state } = getRandomFruit();
    setCurrentFruit({ kind, state, id: nextId() });
    setFruitProgress(0);
    setSortingTo(null);
    setSortResult(null);
    isSortingRef.current = false;
  }, []);

  // Handle start button
  const handleStart = useCallback(() => {
    resumeAudioContext();
    setPhase('countdown');
  }, []);

  // Handle countdown complete
  const handleCountdownComplete = useCallback(() => {
    setScore(STARTING_SCORE);
    setLevel(1);
    setStats({ totalFruits: 0, correctAnswers: 0, wrongAnswers: 0 });
    consecutiveWrongRef.current = 0;
    setFloatingScores([]);
    setParticles([]);
    setBasketGlow({ left: null, right: null });
    setPhase('playing');
    spawnFruit();
  }, [spawnFruit]);

  // Handle sorting
  const handleSort = useCallback(
    (choice: SortChoice) => {
      if (!currentFruit || isSortingRef.current || phase !== 'playing') return;
      isSortingRef.current = true;

      const isCorrect =
        (choice === 'fresh' && currentFruit.state === 'fresh') ||
        (choice === 'rotten' && currentFruit.state === 'rotten');

      const points = isCorrect ? CORRECT_POINTS : WRONG_POINTS;
      const newScore = Math.max(0, score + points);
      const newLevel = getLevel(newScore);

      // Update score
      setScore(newScore);

      // Update stats
      setStats((prev) => ({
        totalFruits: prev.totalFruits + 1,
        correctAnswers: prev.correctAnswers + (isCorrect ? 1 : 0),
        wrongAnswers: prev.wrongAnswers + (isCorrect ? 0 : 1),
      }));

      // Update consecutive wrong
      if (isCorrect) {
        consecutiveWrongRef.current = 0;
      } else {
        consecutiveWrongRef.current++;
      }

      // Sorting animation
      setSortingTo(choice);
      setSortResult(isCorrect ? 'correct' : 'wrong');

      // Floating score
      setFloatingScores((prev) => [
        ...prev.slice(-5), // keep last 5
        { id: nextId(), points, x: 50, y: 40 },
      ]);

      // Basket glow
      if (choice === 'rotten') {
        setBasketGlow({ left: isCorrect ? 'green' : 'red', right: null });
      } else {
        setBasketGlow({ left: null, right: isCorrect ? 'green' : 'red' });
      }

      // Particles on correct
      if (isCorrect) {
        setParticles((prev) => [
          ...prev,
          {
            id: nextId(),
            x: choice === 'rotten' ? 15 : 85,
            y: 75,
            color: '#66bb6a',
          },
        ]);
      }

      // Screen shake on wrong
      if (!isCorrect) {
        setScreenShake(true);
        setTimeout(() => setScreenShake(false), 400);
      }

      // Sound
      if (!mutedRef.current) {
        if (isCorrect) {
          playCorrect();
        } else {
          playWrong();
        }
      }

      // Check level up
      if (newLevel > level) {
        setLevel(newLevel);
        setShowLevelUp(true);
        if (!mutedRef.current) {
          playLevelUp();
        }
      }

      // Update high score
      if (newScore > highScore) {
        setHighScore(newScore);
        saveHighScore(newScore);
      }

      // Check game over after stats update
      const totalFruitsNow = stats.totalFruits + 1;
      const gameOver = isGameOver(newScore, consecutiveWrongRef.current, totalFruitsNow);

      // Wait for sorting animation, then spawn next or game over
      setTimeout(() => {
        setBasketGlow({ left: null, right: null });

        if (gameOver) {
          if (!mutedRef.current) {
            playGameOver();
          }
          setPhase('gameover');
          setCurrentFruit(null);
        } else {
          spawnFruit();
        }
      }, 400);
    },
    [currentFruit, phase, score, level, highScore, stats.totalFruits, spawnFruit]
  );

  // Handle fruit timeout (reached bottom without sorting) — immediate game over
  const handleFruitTimeout = useCallback(() => {
    if (!currentFruit || isSortingRef.current || phase !== 'playing') return;
    isSortingRef.current = true;

    // Count as a missed fruit (wrong answer) in stats
    setStats((prev) => ({
      totalFruits: prev.totalFruits + 1,
      correctAnswers: prev.correctAnswers,
      wrongAnswers: prev.wrongAnswers + 1,
    }));

    // No input = game over immediately
    if (!mutedRef.current) {
      playGameOver();
    }
    setCurrentFruit(null);
    setPhase('gameover');
  }, [currentFruit, phase]);

  // Game loop
  useGameLoop(phase === 'playing' && !showLevelUp, (deltaMs) => {
    if (isSortingRef.current || !currentFruit) return;

    const duration = getApproachDuration(level);
    setFruitProgress((prev) => {
      const next = prev + deltaMs / duration;
      if (next >= 1) {
        // Fruit reached bottom — timeout
        setTimeout(handleFruitTimeout, 0);
        return 1;
      }
      return next;
    });
  });

  // Keyboard controls
  useKeyboard(phase === 'playing' && !isSortingRef.current, handleSort);

  // Handle restart
  const handleRestart = useCallback(() => {
    setPhase('countdown');
  }, []);

  // Handle mute toggle
  const handleToggleMute = useCallback(() => {
    setMuted((m) => !m);
  }, []);

  return (
    <div
      className={`relative w-screen h-screen overflow-hidden select-none ${screenShake ? 'screen-shake' : ''}`}
      style={{ fontFamily: "'Press Start 2P', monospace" }}
    >
      <Background />

      <AnimatePresence mode="wait">
        {phase === 'menu' && (
          <StartScreen key="start" onStart={handleStart} />
        )}
      </AnimatePresence>

      {phase === 'countdown' && (
        <Countdown onComplete={handleCountdownComplete} muted={muted} />
      )}

      {phase === 'playing' && (
        <>
          <HUD
            score={score}
            level={level}
            highScore={highScore}
            muted={muted}
            onToggleMute={handleToggleMute}
          />

          {/* Game area */}
          <div className="absolute inset-0">
            {/* Baskets */}
            <div className="absolute bottom-16 sm:bottom-8 left-0 right-0 flex justify-between items-end px-2 sm:px-4 z-10">
              <Basket side="left" label="🗑 ROTTEN" glowColor={basketGlow.left} />
              <Basket side="right" label="✅ FRESH" glowColor={basketGlow.right} />
            </div>

            {/* Current fruit */}
            {currentFruit && (
              <Fruit
                fruit={currentFruit}
                progress={fruitProgress}
                sortingTo={sortingTo}
                sortResult={sortResult}
              />
            )}

            {/* Floating scores */}
            <FloatingScore scores={floatingScores} />

            {/* Particles */}
            <Particles particles={particles} />

            {/* Level Up overlay */}
            <LevelUp
              level={level}
              show={showLevelUp}
              onDone={() => setShowLevelUp(false)}
            />
          </div>

          {/* Mobile controls */}
          <MobileControls onSort={handleSort} disabled={isSortingRef.current} />
        </>
      )}

      {phase === 'gameover' && (
        <GameOver
          score={score}
          highScore={highScore}
          level={level}
          stats={stats}
          onRestart={handleRestart}
        />
      )}

      {/* Horizon line indicator during gameplay */}
      {phase === 'playing' && (
        <motion.div
          className="absolute left-0 right-0 pointer-events-none z-0"
          style={{
            top: '5%',
            height: 1,
            background: 'rgba(255,255,255,0.08)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        />
      )}
    </div>
  );
};

export default App;
