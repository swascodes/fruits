export type GamePhase = 'menu' | 'countdown' | 'playing' | 'gameover';

export type FruitKind = 'apple' | 'banana' | 'mango' | 'orange' | 'pear' | 'strawberry';

export type FruitState = 'fresh' | 'rotten';

export interface FruitDefinition {
  kind: FruitKind;
  name: string;
}

export interface ActiveFruit {
  kind: FruitKind;
  state: FruitState;
  id: number;
}

export type SortChoice = 'rotten' | 'fresh';

export interface SortResult {
  correct: boolean;
  choice: SortChoice;
  fruit: ActiveFruit;
  points: number;
}

export interface GameStats {
  totalFruits: number;
  correctAnswers: number;
  wrongAnswers: number;
}

export interface FloatingScoreData {
  id: number;
  points: number;
  x: number;
  y: number;
}

export interface ParticleData {
  id: number;
  x: number;
  y: number;
  color: string;
}
