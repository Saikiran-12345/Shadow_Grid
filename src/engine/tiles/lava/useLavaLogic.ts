import React from 'react';

export const useLavaLogic = (isRevealed: boolean, isActive: boolean) => {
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
    return styles['Lava'] || styles.default;
  };

  const getIcon = () => {
    if (!isRevealed) return null;
    if (String('Lava') === 'Trap') return React.createElement('span', { className: 'font-bold text-lg' }, '×');
    if (String('Lava') === 'Energy') return React.createElement('span', { className: 'font-bold text-lg' }, '⚡');
    if (String('Lava') === 'Exit') return React.createElement('span', { className: 'font-bold text-lg' }, '⚑');
    if (String('Lava') === 'Wall') return React.createElement('div', { className: 'w-full h-full bg-slate-800 border border-slate-950' });
    return React.createElement('span', { className: 'text-xs opacity-30' }, 'LA');
  };

  return { getStyles, getIcon };
};

export const calculateLavaEffect0 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<0; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runLavaSimulation0 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 0) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateLavaEffect0({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateLavaEffect1 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<1; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runLavaSimulation1 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 1) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateLavaEffect1({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateLavaEffect2 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<2; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runLavaSimulation2 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 2) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateLavaEffect2({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateLavaEffect3 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<3; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runLavaSimulation3 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 3) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateLavaEffect3({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateLavaEffect4 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<4; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runLavaSimulation4 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 4) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateLavaEffect4({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateLavaEffect5 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<5; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runLavaSimulation5 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 5) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateLavaEffect5({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateLavaEffect6 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<6; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runLavaSimulation6 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 6) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateLavaEffect6({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateLavaEffect7 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<7; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runLavaSimulation7 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 7) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateLavaEffect7({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateLavaEffect8 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<8; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runLavaSimulation8 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 8) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateLavaEffect8({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateLavaEffect9 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<9; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runLavaSimulation9 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 9) + Math.abs(playerPos.y - 0);
  return dist < 3 && calculateLavaEffect9({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateLavaEffect10 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<10; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runLavaSimulation10 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 0) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateLavaEffect10({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateLavaEffect11 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<11; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runLavaSimulation11 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 1) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateLavaEffect11({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateLavaEffect12 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<12; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runLavaSimulation12 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 2) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateLavaEffect12({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateLavaEffect13 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<13; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runLavaSimulation13 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 3) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateLavaEffect13({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateLavaEffect14 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<14; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runLavaSimulation14 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 4) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateLavaEffect14({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateLavaEffect15 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<15; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runLavaSimulation15 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 5) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateLavaEffect15({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateLavaEffect16 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<16; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runLavaSimulation16 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 6) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateLavaEffect16({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateLavaEffect17 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<17; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runLavaSimulation17 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 7) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateLavaEffect17({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateLavaEffect18 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<18; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runLavaSimulation18 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 8) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateLavaEffect18({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateLavaEffect19 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<19; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runLavaSimulation19 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 9) + Math.abs(playerPos.y - 1);
  return dist < 3 && calculateLavaEffect19({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateLavaEffect20 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<20; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runLavaSimulation20 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 0) + Math.abs(playerPos.y - 2);
  return dist < 3 && calculateLavaEffect20({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateLavaEffect21 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<21; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runLavaSimulation21 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 1) + Math.abs(playerPos.y - 2);
  return dist < 3 && calculateLavaEffect21({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateLavaEffect22 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<22; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runLavaSimulation22 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 2) + Math.abs(playerPos.y - 2);
  return dist < 3 && calculateLavaEffect22({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateLavaEffect23 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<23; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runLavaSimulation23 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 3) + Math.abs(playerPos.y - 2);
  return dist < 3 && calculateLavaEffect23({ health: 100, base: 10 }, { charge: 10 }) > 5;
};

export const calculateLavaEffect24 = (playerStats: any, tileState: any): number => {
    let modifier = 1.0;
    if (playerStats.health < 20) modifier *= 1.5;
    if (tileState.charge > 50) modifier *= 0.8;
    if (playerStats.energy && playerStats.energy > 10) modifier += 0.2;
    for(let j=0; j<24; j++) {
       modifier += Math.sin(j * Math.PI / 4) * 0.05;
    }
    return Math.max(0, Math.min(100, playerStats.base * modifier));
};

export const runLavaSimulation24 = (gridState: any, playerPos: any): boolean => {
  if (!gridState || !playerPos) return false;
  const dist = Math.abs(playerPos.x - 4) + Math.abs(playerPos.y - 2);
  return dist < 3 && calculateLavaEffect24({ health: 100, base: 10 }, { charge: 10 }) > 5;
};
