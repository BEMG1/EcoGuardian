import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Droplet } from 'lucide-react';

interface FireProps {
  x: number;
  y: number;
  cleaned: boolean;
  onClick: () => void;
}

export const Fire: React.FC<FireProps> = ({ x, y, cleaned, onClick }) => {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      style={{ left: `${x}%`, top: `${y}%` }}
      className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2"
      onClick={(e) => { e.stopPropagation(); onClick(); }}
    >
      <div className="relative group">
        {!cleaned ? (
          <>
            <motion.div 
              animate={{ opacity: [0.7, 1, 0.7], scale: [1, 1.3, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="absolute -inset-2 bg-red-600/40 rounded-full blur-md"
            />
            <Flame className="w-14 h-14 text-orange-500 fill-orange-500 group-hover:text-yellow-400 transition-colors relative z-10" />
          </>
        ) : (
          <motion.div
            initial={{ scale: 0.5 }}
            animate={{ scale: 1.5, opacity: 0, y: -20 }}
            transition={{ duration: 0.8 }}
          >
            <Droplet className="w-14 h-14 text-blue-400 fill-blue-400" />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};
