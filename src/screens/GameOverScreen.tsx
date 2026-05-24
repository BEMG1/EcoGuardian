import React from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { facts } from '../data/facts';

export const GameOverScreen: React.FC = () => {
  const { state, dispatch } = useGame();
  const [highScore, setHighScore] = React.useState(0);
  
  React.useEffect(() => {
    const saved = localStorage.getItem('ecoguardian_highscore') || '0';
    const parsed = parseInt(saved, 10);
    if (state.score > parsed) {
      localStorage.setItem('ecoguardian_highscore', state.score.toString());
      setHighScore(state.score);
    } else {
      setHighScore(parsed);
    }
  }, [state.score]);

  // Random fact
  const fact = React.useMemo(() => facts[Math.floor(Math.random() * facts.length)], []);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full bg-slate-900 relative">
      <div className="absolute inset-0 bg-red-900/20 mix-blend-multiply"></div>
      
      <div className="z-10 text-center flex flex-col items-center max-w-xl px-6 bg-slate-800/80 p-10 rounded-3xl border border-slate-700 shadow-2xl backdrop-blur-md">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring" }}
        >
          <AlertTriangle className="w-24 h-24 text-red-500 mx-auto mb-6" />
          <h2 className="text-5xl font-bold text-white mb-2">¡Niveles Críticos!</h2>
          <p className="text-xl text-red-300 mb-8">El aire se ha vuelto demasiado tóxico.</p>
        </motion.div>

        <div className="w-full bg-slate-900/50 rounded-xl p-6 mb-8 border border-slate-700">
          <p className="text-slate-400 text-sm uppercase tracking-wider mb-2">Puntuación Final</p>
          <p className="text-4xl font-mono font-bold text-sky-400 mb-2">{state.score}</p>
          <p className="text-slate-500 text-xs uppercase tracking-wider">Mejor Puntuación: {highScore}</p>
        </div>

        <div className="mb-8 p-4 bg-sky-900/30 rounded-lg border border-sky-500/30 text-left">
          <p className="text-sm text-sky-300 font-semibold mb-1">¿Sabías que...?</p>
          <p className="text-slate-300 italic">{fact}</p>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => dispatch({ type: 'RESTART' })}
          className="w-full py-4 bg-slate-700 hover:bg-slate-600 text-white font-bold text-lg rounded-xl flex items-center justify-center space-x-2 transition-colors"
        >
          <RotateCcw className="w-5 h-5" />
          <span>Intentar de nuevo</span>
        </motion.button>
      </div>
    </div>
  );
};
