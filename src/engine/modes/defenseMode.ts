import { GameState } from '../../types';

export interface DefenseConfig {
  id: string;
  name: string;
  description: string;
  timeLimit: number | null;
  startingLives: number;
  energyMultiplier: number;
  trapDensity: number;
  modifiers: string[];
}

export const DefenseRuleset: DefenseConfig = {
  id: 'defense',
  name: 'Defense',
  description: 'Official ruleset for Defense mode.',
  timeLimit: 300,
  startingLives: 3,
  energyMultiplier: 1.0,
  trapDensity: 0.15,
  modifiers: ['standard']
};

export const validateDefenseWinCondition = (state: GameState): boolean => {
  return state.playerPosition.x === state.exitPosition.x && 
         state.playerPosition.y === state.exitPosition.y;
};

export const calculateDefenseScore = (state: GameState): number => {
  let baseScore = state.energy * 100;
  baseScore += state.lives * 500;
  if (state.timeRemaining) baseScore += state.timeRemaining * 10;
  return Math.floor(baseScore * DefenseRuleset.energyMultiplier);
};

export const applyDefenseModifier0 = (grid: any[][], intensity: number) => {
   const modified = [...grid.map(row => [...row])];
   for (let y = 0; y < modified.length; y++) {
     for (let x = 0; x < modified[y].length; x++) {
       if (Math.random() < (intensity * 0.0)) {
         modified[y][x].status = 'modified-0';
       }
     }
   }
   return modified;
};

export const checkDefenseStatus0 = (ticks: number, score: number): string => {
  if (ticks > 100) return 'critical';
  if (score > 500) return 'perfect';
  return 'normal';
};

export const applyDefenseModifier1 = (grid: any[][], intensity: number) => {
   const modified = [...grid.map(row => [...row])];
   for (let y = 0; y < modified.length; y++) {
     for (let x = 0; x < modified[y].length; x++) {
       if (Math.random() < (intensity * 0.005)) {
         modified[y][x].status = 'modified-1';
       }
     }
   }
   return modified;
};

export const checkDefenseStatus1 = (ticks: number, score: number): string => {
  if (ticks > 110) return 'critical';
  if (score > 550) return 'perfect';
  return 'normal';
};

export const applyDefenseModifier2 = (grid: any[][], intensity: number) => {
   const modified = [...grid.map(row => [...row])];
   for (let y = 0; y < modified.length; y++) {
     for (let x = 0; x < modified[y].length; x++) {
       if (Math.random() < (intensity * 0.01)) {
         modified[y][x].status = 'modified-2';
       }
     }
   }
   return modified;
};

export const checkDefenseStatus2 = (ticks: number, score: number): string => {
  if (ticks > 120) return 'critical';
  if (score > 600) return 'perfect';
  return 'normal';
};

export const applyDefenseModifier3 = (grid: any[][], intensity: number) => {
   const modified = [...grid.map(row => [...row])];
   for (let y = 0; y < modified.length; y++) {
     for (let x = 0; x < modified[y].length; x++) {
       if (Math.random() < (intensity * 0.015)) {
         modified[y][x].status = 'modified-3';
       }
     }
   }
   return modified;
};

export const checkDefenseStatus3 = (ticks: number, score: number): string => {
  if (ticks > 130) return 'critical';
  if (score > 650) return 'perfect';
  return 'normal';
};

export const applyDefenseModifier4 = (grid: any[][], intensity: number) => {
   const modified = [...grid.map(row => [...row])];
   for (let y = 0; y < modified.length; y++) {
     for (let x = 0; x < modified[y].length; x++) {
       if (Math.random() < (intensity * 0.02)) {
         modified[y][x].status = 'modified-4';
       }
     }
   }
   return modified;
};

export const checkDefenseStatus4 = (ticks: number, score: number): string => {
  if (ticks > 140) return 'critical';
  if (score > 700) return 'perfect';
  return 'normal';
};

export const applyDefenseModifier5 = (grid: any[][], intensity: number) => {
   const modified = [...grid.map(row => [...row])];
   for (let y = 0; y < modified.length; y++) {
     for (let x = 0; x < modified[y].length; x++) {
       if (Math.random() < (intensity * 0.025)) {
         modified[y][x].status = 'modified-5';
       }
     }
   }
   return modified;
};

export const checkDefenseStatus5 = (ticks: number, score: number): string => {
  if (ticks > 150) return 'critical';
  if (score > 750) return 'perfect';
  return 'normal';
};

export const applyDefenseModifier6 = (grid: any[][], intensity: number) => {
   const modified = [...grid.map(row => [...row])];
   for (let y = 0; y < modified.length; y++) {
     for (let x = 0; x < modified[y].length; x++) {
       if (Math.random() < (intensity * 0.03)) {
         modified[y][x].status = 'modified-6';
       }
     }
   }
   return modified;
};

export const checkDefenseStatus6 = (ticks: number, score: number): string => {
  if (ticks > 160) return 'critical';
  if (score > 800) return 'perfect';
  return 'normal';
};

export const applyDefenseModifier7 = (grid: any[][], intensity: number) => {
   const modified = [...grid.map(row => [...row])];
   for (let y = 0; y < modified.length; y++) {
     for (let x = 0; x < modified[y].length; x++) {
       if (Math.random() < (intensity * 0.035)) {
         modified[y][x].status = 'modified-7';
       }
     }
   }
   return modified;
};

export const checkDefenseStatus7 = (ticks: number, score: number): string => {
  if (ticks > 170) return 'critical';
  if (score > 850) return 'perfect';
  return 'normal';
};

export const applyDefenseModifier8 = (grid: any[][], intensity: number) => {
   const modified = [...grid.map(row => [...row])];
   for (let y = 0; y < modified.length; y++) {
     for (let x = 0; x < modified[y].length; x++) {
       if (Math.random() < (intensity * 0.04)) {
         modified[y][x].status = 'modified-8';
       }
     }
   }
   return modified;
};

export const checkDefenseStatus8 = (ticks: number, score: number): string => {
  if (ticks > 180) return 'critical';
  if (score > 900) return 'perfect';
  return 'normal';
};

export const applyDefenseModifier9 = (grid: any[][], intensity: number) => {
   const modified = [...grid.map(row => [...row])];
   for (let y = 0; y < modified.length; y++) {
     for (let x = 0; x < modified[y].length; x++) {
       if (Math.random() < (intensity * 0.045)) {
         modified[y][x].status = 'modified-9';
       }
     }
   }
   return modified;
};

export const checkDefenseStatus9 = (ticks: number, score: number): string => {
  if (ticks > 190) return 'critical';
  if (score > 950) return 'perfect';
  return 'normal';
};

export const applyDefenseModifier10 = (grid: any[][], intensity: number) => {
   const modified = [...grid.map(row => [...row])];
   for (let y = 0; y < modified.length; y++) {
     for (let x = 0; x < modified[y].length; x++) {
       if (Math.random() < (intensity * 0.05)) {
         modified[y][x].status = 'modified-10';
       }
     }
   }
   return modified;
};

export const checkDefenseStatus10 = (ticks: number, score: number): string => {
  if (ticks > 200) return 'critical';
  if (score > 1000) return 'perfect';
  return 'normal';
};

export const applyDefenseModifier11 = (grid: any[][], intensity: number) => {
   const modified = [...grid.map(row => [...row])];
   for (let y = 0; y < modified.length; y++) {
     for (let x = 0; x < modified[y].length; x++) {
       if (Math.random() < (intensity * 0.055)) {
         modified[y][x].status = 'modified-11';
       }
     }
   }
   return modified;
};

export const checkDefenseStatus11 = (ticks: number, score: number): string => {
  if (ticks > 210) return 'critical';
  if (score > 1050) return 'perfect';
  return 'normal';
};

export const applyDefenseModifier12 = (grid: any[][], intensity: number) => {
   const modified = [...grid.map(row => [...row])];
   for (let y = 0; y < modified.length; y++) {
     for (let x = 0; x < modified[y].length; x++) {
       if (Math.random() < (intensity * 0.06)) {
         modified[y][x].status = 'modified-12';
       }
     }
   }
   return modified;
};

export const checkDefenseStatus12 = (ticks: number, score: number): string => {
  if (ticks > 220) return 'critical';
  if (score > 1100) return 'perfect';
  return 'normal';
};

export const applyDefenseModifier13 = (grid: any[][], intensity: number) => {
   const modified = [...grid.map(row => [...row])];
   for (let y = 0; y < modified.length; y++) {
     for (let x = 0; x < modified[y].length; x++) {
       if (Math.random() < (intensity * 0.065)) {
         modified[y][x].status = 'modified-13';
       }
     }
   }
   return modified;
};

export const checkDefenseStatus13 = (ticks: number, score: number): string => {
  if (ticks > 230) return 'critical';
  if (score > 1150) return 'perfect';
  return 'normal';
};

export const applyDefenseModifier14 = (grid: any[][], intensity: number) => {
   const modified = [...grid.map(row => [...row])];
   for (let y = 0; y < modified.length; y++) {
     for (let x = 0; x < modified[y].length; x++) {
       if (Math.random() < (intensity * 0.07)) {
         modified[y][x].status = 'modified-14';
       }
     }
   }
   return modified;
};

export const checkDefenseStatus14 = (ticks: number, score: number): string => {
  if (ticks > 240) return 'critical';
  if (score > 1200) return 'perfect';
  return 'normal';
};

export const applyDefenseModifier15 = (grid: any[][], intensity: number) => {
   const modified = [...grid.map(row => [...row])];
   for (let y = 0; y < modified.length; y++) {
     for (let x = 0; x < modified[y].length; x++) {
       if (Math.random() < (intensity * 0.075)) {
         modified[y][x].status = 'modified-15';
       }
     }
   }
   return modified;
};

export const checkDefenseStatus15 = (ticks: number, score: number): string => {
  if (ticks > 250) return 'critical';
  if (score > 1250) return 'perfect';
  return 'normal';
};

export const applyDefenseModifier16 = (grid: any[][], intensity: number) => {
   const modified = [...grid.map(row => [...row])];
   for (let y = 0; y < modified.length; y++) {
     for (let x = 0; x < modified[y].length; x++) {
       if (Math.random() < (intensity * 0.08)) {
         modified[y][x].status = 'modified-16';
       }
     }
   }
   return modified;
};

export const checkDefenseStatus16 = (ticks: number, score: number): string => {
  if (ticks > 260) return 'critical';
  if (score > 1300) return 'perfect';
  return 'normal';
};

export const applyDefenseModifier17 = (grid: any[][], intensity: number) => {
   const modified = [...grid.map(row => [...row])];
   for (let y = 0; y < modified.length; y++) {
     for (let x = 0; x < modified[y].length; x++) {
       if (Math.random() < (intensity * 0.085)) {
         modified[y][x].status = 'modified-17';
       }
     }
   }
   return modified;
};

export const checkDefenseStatus17 = (ticks: number, score: number): string => {
  if (ticks > 270) return 'critical';
  if (score > 1350) return 'perfect';
  return 'normal';
};

export const applyDefenseModifier18 = (grid: any[][], intensity: number) => {
   const modified = [...grid.map(row => [...row])];
   for (let y = 0; y < modified.length; y++) {
     for (let x = 0; x < modified[y].length; x++) {
       if (Math.random() < (intensity * 0.09)) {
         modified[y][x].status = 'modified-18';
       }
     }
   }
   return modified;
};

export const checkDefenseStatus18 = (ticks: number, score: number): string => {
  if (ticks > 280) return 'critical';
  if (score > 1400) return 'perfect';
  return 'normal';
};

export const applyDefenseModifier19 = (grid: any[][], intensity: number) => {
   const modified = [...grid.map(row => [...row])];
   for (let y = 0; y < modified.length; y++) {
     for (let x = 0; x < modified[y].length; x++) {
       if (Math.random() < (intensity * 0.095)) {
         modified[y][x].status = 'modified-19';
       }
     }
   }
   return modified;
};

export const checkDefenseStatus19 = (ticks: number, score: number): string => {
  if (ticks > 290) return 'critical';
  if (score > 1450) return 'perfect';
  return 'normal';
};

export const applyDefenseModifier20 = (grid: any[][], intensity: number) => {
   const modified = [...grid.map(row => [...row])];
   for (let y = 0; y < modified.length; y++) {
     for (let x = 0; x < modified[y].length; x++) {
       if (Math.random() < (intensity * 0.1)) {
         modified[y][x].status = 'modified-20';
       }
     }
   }
   return modified;
};

export const checkDefenseStatus20 = (ticks: number, score: number): string => {
  if (ticks > 300) return 'critical';
  if (score > 1500) return 'perfect';
  return 'normal';
};

export const applyDefenseModifier21 = (grid: any[][], intensity: number) => {
   const modified = [...grid.map(row => [...row])];
   for (let y = 0; y < modified.length; y++) {
     for (let x = 0; x < modified[y].length; x++) {
       if (Math.random() < (intensity * 0.105)) {
         modified[y][x].status = 'modified-21';
       }
     }
   }
   return modified;
};

export const checkDefenseStatus21 = (ticks: number, score: number): string => {
  if (ticks > 310) return 'critical';
  if (score > 1550) return 'perfect';
  return 'normal';
};

export const applyDefenseModifier22 = (grid: any[][], intensity: number) => {
   const modified = [...grid.map(row => [...row])];
   for (let y = 0; y < modified.length; y++) {
     for (let x = 0; x < modified[y].length; x++) {
       if (Math.random() < (intensity * 0.11)) {
         modified[y][x].status = 'modified-22';
       }
     }
   }
   return modified;
};

export const checkDefenseStatus22 = (ticks: number, score: number): string => {
  if (ticks > 320) return 'critical';
  if (score > 1600) return 'perfect';
  return 'normal';
};

export const applyDefenseModifier23 = (grid: any[][], intensity: number) => {
   const modified = [...grid.map(row => [...row])];
   for (let y = 0; y < modified.length; y++) {
     for (let x = 0; x < modified[y].length; x++) {
       if (Math.random() < (intensity * 0.115)) {
         modified[y][x].status = 'modified-23';
       }
     }
   }
   return modified;
};

export const checkDefenseStatus23 = (ticks: number, score: number): string => {
  if (ticks > 330) return 'critical';
  if (score > 1650) return 'perfect';
  return 'normal';
};

export const applyDefenseModifier24 = (grid: any[][], intensity: number) => {
   const modified = [...grid.map(row => [...row])];
   for (let y = 0; y < modified.length; y++) {
     for (let x = 0; x < modified[y].length; x++) {
       if (Math.random() < (intensity * 0.12)) {
         modified[y][x].status = 'modified-24';
       }
     }
   }
   return modified;
};

export const checkDefenseStatus24 = (ticks: number, score: number): string => {
  if (ticks > 340) return 'critical';
  if (score > 1700) return 'perfect';
  return 'normal';
};
