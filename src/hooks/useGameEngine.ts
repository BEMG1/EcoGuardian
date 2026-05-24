import { useEffect, useRef, useState } from 'react';
import { useGame } from '../context/GameContext';

export interface GameEntity {
  id: string;
  type: 'vehicle' | 'factory' | 'fire';
  x: number;
  y: number;
  cleaned: boolean;
}

export interface TreeEntity {
  id: string;
  x: number;
  y: number;
}

export function useGameEngine() {
  const { state, dispatch, currentLevel } = useGame();
  const [entities, setEntities] = useState<GameEntity[]>([]);
  const [trees, setTrees] = useState<TreeEntity[]>([]);
  const [treeCooldown, setTreeCooldown] = useState(0);
  
  const lastTick = useRef<number>(Date.now());
  const lastSpawn = useRef<number>(Date.now());

  useEffect(() => {
    if (state.screen !== 'PLAYING') return;

    const gameLoop = setInterval(() => {
      const now = Date.now();
      const delta = now - lastTick.current;
      
      // Cada segundo exacto
      if (delta >= 1000) {
        // Reducción pasiva por árboles (ej. 0.5 AQI por árbol por segundo)
        const passiveReduction = trees.length * 0.5;
        // Aumento base por ciudad + aumento por entidades sin limpiar
        const activePolluters = entities.filter(e => !e.cleaned).length;
        const totalIncrease = currentLevel.aqiIncreaseRate + (activePolluters * 0.5);
        
        const deltaAqi = totalIncrease - passiveReduction;

        dispatch({ type: 'TICK', payload: { deltaAqi, decrementTime: true } });
        
        setTreeCooldown(prev => Math.max(0, prev - 1));

        lastTick.current = now;
      }

      // Lógica de Spawn
      if (now - lastSpawn.current >= currentLevel.spawnRate) {
        const type = currentLevel.entityTypes[Math.floor(Math.random() * currentLevel.entityTypes.length)];
        const newEntity: GameEntity = {
          id: Math.random().toString(36).substr(2, 9),
          type,
          x: Math.random() * 80 + 10, // 10% a 90%
          y: Math.random() * 60 + 20, // 20% a 80% (evita HUD)
          cleaned: false,
        };
        setEntities(prev => [...prev, newEntity]);
        lastSpawn.current = now;
      }

    }, 100);

    return () => clearInterval(gameLoop);
  }, [state.screen, currentLevel, entities, trees, dispatch]);

  const handleCleanEntity = (id: string, type: string) => {
    setEntities(prev => prev.map(e => e.id === id ? { ...e, cleaned: true } : e));
    
    let scoreIncrease = 15;
    if (type === 'factory') scoreIncrease = 25;
    if (type === 'fire') scoreIncrease = 50;

    dispatch({ type: 'CLEAN_EMISSION', payload: { aqiReduction: 5, scoreIncrease } });
    
    // Limpiar de la pantalla después de la animación
    setTimeout(() => {
      setEntities(prev => prev.filter(e => e.id !== id));
    }, 1000);
  };

  const handlePlantTree = (e: React.MouseEvent) => {
    if (treeCooldown > 0) return;

    // Si hace click en una zona libre del GameArea, planta un árbol
    // Necesitamos el contenedor para sacar coords relativas
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    const newTree: TreeEntity = {
      id: Math.random().toString(36).substr(2, 9),
      x,
      y
    };
    setTrees(prev => [...prev, newTree]);
    setTreeCooldown(5); // 5 segundos de cooldown
    dispatch({ type: 'PLANT_TREE', payload: { scoreIncrease: 75 } });
  };

  return { entities, trees, treeCooldown, handleCleanEntity, handlePlantTree };
}
