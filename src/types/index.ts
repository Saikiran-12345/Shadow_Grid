export type Position = { x: number, y: number };
export type TileType = 'Safe' | 'Trap' | 'Energy' | 'Exit' | 'Wall';

export interface TileData {
  type: TileType;
  isRevealed: boolean;
  meta?: any;
}

export interface GameState {
  status: 'menu' | 'playing' | 'paused' | 'gameover' | 'victory';
  level: number;
  grid: TileData[][];
  playerPosition: Position;
  exitPosition: Position;
  lives: number;
  energy: number;
  score: number;
  timeRemaining: number;
  message: string;
}
