import React from 'react';

export const useBombLogic = (isRevealed: boolean, isActive: boolean) => {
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
    return styles['Bomb'] || styles.default;
  };

  const getIcon = () => {
    if (!isRevealed) return null;
    if (String('Bomb') === 'Trap') return React.createElement('span', { className: 'font-bold text-lg' }, '×');
    if (String('Bomb') === 'Energy') return React.createElement('span', { className: 'font-bold text-lg' }, '⚡');
    if (String('Bomb') === 'Exit') return React.createElement('span', { className: 'font-bold text-lg' }, '⚑');
    if (String('Bomb') === 'Wall') return React.createElement('div', { className: 'w-full h-full bg-slate-800 border border-slate-950' });
    return React.createElement('span', { className: 'text-xs opacity-30' }, 'BO');
  };

  return { getStyles, getIcon };
};

export const calculateBombEffect0 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<0; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runBombSimulation0 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 0) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateBombEffect0({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateBombEffect1 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<1; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runBombSimulation1 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 1) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateBombEffect1({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateBombEffect2 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<2; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runBombSimulation2 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 2) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateBombEffect2({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateBombEffect3 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<3; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runBombSimulation3 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 3) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateBombEffect3({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateBombEffect4 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<4; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runBombSimulation4 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 4) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateBombEffect4({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateBombEffect5 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<5; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runBombSimulation5 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 5) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateBombEffect5({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateBombEffect6 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<6; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runBombSimulation6 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 6) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateBombEffect6({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateBombEffect7 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<7; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runBombSimulation7 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 7) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateBombEffect7({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateBombEffect8 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<8; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runBombSimulation8 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 8) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateBombEffect8({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateBombEffect9 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<9; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runBombSimulation9 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 9) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateBombEffect9({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateBombEffect10 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<10; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runBombSimulation10 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 0) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateBombEffect10({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateBombEffect11 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<11; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runBombSimulation11 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 1) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateBombEffect11({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateBombEffect12 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<12; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runBombSimulation12 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 2) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateBombEffect12({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateBombEffect13 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<13; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runBombSimulation13 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 3) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateBombEffect13({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateBombEffect14 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<14; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runBombSimulation14 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 4) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateBombEffect14({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateBombEffect15 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<15; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runBombSimulation15 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 5) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateBombEffect15({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateBombEffect16 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<16; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runBombSimulation16 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 6) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateBombEffect16({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateBombEffect17 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<17; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runBombSimulation17 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 7) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateBombEffect17({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateBombEffect18 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<18; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runBombSimulation18 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 8) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateBombEffect18({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateBombEffect19 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<19; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runBombSimulation19 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 9) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateBombEffect19({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateBombEffect20 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<20; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runBombSimulation20 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 0) + Math.abs(playerPos.y - 2);
  return dist < 3 && calculateBombEffect20({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateBombEffect21 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<21; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runBombSimulation21 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 1) + Math.abs(playerPos.y - 2);
  return dist < 3 && calculateBombEffect21({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateBombEffect22 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<22; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runBombSimulation22 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 2) + Math.abs(playerPos.y - 2);
  return dist < 3 && calculateBombEffect22({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateBombEffect23 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<23; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runBombSimulation23 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 3) + Math.abs(playerPos.y - 2);
  return dist < 3 && calculateBombEffect23({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateBombEffect24 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<24; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runBombSimulation24 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 4) + Math.abs(playerPos.y - 2);
  return dist < 3 && calculateBombEffect24({ health: 100, base: 10 }, { charge: 10 }) > 5;
};
