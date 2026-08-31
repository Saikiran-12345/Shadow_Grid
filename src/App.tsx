import React, { useReducer, useEffect } from 'react';
import { createInitialState, generateGrid, movePlayer, updateEnemies } from './engine/GameEngine';
import { GameBoard } from './components/game/GameBoard';

const gameReducer = (state: any, action: any) => {
  switch (action.type) {
    case 'START_GAME':
      return { ...createInitialState(), ...generateGrid(1), status: 'playing' };
    case 'NEXT_LEVEL':
      return { ...state, ...generateGrid(state.level + 1), level: state.level + 1, status: 'playing', message: `Sector ${state.level + 1} Initiated` };
    case 'MOVE':
      const movedState = movePlayer(state, action.payload.dx, action.payload.dy);
      // Turn-based: Enemies move only every OTHER step by the player to give the player a speed advantage!
      const stepCount = (state.stepCount || 0) + 1;
      let finalState = { ...movedState, stepCount };
      if (stepCount % 2 === 0) {
        finalState = updateEnemies(finalState);
      }
      return finalState;
    case 'TICK':
      if (state.status !== 'playing' || state.timeRemaining <= 0) return state;
      // Enemies no longer move on raw time tick, preventing them from catching an idle player!
      return { ...state, timeRemaining: state.timeRemaining - 1 };
    default:
      return state;
  }
};

function App() {
  const [state, dispatch] = useReducer(gameReducer, createInitialState());

  useEffect(() => {
    const timer = setInterval(() => {
      dispatch({ type: 'TICK' });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      
      <div className="absolute top-6 left-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-black shadow-[0_0_20px_rgba(37,99,235,0.4)]">SG</div>
        <h1 className="text-xl font-black tracking-tighter text-white">SHADOW<span className="text-blue-500">GRID</span></h1>
      </div>

      {state.status === 'menu' && (
        <div className="text-center space-y-8 animate-in fade-in zoom-in duration-500">
          <div className="space-y-4">
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
              SHADOW GRID
            </h1>
            <p className="text-xl text-slate-400 font-medium tracking-wide">Navigate the darkness. Survive the grid.</p>
          </div>
          <button 
            onClick={() => dispatch({ type: 'START_GAME' })}
            className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-black text-xl rounded-full shadow-[0_0_30px_rgba(37,99,235,0.4)] transition-all hover:scale-105"
          >
            INITIALIZE RUN
          </button>
        </div>
      )}

      {state.status === 'playing' && (
        <GameBoard state={state} dispatch={dispatch} />
      )}

      {state.status === 'gameover' && (
        <div className="text-center space-y-8">
          <h2 className="text-6xl font-black text-red-500">SYSTEM FAILURE</h2>
          <p className="text-2xl text-slate-400">Final Score: {state.score}</p>
          <button 
            onClick={() => dispatch({ type: 'START_GAME' })}
            className="px-8 py-4 bg-red-600 hover:bg-red-500 text-white font-black text-xl rounded-full transition-all"
          >
            REBOOT SYSTEM
          </button>
        </div>
      )}

      {state.status === 'victory' && (
        <div className="text-center space-y-8">
          <h2 className="text-6xl font-black text-emerald-500">SECTOR CLEARED</h2>
          <p className="text-2xl text-slate-400">Score: {state.score}</p>
          <button 
            onClick={() => dispatch({ type: 'NEXT_LEVEL' })}
            className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xl rounded-full transition-all"
          >
            PROCEED TO NEXT SECTOR
          </button>
        </div>
      )}

    </div>
  );
}

export default App;
