export interface SimulationStep {
  message: string;
  status: 'idle' | 'loading' | 'success' | 'error';
}

export enum CacheState {
  MISS = 'MISS',
  HIT = 'HIT',
  EMPTY = 'EMPTY',
  FILLED = 'FILLED'
}
