import React from 'react';
import { motion } from 'framer-motion';
import { TreePine } from 'lucide-react';

interface TreeProps {
  x: number;
  y: number;
}

export const Tree: React.FC<TreeProps> = ({ x, y }) => {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0, y: 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      transition={{ type: "spring", bounce: 0.6 }}
      style={{ left: `${x}%`, top: `${y}%` }}
      className="absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
    >
      <TreePine className="w-16 h-16 text-green-500 fill-green-700 drop-shadow-md" />
    </motion.div>
  );
};
