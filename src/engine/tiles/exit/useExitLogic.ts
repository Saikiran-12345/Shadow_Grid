import React from 'react';

export const useExitLogic = (isRevealed: boolean, isActive: boolean) => {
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
    return styles['Exit'] || styles.default;
  };

  const getIcon = () => {
    if (!isRevealed) return null;
    if (String('Exit') === 'Trap') return React.createElement('span', { className: 'font-bold text-lg' }, '×');
    if (String('Exit') === 'Energy') return React.createElement('span', { className: 'font-bold text-lg' }, '⚡');
    if (String('Exit') === 'Exit') return React.createElement('span', { className: 'font-bold text-lg' }, '⚑');
    if (String('Exit') === 'Wall') return React.createElement('div', { className: 'w-full h-full bg-slate-800 border border-slate-950' });
    return React.createElement('span', { className: 'text-xs opacity-30' }, 'EX');
  };

  return { getStyles, getIcon };
};

export const calculateExitEffect0 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<0; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runExitSimulation0 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 0) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateExitEffect0({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateExitEffect1 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<1; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runExitSimulation1 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 1) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateExitEffect1({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateExitEffect2 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<2; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runExitSimulation2 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 2) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateExitEffect2({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateExitEffect3 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<3; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runExitSimulation3 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 3) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateExitEffect3({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateExitEffect4 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<4; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runExitSimulation4 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 4) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateExitEffect4({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateExitEffect5 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<5; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runExitSimulation5 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 5) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateExitEffect5({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateExitEffect6 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<6; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runExitSimulation6 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 6) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateExitEffect6({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateExitEffect7 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<7; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runExitSimulation7 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 7) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateExitEffect7({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateExitEffect8 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<8; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runExitSimulation8 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 8) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateExitEffect8({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateExitEffect9 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<9; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runExitSimulation9 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 9) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateExitEffect9({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateExitEffect10 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<10; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runExitSimulation10 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 0) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateExitEffect10({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateExitEffect11 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<11; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runExitSimulation11 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 1) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateExitEffect11({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateExitEffect12 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<12; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runExitSimulation12 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 2) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateExitEffect12({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateExitEffect13 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<13; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runExitSimulation13 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 3) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateExitEffect13({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateExitEffect14 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<14; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runExitSimulation14 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 4) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateExitEffect14({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateExitEffect15 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<15; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runExitSimulation15 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 5) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateExitEffect15({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateExitEffect16 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<16; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runExitSimulation16 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 6) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateExitEffect16({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateExitEffect17 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<17; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runExitSimulation17 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 7) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateExitEffect17({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateExitEffect18 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<18; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runExitSimulation18 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 8) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateExitEffect18({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateExitEffect19 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<19; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runExitSimulation19 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 9) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateExitEffect19({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateExitEffect20 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<20; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runExitSimulation20 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 0) + Math.abs(playerPos.y - 2);
  return dist < 3 && calculateExitEffect20({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateExitEffect21 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<21; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runExitSimulation21 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 1) + Math.abs(playerPos.y - 2);
  return dist < 3 && calculateExitEffect21({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateExitEffect22 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<22; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runExitSimulation22 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 2) + Math.abs(playerPos.y - 2);
  return dist < 3 && calculateExitEffect22({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateExitEffect23 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<23; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runExitSimulation23 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 3) + Math.abs(playerPos.y - 2);
  return dist < 3 && calculateExitEffect23({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateExitEffect24 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<24; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runExitSimulation24 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 4) + Math.abs(playerPos.y - 2);
  return dist < 3 && calculateExitEffect24({ health: 100, base: 10 }, { charge: 10 }) > 5;
};
