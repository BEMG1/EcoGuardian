import React from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { Leaf, ArrowRight, Trophy } from 'lucide-react';
import { levels } from '../data/levels';
import { facts } from '../data/facts';

export const VictoryScreen: React.FC = () => {
  const { state, dispatch } = useGame();
  const [highScore, setHighScore] = React.useState(0);
  const fact = React.useMemo(() => facts[Math.floor(Math.random() * facts.length)], []);
  
  const isGameClear = state.currentLevelIndex >= levels.length - 1;

  React.useEffect(() => {
    if (isGameClear) {
      const saved = localStorage.getItem('ecoguardian_highscore') || '0';
      const parsed = parseInt(saved, 10);
      if (state.score > parsed) {
        localStorage.setItem('ecoguardian_highscore', state.score.toString());
        setHighScore(state.score);
      } else {
        setHighScore(parsed);
      }
    }
  }, [state.score, isGameClear]);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full bg-slate-900 relative">
      <div className="absolute inset-0 bg-green-900/20 mix-blend-screen"></div>
      
      <div className="z-10 text-center flex flex-col items-center max-w-xl px-6 bg-slate-800/80 p-10 rounded-3xl border border-slate-700 shadow-2xl backdrop-blur-md">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring" }}
        >
          {isGameClear ? (
            <Trophy className="w-24 h-24 text-yellow-400 mx-auto mb-6" />
          ) : (
            <Leaf className="w-24 h-24 text-green-400 mx-auto mb-6" />
          )}
          <h2 className="text-5xl font-bold text-white mb-2">
            {isGameClear ? '¡Misión Cumplida!' : '¡Nivel Superado!'}
          </h2>
          <p className="text-xl text-green-300 mb-8">
            {isGameClear ? 'Has salvado la ciudad de la contaminación.' : 'El aire comienza a despejarse...'}
          </p>
        </motion.div>

        <div className="w-full bg-slate-900/50 rounded-xl p-6 mb-8 border border-slate-700 flex justify-between">
          <div>
            <p className="text-slate-400 text-sm uppercase tracking-wider mb-1">Puntuación</p>
            <p className="text-3xl font-mono font-bold text-sky-400">{state.score}</p>
            {isGameClear && <p className="text-slate-500 text-[10px] uppercase mt-1">Mejor: {highScore}</p>}
          </div>
          <div className="text-right">
            <p className="text-slate-400 text-sm uppercase tracking-wider mb-1">AQI Final</p>
            <p className="text-3xl font-mono font-bold text-green-400">{Math.floor(state.aqi)}</p>
          </div>
        </div>

        <div className="w-full mb-8 p-4 bg-green-900/30 rounded-lg border border-green-500/30 text-left">
          <p className="text-sm text-green-300 font-semibold mb-1">Consejo Ecológico:</p>
          <p className="text-slate-300 italic text-sm">{fact}</p>
        </div>

        {!isGameClear ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => dispatch({ type: 'NEXT_LEVEL' })}
            className="w-full py-4 bg-green-600 hover:bg-green-500 text-white font-bold text-lg rounded-xl flex items-center justify-center space-x-2 transition-colors shadow-lg shadow-green-900/50"
          >
            <span>Siguiente Nivel</span>
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        ) : (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => dispatch({ type: 'RESTART' })}
            className="w-full py-4 bg-sky-600 hover:bg-sky-500 text-white font-bold text-lg rounded-xl flex items-center justify-center space-x-2 transition-colors shadow-lg shadow-sky-900/50"
          >
            <span>Jugar de Nuevo</span>
          </motion.button>
        )}
      </div>
    </div>
  );
};
