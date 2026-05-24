import React from 'react';
import { GameProvider, useGame } from './context/GameContext';
import { StartScreen } from './screens/StartScreen';
import { GameScreen } from './screens/GameScreen';
import { GameOverScreen } from './screens/GameOverScreen';
import { VictoryScreen } from './screens/VictoryScreen';

const GameOrchestrator: React.FC = () => {
  const { state } = useGame();

  return (
    <div className="w-full h-screen bg-slate-900 overflow-hidden relative font-sans text-slate-100">
      {state.screen === 'START' && <StartScreen />}
      {state.screen === 'PLAYING' && <GameScreen />}
      {state.screen === 'GAMEOVER' && <GameOverScreen />}
      {state.screen === 'VICTORY' && <VictoryScreen />}
    </div>
  );
};

export default function App() {
  return (
    <GameProvider>
      <GameOrchestrator />
    </GameProvider>
  );
}
