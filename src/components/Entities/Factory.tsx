import React from 'react';
import { motion } from 'framer-motion';
import { Factory as FactoryIcon, ShieldCheck } from 'lucide-react';

interface FactoryProps {
  x: number;
  y: number;
  cleaned: boolean;
  onClick: () => void;
}

export const Factory: React.FC<FactoryProps> = ({ x, y, cleaned, onClick }) => {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0, y: 50 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      style={{ left: `${x}%`, top: `${y}%` }}
      className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2"
      onClick={(e) => { e.stopPropagation(); onClick(); }}
    >
      <div className="relative group">
        {!cleaned ? (
          <>
            <motion.div 
              animate={{ opacity: [0.6, 0.9, 0.6], scale: [1, 1.5, 1], y: [-10, -30, -10] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-8 left-2 w-12 h-12 bg-orange-700/60 rounded-full blur-lg opacity-80"
            />
            <FactoryIcon className="w-16 h-16 text-slate-500 group-hover:text-orange-500 transition-colors" />
          </>
        ) : (
          <motion.div
            initial={{ scale: 0.5 }}
            animate={{ scale: 1.2, opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <ShieldCheck className="w-16 h-16 text-green-400" />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};
