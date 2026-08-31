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
  
  // Set start tile
  grid[0][0].type = 'Safe';
  grid[0][0].isRevealed = true;
  
  // Place Exit
  const exitX = config.width - 1;
  const exitY = config.height - 1;
  grid[exitY][exitX].type = 'Exit';
  grid[exitY][exitX].isRevealed = true; // Always show Exit so they know where to go!
  
  // Place a Door blocking the exit if level > 1
  if (levelId > 1) {
    grid[exitY - 1][exitX].type = 'Door';
    grid[exitY - 1][exitX].isRevealed = true;
    
    // Place a Key
    grid[0][config.width - 1].type = 'Key';
    grid[0][config.width - 1].isRevealed = true;
  }
  
  // Place Traps
  let trapsPlaced = 0;
  while (trapsPlaced < config.traps) {
    const tx = Math.floor(Math.random() * config.width);
    const ty = Math.floor(Math.random() * config.height);
    if ((tx !== 0 || ty !== 0) && (tx !== exitX || ty !== exitY) && grid[ty][tx].type === 'Safe') {
      grid[ty][tx].type = 'Trap';
      trapsPlaced++;
    }
  }

  // Place Energy
  let energyPlaced = 0;
  while (energyPlaced < config.energy) {
    const ex = Math.floor(Math.random() * config.width);
    const ey = Math.floor(Math.random() * config.height);
    if ((ex !== 0 || ey !== 0) && (ex !== exitX || ey !== exitY) && grid[ey][ex].type === 'Safe') {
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

    // Lava
    grid[2][2].type = 'Lava';
    grid[2][2].isRevealed = true;

    // Ice
    grid[3][3].type = 'Ice';
    grid[3][3].isRevealed = true;
  }

  // Generate Enemies
  const enemies: Enemy[] = [];
  const enemyCount = Math.min(5, Math.max(1, Math.floor(levelId / 2)));
  for (let i = 0; i < enemyCount; i++) {
    // Put enemies in random but non-start locations
    const ex = Math.floor(Math.random() * (config.width - 3)) + 2;
    const ey = Math.floor(Math.random() * (config.height - 3)) + 2;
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
  
  if (targetTile.type === 'Wall') return state; // Obstacle wall
  
  // Door check
  if (targetTile.type === 'Door' && !state.hasKey) {
    return { ...state, message: 'Door is locked! You need to find the KEY first.' };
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
  const currentTile = newGrid[ny][nx];
  currentTile.isRevealed = true;
  newState.grid = newGrid;
  
  if (currentTile.type === 'Trap') {
    newState.lives -= 1;
    currentTile.type = 'Safe'; // Disarm
    newState.message = 'Trap triggered! -1 Life';
    if (newState.lives <= 0) {
      newState.status = 'gameover';
      newState.message = 'SYSTEM CRITICAL: GAME OVER';
    }
  } else if (currentTile.type === 'Lava') {
    newState.lives -= 1;
    newState.message = 'Stepped on Lava! Burn damage. -1 Life';
    if (newState.lives <= 0) {
      newState.status = 'gameover';
    }
  } else if (currentTile.type === 'Energy') {
    newState.energy += 1;
    newState.score += 50;
    currentTile.type = 'Safe';
    newState.message = 'Energy cells collected! +50';
  } else if (currentTile.type === 'Key') {
    newState.hasKey = true;
    currentTile.type = 'Safe';
    newState.message = 'Access Key acquired! Unlock the exit door.';
  } else if (currentTile.type === 'Door') {
    currentTile.type = 'Safe'; // Door unlocked
    newState.message = 'Door unlocked. Path to exit is clear.';
  } else if (currentTile.type === 'Portal') {
    // Find the other portal on the grid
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
    newGrid[py][px].isRevealed = true;
    newState.message = 'Teleported through the void grid!';
  } else if (currentTile.type === 'Exit') {
    newState.status = 'victory';
    newState.score += 1000 + (newState.timeRemaining * 10);
    newState.message = 'SECTOR SECURED! Proceed to next level.';
  }
  
  // After moving, check if collided with any enemy
  newState.enemies.forEach(enemy => {
    if (enemy.x === newState.playerPosition.x && enemy.y === newState.playerPosition.y) {
      newState.lives -= 1;
      newState.message = 'Alert! Collided with a moving hazard! -1 Life';
      if (newState.lives <= 0) {
        newState.status = 'gameover';
      }
    }
  });

  return newState;
};

// Enemy behavior
export const updateEnemies = (state: GameState): GameState => {
  if (state.status !== 'playing') return state;
  
  const height = state.grid.length;
  const width = state.grid[0].length;
  
  const newEnemies = state.enemies.map(enemy => {
    let ex = enemy.x;
    let y_pos = enemy.y;
    
    if (enemy.type === 'Chaser') {
      // Direct path finding (chase player)
      const dx = Math.sign(state.playerPosition.x - ex);
      const dy = Math.sign(state.playerPosition.y - y_pos);
      
      // Try to move on the axis that brings it closer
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
      // Patrol: random movement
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
      newState.message = 'Alert! Caught by a moving hazard! -1 Life';
      if (newState.lives <= 0) {
        newState.status = 'gameover';
      }
    }
  });
  
  return newState;
};
