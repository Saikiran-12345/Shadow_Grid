import React, { useEffect } from 'react';
import { GameState } from '../../types';
import { SafeTile } from '../../engine/tiles/safe/SafeTile';
import { TrapTile } from '../../engine/tiles/trap/TrapTile';
import { EnergyTile } from '../../engine/tiles/energy/EnergyTile';
import { ExitTile } from '../../engine/tiles/exit/ExitTile';
import { WallTile } from '../../engine/tiles/wall/WallTile';

export const GameBoard: React.FC<{ state: GameState, dispatch: any }> = ({ state, dispatch }) => {
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'w') dispatch({ type: 'MOVE', payload: { dx: 0, dy: -1 } });
      if (e.key === 'ArrowDown' || e.key === 's') dispatch({ type: 'MOVE', payload: { dx: 0, dy: 1 } });
      if (e.key === 'ArrowLeft' || e.key === 'a') dispatch({ type: 'MOVE', payload: { dx: -1, dy: 0 } });
      if (e.key === 'ArrowRight' || e.key === 'd') dispatch({ type: 'MOVE', payload: { dx: 1, dy: 0 } });
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dispatch]);

  const renderTile = (tile: any, x: number, y: number) => {
    const isPlayer = state.playerPosition.x === x && state.playerPosition.y === y;
    
    let TileComponent = SafeTile;
    if (tile.type === 'Trap') TileComponent = TrapTile;
    if (tile.type === 'Energy') TileComponent = EnergyTile;
    if (tile.type === 'Exit') TileComponent = ExitTile;
    if (tile.type === 'Wall') TileComponent = WallTile;
    
    return (
      <div key={`${x}-${y}`} className="relative w-10 h-10 md:w-12 md:h-12">
        <TileComponent x={x} y={y} isRevealed={tile.isRevealed} isActive={false} onInteract={() => {}} />
        {isPlayer && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-6 h-6 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.8)] border-2 border-white z-10 animate-pulse"></div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex w-full justify-between max-w-lg px-4 bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-xl">
        <div className="text-center">
          <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Score</p>
          <p className="text-2xl font-black text-white">{state.score}</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Lives</p>
          <p className="text-2xl font-black text-red-500">{state.lives}</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Energy</p>
          <p className="text-2xl font-black text-blue-400">{state.energy}</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Time</p>
          <p className="text-2xl font-black text-yellow-500">{state.timeRemaining}</p>
        </div>
      </div>
      
      <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl">
        {state.grid.map((row, y) => (
          <div key={y} className="flex">
            {row.map((tile, x) => renderTile(tile, x, y))}
          </div>
        ))}
      </div>
      
      <div className="h-8 text-slate-400 font-medium">
        {state.message}
      </div>
    </div>
  );
};
