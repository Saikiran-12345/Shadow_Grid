import React, { useEffect } from 'react';
import { GameState } from '../../types';
import { SafeTile } from '../../engine/tiles/safe/SafeTile';
import { TrapTile } from '../../engine/tiles/trap/TrapTile';
import { EnergyTile } from '../../engine/tiles/energy/EnergyTile';
import { ExitTile } from '../../engine/tiles/exit/ExitTile';
import { WallTile } from '../../engine/tiles/wall/WallTile';
import { LavaTile } from '../../engine/tiles/lava/LavaTile';
import { IceTile } from '../../engine/tiles/ice/IceTile';
import { PortalTile } from '../../engine/tiles/portal/PortalTile';
import { KeyTile } from '../../engine/tiles/key/KeyTile';
import { DoorTile } from '../../engine/tiles/door/DoorTile';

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
    const enemyOnTile = state.enemies.find(e => e.x === x && e.y === y);
    
    let TileComponent = SafeTile;
    if (tile.type === 'Trap') TileComponent = TrapTile;
    if (tile.type === 'Energy') TileComponent = EnergyTile;
    if (tile.type === 'Exit') TileComponent = ExitTile;
    if (tile.type === 'Wall') TileComponent = WallTile;
    if (tile.type === 'Lava') TileComponent = LavaTile;
    if (tile.type === 'Ice') TileComponent = IceTile;
    if (tile.type === 'Portal') TileComponent = PortalTile;
    if (tile.type === 'Key') TileComponent = KeyTile;
    if (tile.type === 'Door') TileComponent = DoorTile;
    
    return (
      <div key={`${x}-${y}`} className="relative w-10 h-10 md:w-12 md:h-12 border border-slate-800/40">
        <TileComponent x={x} y={y} isRevealed={tile.isRevealed} isActive={false} onInteract={() => {}} />
        
        {/* Render Enemy */}
        {enemyOnTile && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-7 h-7 bg-red-600 rounded-lg shadow-[0_0_12px_rgba(220,38,38,0.8)] border border-red-200 z-10 flex items-center justify-center animate-bounce">
              <span className="text-white text-xs font-bold">{enemyOnTile.type === 'Chaser' ? '👾' : '🤖'}</span>
            </div>
          </div>
        )}

        {/* Render Player */}
        {isPlayer && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-8 h-8 bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.9)] border-2 border-white z-20 flex items-center justify-center animate-pulse">
              <span className="text-[10px] font-black text-white">⭐</span>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Stats HUD */}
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
          <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Access Key</p>
          <p className="text-lg font-black text-slate-300">{state.hasKey ? '🔑 Held' : '❌ Locked'}</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Sector</p>
          <p className="text-2xl font-black text-blue-400">{state.level}</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Time</p>
          <p className="text-2xl font-black text-yellow-500">{state.timeRemaining}</p>
        </div>
      </div>
      
      {/* The Map Grid */}
      <div className="p-3 bg-slate-950 border border-slate-800/80 rounded-2xl shadow-2xl overflow-auto max-w-full">
        {state.grid.map((row, y) => (
          <div key={y} className="flex">
            {row.map((tile, x) => renderTile(tile, x, y))}
          </div>
        ))}
      </div>
      
      {/* UI Clickable On-screen D-Pad Controls for Mobile/Tablet */}
      <div className="flex flex-col items-center gap-1 mt-2">
        <button 
          onClick={() => dispatch({ type: 'MOVE', payload: { dx: 0, dy: -1 } })}
          className="w-12 h-12 bg-slate-800 hover:bg-slate-700 active:bg-slate-600 rounded-xl border border-slate-700 text-white font-bold flex items-center justify-center transition-all"
        >
          ▲
        </button>
        <div className="flex gap-4">
          <button 
            onClick={() => dispatch({ type: 'MOVE', payload: { dx: -1, dy: 0 } })}
            className="w-12 h-12 bg-slate-800 hover:bg-slate-700 active:bg-slate-600 rounded-xl border border-slate-700 text-white font-bold flex items-center justify-center transition-all"
          >
            ◀
          </button>
          <button 
            onClick={() => dispatch({ type: 'MOVE', payload: { dx: 1, dy: 0 } })}
            className="w-12 h-12 bg-slate-800 hover:bg-slate-700 active:bg-slate-600 rounded-xl border border-slate-700 text-white font-bold flex items-center justify-center transition-all"
          >
            ▶
          </button>
        </div>
        <button 
          onClick={() => dispatch({ type: 'MOVE', payload: { dx: 0, dy: 1 } })}
          className="w-12 h-12 bg-slate-800 hover:bg-slate-700 active:bg-slate-600 rounded-xl border border-slate-700 text-white font-bold flex items-center justify-center transition-all"
        >
          ▼
        </button>
      </div>

      <div className="h-8 text-center text-blue-400 font-bold bg-slate-900/50 border border-slate-800/40 rounded-full px-6 flex items-center justify-center max-w-md text-xs shadow-inner">
        {state.message}
      </div>
    </div>
  );
};
