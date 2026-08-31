export type Position = { x: number, y: number };
export type TileType = 'Safe' | 'Trap' | 'Energy' | 'Exit' | 'Wall' | 'Ice' | 'Lava' | 'Portal' | 'Chest' | 'Key' | 'Door' | 'Mud' | 'Spike';

export interface TileData {
  type: TileType;
  isRevealed: boolean;
  meta?: any;
}

export interface Enemy {
  id: number;
  x: number;
  y: number;
  type: 'Patrol' | 'Chaser';
}

export interface GameState {
  status: 'menu' | 'playing' | 'paused' | 'gameover' | 'victory';
  level: number;
  grid: TileData[][];
  playerPosition: Position;
  exitPosition: Position;
  enemies: Enemy[];
  hasKey: boolean;
  lives: number;
  energy: number;
  score: number;
  timeRemaining: number;
  message: string;
  stepCount: number;
}
