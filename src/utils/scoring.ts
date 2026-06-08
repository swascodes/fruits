export const CORRECT_POINTS = 10;
export const WRONG_POINTS = -5;
export const STARTING_SCORE = 20;
export const LEVEL_THRESHOLD = 100;
export const MAX_CONSECUTIVE_WRONG_EARLY = 3;

export function isGameOver(
  score: number,
  consecutiveWrong: number,
  totalFruits: number
): boolean {
  if (score <= 0) return true;
  // Beginner protection: 3 consecutive wrong at start
  if (totalFruits <= MAX_CONSECUTIVE_WRONG_EARLY && consecutiveWrong >= MAX_CONSECUTIVE_WRONG_EARLY) {
    return true;
  }
  return false;
}

export function calculateAccuracy(correct: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((correct / total) * 100);
}
