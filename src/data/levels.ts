export interface LevelData {
  id: number;
  duration: number; // en segundos
  spawnRate: number; // milisegundos entre apariciones
  aqiIncreaseRate: number; // cuánto sube el AQI base cada segundo por culpa de la ciudad
  thresholdAqi: number; // Si pasas este límite, pierdes
  targetScore: number; // Puntuación para ganar el nivel
  entityTypes: ('vehicle' | 'factory' | 'fire')[];
  treesNeededForBonus?: number;
}

export const levels: LevelData[] = [
  {
    id: 1,
    duration: 60,
    spawnRate: 1000,
    aqiIncreaseRate: 1,
    thresholdAqi: 200,
    targetScore: 500,
    entityTypes: ['vehicle'],
  },
  {
    id: 2,
    duration: 90,
    spawnRate: 700,
    aqiIncreaseRate: 2,
    thresholdAqi: 250,
    targetScore: 1000,
    entityTypes: ['vehicle', 'factory'],
  },
  {
    id: 3,
    duration: 120,
    spawnRate: 500,
    aqiIncreaseRate: 3,
    thresholdAqi: 300,
    targetScore: 1500,
    entityTypes: ['vehicle', 'factory', 'fire'],
  }
];
