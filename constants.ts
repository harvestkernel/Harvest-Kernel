import type { GameState } from './types';

export const DEFAULT_MAX_TURNS = 12;
export const DEFAULT_PROFIT_TARGET = 1500000;
export const FORECAST_COST = 5000;

export const INITIAL_GAME_STATE: GameState = {
  turn: 1,
  cash: 500000,
  inventory: 1000,
  demand: 500,
  reputation: 75,
  maxTurns: DEFAULT_MAX_TURNS,
  profitTarget: DEFAULT_PROFIT_TARGET,
};
