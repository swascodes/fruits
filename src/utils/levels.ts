const LEVEL_THRESHOLD = 100;
const BASE_DURATION = 3500; // ms at Level 1
const SPEED_MULTIPLIER = 0.88; // 12% faster each level
const MIN_DURATION = 1200; // hard floor — always humanly playable
const MAX_SPEED_LEVEL = 10;

export function getLevel(score: number): number {
  return Math.floor(score / LEVEL_THRESHOLD) + 1;
}

export function getApproachDuration(level: number): number {
  const effectiveLevel = Math.min(level, MAX_SPEED_LEVEL);
  const duration = BASE_DURATION * Math.pow(SPEED_MULTIPLIER, effectiveLevel - 1);
  return Math.max(duration, MIN_DURATION);
}

export function getLevelThreshold(): number {
  return LEVEL_THRESHOLD;
}
