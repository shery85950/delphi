export interface Model {
  id: string;
  name: string;
  type: string;
  basePrice: number;
  trend: number; // Percentage
  description: string;
  color: string;
}

export interface DemoState {
  step: number; // 0: Choose, 1: Buy, 2: Compete, 3: Reward
  selectedModelId: string | null;
  models: Model[];
  simulationData: { name: string; score: number }[];
  chartData: { time: string; value: number }[];
}

export type FeatureIcon = 'search' | 'shield' | 'trending-up' | 'users' | 'zap' | 'award';
