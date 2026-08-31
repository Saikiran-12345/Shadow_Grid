import { GameState } from '../../types';

export interface CampaignConfig {
  id: string;
  name: string;
  description: string;
  timeLimit: number | null;
  startingLives: number;
  energyMultiplier: number;
  trapDensity: number;
  modifiers: string[];
}

export const CampaignRuleset: CampaignConfig = {
  id: 'campaign',
  name: 'Campaign',
  description: 'Official ruleset for Campaign mode.',
  timeLimit: 300,
  startingLives: 3,
  energyMultiplier: 1.0,
  trapDensity: 0.15,
  modifiers: ['standard']
};

export const validateCampaignWinCondition = (state: GameState): boolean => {
  return state.playerPosition.x === state.exitPosition.x && 
         state.playerPosition.y === state.exitPosition.y;
};

export const calculateCampaignScore = (state: GameState): number => {
  let baseScore = state.energy * 100;
  baseScore += state.lives * 500;
  if (state.timeRemaining) baseScore += state.timeRemaining * 10;
  return Math.floor(baseScore * CampaignRuleset.energyMultiplier);
};

export const applyCampaignModifier0 = (grid: any[][], intensity: number) => {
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

export const checkCampaignStatus0 = (ticks: number, score: number): string => {
  if (ticks > 100) return 'critical';
  if (score > 500) return 'perfect';
  return 'normal';
};

export const applyCampaignModifier1 = (grid: any[][], intensity: number) => {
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

export const checkCampaignStatus1 = (ticks: number, score: number): string => {
  if (ticks > 110) return 'critical';
  if (score > 550) return 'perfect';
  return 'normal';
};

export const applyCampaignModifier2 = (grid: any[][], intensity: number) => {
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

export const checkCampaignStatus2 = (ticks: number, score: number): string => {
  if (ticks > 120) return 'critical';
  if (score > 600) return 'perfect';
  return 'normal';
};

export const applyCampaignModifier3 = (grid: any[][], intensity: number) => {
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

export const checkCampaignStatus3 = (ticks: number, score: number): string => {
  if (ticks > 130) return 'critical';
  if (score > 650) return 'perfect';
  return 'normal';
};

export const applyCampaignModifier4 = (grid: any[][], intensity: number) => {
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

export const checkCampaignStatus4 = (ticks: number, score: number): string => {
  if (ticks > 140) return 'critical';
  if (score > 700) return 'perfect';
  return 'normal';
};

export const applyCampaignModifier5 = (grid: any[][], intensity: number) => {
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

export const checkCampaignStatus5 = (ticks: number, score: number): string => {
  if (ticks > 150) return 'critical';
  if (score > 750) return 'perfect';
  return 'normal';
};

export const applyCampaignModifier6 = (grid: any[][], intensity: number) => {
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

export const checkCampaignStatus6 = (ticks: number, score: number): string => {
  if (ticks > 160) return 'critical';
  if (score > 800) return 'perfect';
  return 'normal';
};

export const applyCampaignModifier7 = (grid: any[][], intensity: number) => {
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

export const checkCampaignStatus7 = (ticks: number, score: number): string => {
  if (ticks > 170) return 'critical';
  if (score > 850) return 'perfect';
  return 'normal';
};

export const applyCampaignModifier8 = (grid: any[][], intensity: number) => {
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

export const checkCampaignStatus8 = (ticks: number, score: number): string => {
  if (ticks > 180) return 'critical';
  if (score > 900) return 'perfect';
  return 'normal';
};

export const applyCampaignModifier9 = (grid: any[][], intensity: number) => {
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

export const checkCampaignStatus9 = (ticks: number, score: number): string => {
  if (ticks > 190) return 'critical';
  if (score > 950) return 'perfect';
  return 'normal';
};

export const applyCampaignModifier10 = (grid: any[][], intensity: number) => {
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

export const checkCampaignStatus10 = (ticks: number, score: number): string => {
  if (ticks > 200) return 'critical';
  if (score > 1000) return 'perfect';
  return 'normal';
};

export const applyCampaignModifier11 = (grid: any[][], intensity: number) => {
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

export const checkCampaignStatus11 = (ticks: number, score: number): string => {
  if (ticks > 210) return 'critical';
  if (score > 1050) return 'perfect';
  return 'normal';
};

export const applyCampaignModifier12 = (grid: any[][], intensity: number) => {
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

export const checkCampaignStatus12 = (ticks: number, score: number): string => {
  if (ticks > 220) return 'critical';
  if (score > 1100) return 'perfect';
  return 'normal';
};

export const applyCampaignModifier13 = (grid: any[][], intensity: number) => {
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

export const checkCampaignStatus13 = (ticks: number, score: number): string => {
  if (ticks > 230) return 'critical';
  if (score > 1150) return 'perfect';
  return 'normal';
};

export const applyCampaignModifier14 = (grid: any[][], intensity: number) => {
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

export const checkCampaignStatus14 = (ticks: number, score: number): string => {
  if (ticks > 240) return 'critical';
  if (score > 1200) return 'perfect';
  return 'normal';
};

export const applyCampaignModifier15 = (grid: any[][], intensity: number) => {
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

export const checkCampaignStatus15 = (ticks: number, score: number): string => {
  if (ticks > 250) return 'critical';
  if (score > 1250) return 'perfect';
  return 'normal';
};

export const applyCampaignModifier16 = (grid: any[][], intensity: number) => {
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

export const checkCampaignStatus16 = (ticks: number, score: number): string => {
  if (ticks > 260) return 'critical';
  if (score > 1300) return 'perfect';
  return 'normal';
};

export const applyCampaignModifier17 = (grid: any[][], intensity: number) => {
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

export const checkCampaignStatus17 = (ticks: number, score: number): string => {
  if (ticks > 270) return 'critical';
  if (score > 1350) return 'perfect';
  return 'normal';
};

export const applyCampaignModifier18 = (grid: any[][], intensity: number) => {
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

export const checkCampaignStatus18 = (ticks: number, score: number): string => {
  if (ticks > 280) return 'critical';
  if (score > 1400) return 'perfect';
  return 'normal';
};

export const applyCampaignModifier19 = (grid: any[][], intensity: number) => {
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

export const checkCampaignStatus19 = (ticks: number, score: number): string => {
  if (ticks > 290) return 'critical';
  if (score > 1450) return 'perfect';
  return 'normal';
};

export const applyCampaignModifier20 = (grid: any[][], intensity: number) => {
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

export const checkCampaignStatus20 = (ticks: number, score: number): string => {
  if (ticks > 300) return 'critical';
  if (score > 1500) return 'perfect';
  return 'normal';
};

export const applyCampaignModifier21 = (grid: any[][], intensity: number) => {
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

export const checkCampaignStatus21 = (ticks: number, score: number): string => {
  if (ticks > 310) return 'critical';
  if (score > 1550) return 'perfect';
  return 'normal';
};

export const applyCampaignModifier22 = (grid: any[][], intensity: number) => {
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

export const checkCampaignStatus22 = (ticks: number, score: number): string => {
  if (ticks > 320) return 'critical';
  if (score > 1600) return 'perfect';
  return 'normal';
};

export const applyCampaignModifier23 = (grid: any[][], intensity: number) => {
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

export const checkCampaignStatus23 = (ticks: number, score: number): string => {
  if (ticks > 330) return 'critical';
  if (score > 1650) return 'perfect';
  return 'normal';
};

export const applyCampaignModifier24 = (grid: any[][], intensity: number) => {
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

export const checkCampaignStatus24 = (ticks: number, score: number): string => {
  if (ticks > 340) return 'critical';
  if (score > 1700) return 'perfect';
  return 'normal';
};
