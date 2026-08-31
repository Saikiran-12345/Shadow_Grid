import { GameState, Position, TileData, TileType, Enemy } from '../types';
import { LevelData } from '../data/levelData';

export const createInitialState = (): GameState => ({
  status: 'menu',
  level: 1,
  grid: [],
  playerPosition: { x: 0, y: 0 },
  exitPosition: { x: 0, y: 0 },
  enemies: [],
  hasKey: false,
  lives: 5, // Increased starting lives from 3 to 5
  energy: 0,
  score: 0,
  timeRemaining: 300,
  message: 'System Online. Clear the Sector.',
  stepCount: 0
});

// Utility to reveal a radius of tiles around the player
export const revealPlayerRadius = (grid: TileData[][], px: number, py: number) => {
  const height = grid.length;
  const width = grid[0].length;
  for (let y = Math.max(0, py - 1); y <= Math.min(height - 1, py + 1); y++) {
    for (let x = Math.max(0, px - 1); x <= Math.min(width - 1, px + 1); x++) {
      grid[y][x].isRevealed = true;
    }
  }
};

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
  
  // Set start tile
  grid[0][0].type = 'Safe';
  revealPlayerRadius(grid, 0, 0); // Reveal starting surrounding tiles!
  
  // Place Exit
  const exitX = config.width - 1;
  const exitY = config.height - 1;
  grid[exitY][exitX].type = 'Exit';
  grid[exitY][exitX].isRevealed = true;
  
  // Place a Door blocking the exit if level > 1
  if (levelId > 1) {
    grid[exitY - 1][exitX].type = 'Door';
    grid[exitY - 1][exitX].isRevealed = true;
    
    // Place a Key (Always visible on grid map to give players a goal)
    grid[0][config.width - 1].type = 'Key';
    grid[0][config.width - 1].isRevealed = true;
  }
  
  // Place Traps - ensuring a 2-tile safe zone around starting position (0,0)
  let trapsPlaced = 0;
  while (trapsPlaced < config.traps) {
    const tx = Math.floor(Math.random() * config.width);
    const ty = Math.floor(Math.random() * config.height);
    const distToStart = tx + ty;
    if (distToStart > 2 && (tx !== exitX || ty !== exitY) && grid[ty][tx].type === 'Safe') {
      grid[ty][tx].type = 'Trap';
      trapsPlaced++;
    }
  }

  // Place Energy
  let energyPlaced = 0;
  while (energyPlaced < config.energy) {
    const ex = Math.floor(Math.random() * config.width);
    const ey = Math.floor(Math.random() * config.height);
    const distToStart = ex + ey;
    if (distToStart > 2 && (ex !== exitX || ey !== exitY) && grid[ey][ex].type === 'Safe') {
      grid[ey][ex].type = 'Energy';
      energyPlaced++;
    }
  }

  // Place special hazards (Lava, Ice, Portals)
  if (config.width > 6) {
    // Portals
    grid[1][1].type = 'Portal';
    grid[1][1].isRevealed = true;
    grid[exitY - 1][0].type = 'Portal';
    grid[exitY - 1][0].isRevealed = true;

    // Lava (avoid placing close to start)
    grid[Math.min(config.height - 1, 3)][Math.min(config.width - 1, 3)].type = 'Lava';
    grid[Math.min(config.height - 1, 3)][Math.min(config.width - 1, 3)].isRevealed = true;

    // Ice
    grid[Math.min(config.height - 1, 4)][Math.min(config.width - 1, 4)].type = 'Ice';
    grid[Math.min(config.height - 1, 4)][Math.min(config.width - 1, 4)].isRevealed = true;
  }

  // Generate Enemies (fewer, starting further away)
  const enemies: Enemy[] = [];
  const enemyCount = Math.min(3, Math.max(1, Math.floor(levelId / 3))); // Fewer enemies
  for (let i = 0; i < enemyCount; i++) {
    const ex = Math.floor(Math.random() * (config.width - 4)) + 3;
    const ey = Math.floor(Math.random() * (config.height - 4)) + 3;
    enemies.push({
      id: i,
      x: ex,
      y: ey,
      type: i % 2 === 0 ? 'Chaser' : 'Patrol'
    });
  }
  
  return {
    grid,
    playerPosition: { x: 0, y: 0 },
    exitPosition: { x: exitX, y: exitY },
    enemies,
    hasKey: false,
    timeRemaining: config.timeLimit
  };
};

export const movePlayer = (state: GameState, dx: number, dy: number): GameState => {
  if (state.status !== 'playing') return state;
  
  const height = state.grid.length;
  const width = state.grid[0].length;
  
  let nx = state.playerPosition.x + dx;
  let ny = state.playerPosition.y + dy;
  
  if (nx < 0 || nx >= width || ny < 0 || ny >= height) return state; // Boundary check
  
  const newGrid = [...state.grid.map(row => [...row])];
  const targetTile = newGrid[ny][nx];
  
  if (targetTile.type === 'Wall') return state; // Obstacle check
  
  // Door check
  if (targetTile.type === 'Door' && !state.hasKey) {
    return { ...state, message: 'Door is locked! Find the key.' };
  }
  
  // Slide on Ice
  if (targetTile.type === 'Ice') {
    nx += dx;
    ny += dy;
    if (nx < 0 || nx >= width || ny < 0 || ny >= height || newGrid[ny][nx].type === 'Wall') {
      nx -= dx;
      ny -= dy;
    }
  }

  const newState = { ...state, playerPosition: { x: nx, y: ny } };
  
  // Reveal new player radius
  revealPlayerRadius(newGrid, nx, ny);
  newState.grid = newGrid;
  
  const currentTile = newGrid[ny][nx];
  
  if (currentTile.type === 'Trap') {
    newState.lives -= 1;
    currentTile.type = 'Safe'; // Disarm trap
    newState.message = 'Trap hit! -1 Life';
    if (newState.lives <= 0) {
      newState.status = 'gameover';
      newState.message = 'GAME OVER';
    }
  } else if (currentTile.type === 'Lava') {
    newState.lives -= 1;
    newState.message = 'Stepped on Lava! -1 Life';
    if (newState.lives <= 0) {
      newState.status = 'gameover';
    }
  } else if (currentTile.type === 'Energy') {
    newState.energy += 1;
    newState.score += 50;
    
    // Restore health when collecting energy (Max 5)
    if (newState.lives < 5) {
      newState.lives += 1;
      newState.message = 'Energy cell collected! System recovered +1 Life';
    } else {
      newState.message = 'Energy cells collected! +50 pts';
    }
    currentTile.type = 'Safe';
  } else if (currentTile.type === 'Key') {
    newState.hasKey = true;
    currentTile.type = 'Safe';
    newState.message = 'Access key acquired! Exit unlocked.';
  } else if (currentTile.type === 'Door') {
    currentTile.type = 'Safe';
    newState.message = 'Door unlocked. Clear path to exit.';
  } else if (currentTile.type === 'Portal') {
    let px = nx;
    let py = ny;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (newGrid[y][x].type === 'Portal' && (x !== nx || y !== ny)) {
          px = x;
          py = y;
          break;
        }
      }
    }
    newState.playerPosition = { x: px, y: py };
    revealPlayerRadius(newGrid, px, py);
    newState.message = 'Teleported across the shadow dimensions!';
  } else if (currentTile.type === 'Exit') {
    newState.status = 'victory';
    newState.score += 1000 + (newState.timeRemaining * 10);
    newState.message = 'SECTOR SECURED!';
  }
  
  // Check collision with enemies after player moves
  newState.enemies.forEach(enemy => {
    if (enemy.x === newState.playerPosition.x && enemy.y === newState.playerPosition.y) {
      newState.lives -= 1;
      newState.message = 'Shield breach! Enemy contact! -1 Life';
      if (newState.lives <= 0) {
        newState.status = 'gameover';
      }
    }
  });

  return newState;
};

// Turn-based enemy movement
export const updateEnemies = (state: GameState): GameState => {
  if (state.status !== 'playing') return state;
  
  const height = state.grid.length;
  const width = state.grid[0].length;
  
  const newEnemies = state.enemies.map(enemy => {
    let ex = enemy.x;
    let y_pos = enemy.y;
    
    if (enemy.type === 'Chaser') {
      const dx = Math.sign(state.playerPosition.x - ex);
      const dy = Math.sign(state.playerPosition.y - y_pos);
      
      // Chaser only moves on one axis per turn (horizontal or vertical)
      if (Math.abs(state.playerPosition.x - ex) > Math.abs(state.playerPosition.y - y_pos)) {
        if (ex + dx >= 0 && ex + dx < width && state.grid[y_pos][ex + dx].type !== 'Wall') {
          ex += dx;
        } else if (y_pos + dy >= 0 && y_pos + dy < height && state.grid[y_pos + dy][ex].type !== 'Wall') {
          y_pos += dy;
        }
      } else {
        if (y_pos + dy >= 0 && y_pos + dy < height && state.grid[y_pos + dy][ex].type !== 'Wall') {
          y_pos += dy;
        } else if (ex + dx >= 0 && ex + dx < width && state.grid[y_pos][ex + dx].type !== 'Wall') {
          ex += dx;
        }
      }
    } else {
      // Patrol (moves randomly)
      const directions = [{x: 0, y: -1}, {x: 0, y: 1}, {x: -1, y: 0}, {x: 1, y: 0}];
      const dir = directions[Math.floor(Math.random() * directions.length)];
      if (ex + dir.x >= 0 && ex + dir.x < width && y_pos + dir.y >= 0 && y_pos + dir.y < height && state.grid[y_pos + dir.y][ex + dir.x].type !== 'Wall') {
        ex += dir.x;
        y_pos += dir.y;
      }
    }
    
    return { ...enemy, x: ex, y: y_pos };
  });
  
  const newState = { ...state, enemies: newEnemies };
  
  // Re-check collision after enemy movement
  newEnemies.forEach(enemy => {
    if (enemy.x === newState.playerPosition.x && enemy.y === newState.playerPosition.y) {
      newState.lives -= 1;
      newState.message = 'Shield breach! Enemy contact! -1 Life';
      if (newState.lives <= 0) {
        newState.status = 'gameover';
      }
    }
  });
  
  return newState;
};
