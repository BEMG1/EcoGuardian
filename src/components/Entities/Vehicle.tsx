import React from 'react';
import { motion } from 'framer-motion';
import { Car, Zap } from 'lucide-react';

interface VehicleProps {
  x: number;
  y: number;
  cleaned: boolean;
  onClick: () => void;
}

export const Vehicle: React.FC<VehicleProps> = ({ x, y, cleaned, onClick }) => {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1, x: [`${x}%`, `${x > 50 ? x - 10 : x + 10}%`, `${x}%`] }}
      transition={{ x: { duration: 10, repeat: Infinity, ease: "linear" } }}
      style={{ left: `${x}%`, top: `${y}%` }}
      className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2"
      onClick={(e) => { e.stopPropagation(); onClick(); }}
    >
      <div className="relative group">
        {!cleaned ? (
          <>
            <motion.div 
              animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.2, 1], y: [-5, -15, -5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute -top-4 -right-4 w-8 h-8 bg-slate-600 rounded-full blur-md opacity-80"
            />
            <Car className="w-12 h-12 text-slate-400 group-hover:text-red-400 transition-colors" />
          </>
        ) : (
          <motion.div
            initial={{ scale: 0.5 }}
            animate={{ scale: 1.2, opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Zap className="w-12 h-12 text-sky-400 fill-sky-400" />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};
