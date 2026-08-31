import React from 'react';

export const usePoisonLogic = (isRevealed: boolean, isActive: boolean) => {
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
    return styles['Poison'] || styles.default;
  };

  const getIcon = () => {
    if (!isRevealed) return null;
    if (String('Poison') === 'Trap') return React.createElement('span', { className: 'font-bold text-lg' }, '×');
    if (String('Poison') === 'Energy') return React.createElement('span', { className: 'font-bold text-lg' }, '⚡');
    if (String('Poison') === 'Exit') return React.createElement('span', { className: 'font-bold text-lg' }, '⚑');
    if (String('Poison') === 'Wall') return React.createElement('div', { className: 'w-full h-full bg-slate-800 border border-slate-950' });
    return React.createElement('span', { className: 'text-xs opacity-30' }, 'PO');
  };

  return { getStyles, getIcon };
};

export const calculatePoisonEffect0 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<0; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runPoisonSimulation0 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 0) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculatePoisonEffect0({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculatePoisonEffect1 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<1; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runPoisonSimulation1 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 1) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculatePoisonEffect1({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculatePoisonEffect2 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<2; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runPoisonSimulation2 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 2) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculatePoisonEffect2({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculatePoisonEffect3 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<3; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runPoisonSimulation3 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 3) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculatePoisonEffect3({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculatePoisonEffect4 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<4; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runPoisonSimulation4 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 4) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculatePoisonEffect4({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculatePoisonEffect5 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<5; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runPoisonSimulation5 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 5) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculatePoisonEffect5({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculatePoisonEffect6 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<6; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runPoisonSimulation6 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 6) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculatePoisonEffect6({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculatePoisonEffect7 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<7; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runPoisonSimulation7 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 7) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculatePoisonEffect7({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculatePoisonEffect8 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<8; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runPoisonSimulation8 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 8) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculatePoisonEffect8({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculatePoisonEffect9 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<9; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runPoisonSimulation9 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 9) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculatePoisonEffect9({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculatePoisonEffect10 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<10; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runPoisonSimulation10 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 0) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculatePoisonEffect10({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculatePoisonEffect11 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<11; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runPoisonSimulation11 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 1) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculatePoisonEffect11({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculatePoisonEffect12 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<12; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runPoisonSimulation12 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 2) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculatePoisonEffect12({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculatePoisonEffect13 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<13; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runPoisonSimulation13 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 3) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculatePoisonEffect13({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculatePoisonEffect14 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<14; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runPoisonSimulation14 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 4) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculatePoisonEffect14({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculatePoisonEffect15 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<15; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runPoisonSimulation15 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 5) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculatePoisonEffect15({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculatePoisonEffect16 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<16; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runPoisonSimulation16 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 6) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculatePoisonEffect16({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculatePoisonEffect17 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<17; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runPoisonSimulation17 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 7) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculatePoisonEffect17({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculatePoisonEffect18 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<18; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runPoisonSimulation18 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 8) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculatePoisonEffect18({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculatePoisonEffect19 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<19; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runPoisonSimulation19 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 9) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculatePoisonEffect19({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculatePoisonEffect20 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<20; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runPoisonSimulation20 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 0) + Math.abs(playerPos.y - 2);
  return dist < 3 && calculatePoisonEffect20({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculatePoisonEffect21 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<21; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runPoisonSimulation21 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 1) + Math.abs(playerPos.y - 2);
  return dist < 3 && calculatePoisonEffect21({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculatePoisonEffect22 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<22; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runPoisonSimulation22 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 2) + Math.abs(playerPos.y - 2);
  return dist < 3 && calculatePoisonEffect22({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculatePoisonEffect23 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<23; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runPoisonSimulation23 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 3) + Math.abs(playerPos.y - 2);
  return dist < 3 && calculatePoisonEffect23({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculatePoisonEffect24 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<24; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runPoisonSimulation24 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 4) + Math.abs(playerPos.y - 2);
  return dist < 3 && calculatePoisonEffect24({ health: 100, base: 10 }, { charge: 10 }) > 5;
};
