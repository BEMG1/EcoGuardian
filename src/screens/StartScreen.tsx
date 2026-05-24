import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { Wind, Play, Car, Factory, Flame, TreePine, Check } from 'lucide-react';

export const StartScreen: React.FC = () => {
  const { dispatch } = useGame();
  const [showInstructions, setShowInstructions] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full bg-slate-900 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-900"></div>
      
      {/* Decorative background smog */}
      <motion.div 
        className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-screen"
        animate={{ opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="z-10 text-center flex flex-col items-center max-w-2xl px-6">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="mb-8 flex items-center justify-center space-x-4"
        >
          <Wind className="w-16 h-16 text-sky-400" />
          <h1 className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-green-400 drop-shadow-lg">
            EcoGuardian
          </h1>
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-xl text-slate-300 mb-12 leading-relaxed"
        >
          El aire de nuestra ciudad está en peligro. La contaminación vehicular, las fábricas y la deforestación amenazan nuestra salud.
          <br/><br/>
          <span className="font-semibold text-green-400">¡Conviértete en el EcoGuardian y limpia el cielo antes de que sea tarde!</span>
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowInstructions(true)}
          className="group relative px-8 py-4 bg-green-500 hover:bg-green-400 text-white font-bold text-2xl rounded-full shadow-[0_0_20px_rgba(74,222,128,0.5)] transition-all flex items-center space-x-3 overflow-hidden"
        >
          <span className="relative z-10 flex items-center">
            <Play className="w-6 h-6 mr-2 fill-current" />
            Salvar la Ciudad
          </span>
          <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
        </motion.button>
      </div>

      {/* Modal de Instrucciones */}
      <AnimatePresence>
        {showInstructions && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm p-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="bg-slate-800 border border-slate-600 rounded-3xl p-8 max-w-2xl w-full shadow-2xl relative"
            >
              <h2 className="text-3xl font-bold text-white mb-6 text-center">Misión EcoGuardian</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-4 bg-slate-700/50 p-4 rounded-xl">
                  <Car className="w-8 h-8 text-sky-400" />
                  <div className="flex-1">
                    <p className="font-semibold text-white">Moderniza los vehículos</p>
                    <p className="text-sm text-slate-300">Haz clic para reducir sus emisiones en la calle.</p>
                  </div>
                  <span className="font-mono font-bold text-sky-400">+15 pts</span>
                </div>

                <div className="flex items-center space-x-4 bg-slate-700/50 p-4 rounded-xl">
                  <Factory className="w-8 h-8 text-orange-400" />
                  <div className="flex-1">
                    <p className="font-semibold text-white">Instala filtros industriales</p>
                    <p className="text-sm text-slate-300">Haz clic en las fábricas para limpiar su humo.</p>
                  </div>
                  <span className="font-mono font-bold text-orange-400">+25 pts</span>
                </div>

                <div className="flex items-center space-x-4 bg-slate-700/50 p-4 rounded-xl">
                  <Flame className="w-8 h-8 text-red-500" />
                  <div className="flex-1">
                    <p className="font-semibold text-white">Apaga incendios tóxicos</p>
                    <p className="text-sm text-slate-300">Haz clic rápido en la quema de basuras.</p>
                  </div>
                  <span className="font-mono font-bold text-red-500">+50 pts</span>
                </div>

                <div className="flex items-center space-x-4 bg-slate-700/50 p-4 rounded-xl">
                  <TreePine className="w-8 h-8 text-green-500" />
                  <div className="flex-1">
                    <p className="font-semibold text-white">Planta árboles</p>
                    <p className="text-sm text-slate-300">Haz clic en el mapa vacío. ¡Te darán puntos y limpian el aire!</p>
                  </div>
                  <span className="font-mono font-bold text-green-500">+75 pts</span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setShowInstructions(false);
                  dispatch({ type: 'START_GAME' });
                }}
                className="w-full py-4 bg-green-500 hover:bg-green-400 text-white font-bold text-xl rounded-xl flex items-center justify-center space-x-2 transition-colors shadow-lg shadow-green-900/50"
              >
                <Check className="w-6 h-6" />
                <span> ¡Entendido! </span>
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
