import { GameState, Position, TileData, TileType } from '../types';
import { LevelData } from '../data/levelData';

export const createInitialState = (): GameState => ({
  status: 'menu',
  level: 1,
  grid: [],
  playerPosition: { x: 0, y: 0 },
  exitPosition: { x: 0, y: 0 },
  lives: 3,
  energy: 0,
  score: 0,
  timeRemaining: 300,
  message: 'Welcome to Shadow Grid'
});

export const generateGrid = (levelId: number): Partial<GameState> => {
  const config = LevelData.find(l => l.id === levelId) || LevelData[0];
  const grid: TileData[][] = [];
  
  for (let y = 0; y < config.height; y++) {
    const row: TileData[] = [];
    for (let x = 0; x < config.width; x++) {
      row.push({ type: 'Safe', isRevealed: false });
    }
    grid.push(row);
  }
  
  // Place Exit
  const exitX = config.width - 1;
  const exitY = config.height - 1;
  grid[exitY][exitX].type = 'Exit';
  
  // Place Traps randomly (simplified)
  let trapsPlaced = 0;
  while (trapsPlaced < config.traps) {
    const tx = Math.floor(Math.random() * config.width);
    const ty = Math.floor(Math.random() * config.height);
    if ((tx !== 0 || ty !== 0) && (tx !== exitX || ty !== exitY) && grid[ty][tx].type === 'Safe') {
      grid[ty][tx].type = 'Trap';
      trapsPlaced++;
    }
  }

  // Place Energy randomly
  let energyPlaced = 0;
  while (energyPlaced < config.energy) {
    const ex = Math.floor(Math.random() * config.width);
    const ey = Math.floor(Math.random() * config.height);
    if ((ex !== 0 || ey !== 0) && (ex !== exitX || ey !== exitY) && grid[ey][ex].type === 'Safe') {
      grid[ey][ex].type = 'Energy';
      energyPlaced++;
    }
  }
  
  grid[0][0].isRevealed = true;
  
  return {
    grid,
    playerPosition: { x: 0, y: 0 },
    exitPosition: { x: exitX, y: exitY },
    timeRemaining: config.timeLimit
  };
};

export const movePlayer = (state: GameState, dx: number, dy: number): GameState => {
  if (state.status !== 'playing') return state;
  
  const height = state.grid.length;
  const width = state.grid[0].length;
  
  const nx = state.playerPosition.x + dx;
  const ny = state.playerPosition.y + dy;
  
  if (nx < 0 || nx >= width || ny < 0 || ny >= height) return state; // Wall collision
  
  const newState = { ...state, playerPosition: { x: nx, y: ny } };
  const newGrid = [...state.grid.map(row => [...row])];
  const targetTile = newGrid[ny][nx];
  
  targetTile.isRevealed = true;
  newState.grid = newGrid;
  
  if (targetTile.type === 'Trap') {
    newState.lives -= 1;
    targetTile.type = 'Safe'; // Disarm trap
    newState.message = 'Trap hit! -1 Life';
    if (newState.lives <= 0) {
      newState.status = 'gameover';
      newState.message = 'GAME OVER';
    }
  } else if (targetTile.type === 'Energy') {
    newState.energy += 1;
    newState.score += 50;
    targetTile.type = 'Safe'; // Collect
    newState.message = 'Energy collected! +50 pts';
  } else if (targetTile.type === 'Exit') {
    newState.status = 'victory';
    newState.score += 1000 + (newState.timeRemaining * 10);
    newState.message = 'LEVEL COMPLETE!';
  }
  
  return newState;
};
