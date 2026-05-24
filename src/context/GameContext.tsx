import React, { createContext, useContext, useReducer, type ReactNode } from 'react';
import { levels, type LevelData } from '../data/levels';

export type ScreenState = 'START' | 'PLAYING' | 'GAMEOVER' | 'VICTORY';

export interface GameState {
  screen: ScreenState;
  aqi: number;
  score: number;
  timeLeft: number;
  currentLevelIndex: number;
  activeToast: string | null;
}

type Action =
  | { type: 'START_GAME' }
  | { type: 'SET_SCREEN'; payload: ScreenState }
  | { type: 'TICK'; payload: { deltaAqi: number; decrementTime: boolean } }
  | { type: 'CLEAN_EMISSION'; payload: { aqiReduction: number; scoreIncrease: number } }
  | { type: 'PLANT_TREE'; payload: { scoreIncrease: number } }
  | { type: 'SHOW_TOAST'; payload: string }
  | { type: 'HIDE_TOAST' }
  | { type: 'NEXT_LEVEL' }
  | { type: 'RESTART' };

const initialGameState: GameState = {
  screen: 'START',
  aqi: 50, // Comienza con AQI moderado
  score: 0,
  timeLeft: levels[0].duration,
  currentLevelIndex: 0,
  activeToast: null,
};

function gameReducer(state: GameState, action: Action): GameState {
  const currentLevel = levels[state.currentLevelIndex];

  switch (action.type) {
    case 'START_GAME':
      return {
        ...initialGameState,
        screen: 'PLAYING',
      };
    case 'SET_SCREEN':
      return { ...state, screen: action.payload };
    case 'TICK': {
      if (state.screen !== 'PLAYING') return state;
      
      const newTimeLeft = action.payload.decrementTime ? state.timeLeft - 1 : state.timeLeft;
      let newAqi = state.aqi + action.payload.deltaAqi;
      
      if (newAqi < 0) newAqi = 0;
      if (newAqi > 500) newAqi = 500;

      let nextScreen: ScreenState = state.screen;
      if (newAqi >= currentLevel.thresholdAqi) {
        nextScreen = 'GAMEOVER';
      } else if (newTimeLeft <= 0) {
        nextScreen = 'GAMEOVER';
      }

      return {
        ...state,
        aqi: newAqi,
        timeLeft: newTimeLeft,
        screen: nextScreen,
      };
    }
    case 'CLEAN_EMISSION': {
      const newAqi = Math.max(0, state.aqi - action.payload.aqiReduction);
      const newScore = state.score + action.payload.scoreIncrease;
      return {
        ...state,
        aqi: newAqi,
        score: newScore,
        screen: newScore >= currentLevel.targetScore ? 'VICTORY' : state.screen,
      };
    }
    case 'PLANT_TREE': {
      const newScore = state.score + action.payload.scoreIncrease;
      return {
        ...state,
        score: newScore,
        screen: newScore >= currentLevel.targetScore ? 'VICTORY' : state.screen,
      };
    }
    case 'SHOW_TOAST':
      return { ...state, activeToast: action.payload };
    case 'HIDE_TOAST':
      return { ...state, activeToast: null };
    case 'NEXT_LEVEL': {
      const nextIndex = state.currentLevelIndex + 1;
      if (nextIndex >= levels.length) return state;
      return {
        ...state,
        currentLevelIndex: nextIndex,
        timeLeft: levels[nextIndex].duration,
        screen: 'PLAYING',
        aqi: Math.max(50, state.aqi - 50), // Reduce un poco el AQI como recompensa
      };
    }
    case 'RESTART':
      return { ...initialGameState };
    default:
      return state;
  }
}

interface GameContextProps {
  state: GameState;
  dispatch: React.Dispatch<Action>;
  currentLevel: LevelData;
}

const GameContext = createContext<GameContextProps | undefined>(undefined);

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialGameState);
  
  return (
    <GameContext.Provider value={{ state, dispatch, currentLevel: levels[state.currentLevelIndex] }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
