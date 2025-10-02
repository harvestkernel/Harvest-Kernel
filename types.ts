
export interface GameState {
  turn: number;
  cash: number;
  inventory: number;
  demand: number;
  reputation: number;
  maxTurns: number;
  profitTarget: number;
}

export enum GameStatus {
  Idle = 'idle',
  Welcome = 'welcome',
  Instructions = 'instructions',
  Playing = 'playing',
  TurnEnd = 'turn-end',
  GameOver = 'game-over',
}

export interface GameEvent {
  description: string;
  choices: string[];
}

export interface EventOutcome {
  narrative: string;
  cashChange: number;
  inventoryChange: number;
  demandChange: number;
  reputationChange: number;
}

export interface GameDebrief {
  strengths: string[];
  weaknesses: string[];
}

export interface GameResult {
    win: boolean;
    message: string;
    debrief?: GameDebrief;
}