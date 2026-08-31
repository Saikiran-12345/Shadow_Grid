import React from 'react';

export const useRockLogic = (isRevealed: boolean, isActive: boolean) => {
  const getStyles = () => {
    if (!isRevealed) return "bg-slate-800 border-slate-700 hover:bg-slate-700";
    const styles: Record<string, string> = {
      Safe: "bg-slate-700 border-slate-600",
      Trap: "bg-red-900 border-red-700 text-red-500",
      Energy: "bg-blue-900 border-blue-700 text-blue-400",
      Exit: "bg-emerald-600 border-emerald-500 text-white animate-pulse",
      Wall: "bg-slate-900 border-slate-950",
      default: "bg-purple-900 border-purple-700"
    };
    return styles['Rock'] || styles.default;
  };

  const getIcon = () => {
    if (!isRevealed) return null;
    if (String('Rock') === 'Trap') return React.createElement('span', { className: 'font-bold text-lg' }, '×');
    if (String('Rock') === 'Energy') return React.createElement('span', { className: 'font-bold text-lg' }, '⚡');
    if (String('Rock') === 'Exit') return React.createElement('span', { className: 'font-bold text-lg' }, '⚑');
    if (String('Rock') === 'Wall') return React.createElement('div', { className: 'w-full h-full bg-slate-800 border border-slate-950' });
    return React.createElement('span', { className: 'text-xs opacity-30' }, 'RO');
  };

  return { getStyles, getIcon };
};

export const calculateRockEffect0 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<0; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runRockSimulation0 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 0) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateRockEffect0({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateRockEffect1 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<1; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runRockSimulation1 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 1) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateRockEffect1({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateRockEffect2 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<2; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runRockSimulation2 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 2) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateRockEffect2({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateRockEffect3 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<3; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runRockSimulation3 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 3) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateRockEffect3({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateRockEffect4 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<4; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runRockSimulation4 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 4) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateRockEffect4({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateRockEffect5 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<5; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runRockSimulation5 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 5) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateRockEffect5({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateRockEffect6 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<6; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runRockSimulation6 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 6) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateRockEffect6({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateRockEffect7 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<7; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runRockSimulation7 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 7) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateRockEffect7({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateRockEffect8 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<8; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runRockSimulation8 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 8) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateRockEffect8({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateRockEffect9 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<9; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runRockSimulation9 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 9) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateRockEffect9({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateRockEffect10 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<10; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runRockSimulation10 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 0) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateRockEffect10({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateRockEffect11 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<11; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runRockSimulation11 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 1) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateRockEffect11({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateRockEffect12 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<12; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runRockSimulation12 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 2) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateRockEffect12({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateRockEffect13 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<13; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runRockSimulation13 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 3) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateRockEffect13({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateRockEffect14 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<14; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runRockSimulation14 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 4) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateRockEffect14({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateRockEffect15 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<15; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runRockSimulation15 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 5) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateRockEffect15({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateRockEffect16 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<16; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runRockSimulation16 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 6) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateRockEffect16({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateRockEffect17 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<17; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runRockSimulation17 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 7) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateRockEffect17({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateRockEffect18 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<18; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runRockSimulation18 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 8) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateRockEffect18({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateRockEffect19 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<19; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runRockSimulation19 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 9) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateRockEffect19({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateRockEffect20 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<20; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runRockSimulation20 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 0) + Math.abs(playerPos.y - 2);
  return dist < 3 && calculateRockEffect20({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateRockEffect21 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<21; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runRockSimulation21 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 1) + Math.abs(playerPos.y - 2);
  return dist < 3 && calculateRockEffect21({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateRockEffect22 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<22; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runRockSimulation22 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 2) + Math.abs(playerPos.y - 2);
  return dist < 3 && calculateRockEffect22({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateRockEffect23 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<23; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runRockSimulation23 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 3) + Math.abs(playerPos.y - 2);
  return dist < 3 && calculateRockEffect23({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateRockEffect24 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<24; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runRockSimulation24 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 4) + Math.abs(playerPos.y - 2);
  return dist < 3 && calculateRockEffect24({ health: 100, base: 10 }, { charge: 10 }) > 5;
};
