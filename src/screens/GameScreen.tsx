import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { useGameEngine } from '../hooks/useGameEngine';
import { Vehicle } from '../components/Entities/Vehicle';
import { Factory } from '../components/Entities/Factory';
import { Fire } from '../components/Entities/Fire';
import { Tree } from '../components/Entities/Tree';
import { TreePine } from 'lucide-react';

export const GameScreen: React.FC = () => {
  const { state, currentLevel } = useGame();
  const { entities, trees, treeCooldown, handleCleanEntity, handlePlantTree } = useGameEngine();

  // Color de AQI
  let aqiColor = 'bg-green-500';
  let smogOpacity = 0;
  let bgFilter = 'saturate(100%)';
  if (state.aqi > 50) { aqiColor = 'bg-yellow-500'; smogOpacity = 0.2; bgFilter = 'saturate(90%)'; }
  if (state.aqi > 100) { aqiColor = 'bg-orange-500'; smogOpacity = 0.4; bgFilter = 'saturate(70%)'; }
  if (state.aqi > 150) { aqiColor = 'bg-red-500'; smogOpacity = 0.6; bgFilter = 'saturate(50%) sepia(20%)'; }
  if (state.aqi > 200) { aqiColor = 'bg-purple-600'; smogOpacity = 0.8; bgFilter = 'saturate(30%) sepia(40%)'; }

  const aqiPercentage = (state.aqi / currentLevel.thresholdAqi) * 100;
  
  const minutes = Math.floor(state.timeLeft / 60);
  const seconds = state.timeLeft % 60;

  return (
    <div className="w-full h-full relative overflow-hidden bg-slate-800">
      
      {/* Fondo de ciudad estilo mapa top-down simple */}
      <div 
        className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cartographer.png')] bg-slate-700 transition-all duration-1000"
        style={{ filter: bgFilter }}
      />
      
      {/* Game Area interactiva */}
      <div 
        className="absolute inset-0 cursor-crosshair"
        onClick={handlePlantTree}
      >
        {trees.map(tree => (
          <Tree key={tree.id} x={tree.x} y={tree.y} />
        ))}

        {entities.map(entity => {
          if (entity.type === 'vehicle') return <Vehicle key={entity.id} {...entity} onClick={() => handleCleanEntity(entity.id, entity.type)} />;
          if (entity.type === 'factory') return <Factory key={entity.id} {...entity} onClick={() => handleCleanEntity(entity.id, entity.type)} />;
          if (entity.type === 'fire') return <Fire key={entity.id} {...entity} onClick={() => handleCleanEntity(entity.id, entity.type)} />;
          return null;
        })}
      </div>

      {/* Capa de Smog que oscurece la pantalla */}
      <div 
        className="absolute inset-0 bg-slate-900 pointer-events-none transition-opacity duration-1000 mix-blend-multiply"
        style={{ opacity: smogOpacity }}
      />
      <div 
        className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/smoke.png')] pointer-events-none mix-blend-overlay transition-opacity duration-1000"
        style={{ opacity: smogOpacity }}
      />

      {/* HUD Superior */}
      <div className="absolute top-0 left-0 w-full p-4 pointer-events-none z-50">
        <div className="max-w-4xl mx-auto flex justify-between items-center bg-slate-900/80 p-4 rounded-2xl backdrop-blur-md border border-slate-700 shadow-xl pointer-events-auto">
          
          <div className="flex-1">
            <p className="text-slate-400 text-xs font-bold uppercase mb-1">Nivel {currentLevel.id}</p>
            <p className="text-2xl font-mono text-white">
              {minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
            </p>
          </div>

          <div className="flex-2 w-full px-8">
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-slate-300">AQI (Calidad del Aire)</span>
              <span className="text-slate-300">{Math.floor(state.aqi)} / {currentLevel.thresholdAqi} MAX</span>
            </div>
            <div className="h-4 w-full bg-slate-700 rounded-full overflow-hidden relative">
              <motion.div 
                className={`h-full ${aqiColor}`}
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, aqiPercentage)}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          <div className="flex-1 text-right">
            <p className="text-slate-400 text-xs font-bold uppercase mb-1">Puntos</p>
            <p className="text-2xl font-mono text-sky-400">{state.score} <span className="text-sm text-slate-500">/ {currentLevel.targetScore}</span></p>
          </div>
        </div>
      </div>

      {/* Toasts Educativos */}
      <AnimatePresence>
        {state.activeToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2 bg-sky-900/90 border border-sky-500 text-sky-100 px-6 py-3 rounded-full shadow-2xl backdrop-blur-md font-semibold z-50 pointer-events-none"
          >
            {state.activeToast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tree Cooldown Indicator */}
      <div className="absolute bottom-6 left-6 pointer-events-none z-40 flex items-center gap-3 bg-slate-900/80 p-3 rounded-full border border-slate-700 backdrop-blur-md shadow-xl">
        <div className="relative w-12 h-12 rounded-full flex items-center justify-center bg-slate-800">
          <TreePine className={`w-6 h-6 ${treeCooldown === 0 ? 'text-green-500' : 'text-slate-500'}`} />
          {treeCooldown > 0 && (
            <div className="absolute inset-0 rounded-full border-2 border-slate-600 flex items-center justify-center bg-slate-900/70">
              <span className="text-sm font-bold text-white">{treeCooldown}</span>
            </div>
          )}
          {treeCooldown === 0 && (
            <motion.div 
              animate={{ opacity: [0, 1, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-full border-2 border-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]"
            />
          )}
        </div>
        <div className="pr-2">
          <p className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-0.5">Plantar</p>
          <p className={`text-[10px] ${treeCooldown === 0 ? 'text-green-400' : 'text-slate-500'}`}>
            {treeCooldown === 0 ? '¡Listo!' : 'Esperando...'}
          </p>
        </div>
      </div>

    </div>
  );
};
