
import React, { useState, useCallback, useRef } from 'react';
import { GameState, GameStatus, GameEvent, EventOutcome, GameResult } from './types';
import { INITIAL_GAME_STATE, FORECAST_COST } from './constants';
import { generateGameEvent, resolvePlayerAction, getStrategicForecast, summarizeCurrentState, generateGameDebrief } from './services/geminiService';
import { soundService } from './services/soundService';
import StatusBar from './components/StatusBar';
import EventCard from './components/EventCard';
import OutcomeModal from './components/OutcomeModal';
import WelcomeScreen from './components/WelcomeScreen';
import InstructionsModal from './components/InstructionsModal';
import LoadingSpinner from './components/LoadingSpinner';
import GameOverModal from './components/GameOverModal';
import HistoryChart from './components/HistoryChart';
import Logo from './components/Logo';
import ForecastModal from './components/ForecastModal';
import StateSummary from './components/StateSummary';
import PauseModal from './components/PauseModal';
import SetupScreen from './components/SetupScreen';

const PauseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export default function App() {
  const [gameState, setGameState] = useState<GameState>(INITIAL_GAME_STATE);
  const [initialSettings, setInitialSettings] = useState<GameState>(INITIAL_GAME_STATE);
  const [gameStatus, setGameStatus] = useState<GameStatus>(GameStatus.Idle);
  const [currentEvent, setCurrentEvent] = useState<GameEvent | null>(null);
  const [turnOutcome, setTurnOutcome] = useState<EventOutcome | null>(null);
  const [gameResult, setGameResult] = useState<GameResult | null>(null);
  const [loadingMessage, setLoadingMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<GameState[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [forecast, setForecast] = useState<string[] | null>(null);
  const [isForecastVisible, setIsForecastVisible] = useState<boolean>(false);
  const [summary, setSummary] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const audioInitialized = useRef(false);

  const fetchNextEvent = useCallback(async (currentState: GameState) => {
    setLoadingMessage('Generating market event...');
    setError(null);
    try {
      const event = await generateGameEvent(currentState);
      setCurrentEvent(event);
      setGameStatus(GameStatus.Playing);
    } catch (err) {
      setError('Failed to generate a new market event. Please try again.');
      console.error(err);
    } finally {
      setLoadingMessage(null);
    }
  }, []);

  const handleGameSetup = (settings: GameState) => {
    setInitialSettings(settings);
    setGameStatus(GameStatus.Welcome);
  };

  const handleShowInstructions = () => {
    setGameStatus(GameStatus.Instructions);
  };

  const handleTogglePause = () => {
    soundService.play('choice');
    setIsPaused(p => !p);
  };

  const startGame = useCallback(() => {
    if (!audioInitialized.current) {
        soundService.init();
        audioInitialized.current = true;
    }
    soundService.play('start');

    setGameState(initialSettings);
    setCurrentEvent(null);
    setTurnOutcome(null);
    setGameResult(null);
    setHistory([initialSettings]);
    setShowHistory(false);
    setForecast(null);
    setIsForecastVisible(false);
    setSummary(null);
    setIsPaused(false);
    fetchNextEvent(initialSettings);
  }, [fetchNextEvent, initialSettings]);

  const handlePlayerChoice = async (choice: string) => {
    if (!currentEvent) return;

    soundService.play('choice');
    setLoadingMessage('Processing your decision...');
    setError(null);
    setSummary(null);
    try {
      const outcome = await resolvePlayerAction(gameState, currentEvent.description, choice);
      
      soundService.play('turnResolve');
      setTurnOutcome(outcome);
      
      setGameState(prev => {
        const newCash = prev.cash + outcome.cashChange;
        const newInventory = Math.max(0, prev.inventory + outcome.inventoryChange);
        const newDemand = Math.max(0, prev.demand + outcome.demandChange);
        const newReputation = Math.max(0, Math.min(100, prev.reputation + outcome.reputationChange));
        
        return {
          ...prev,
          cash: newCash,
          inventory: newInventory,
          demand: newDemand,
          reputation: newReputation,
        };
      });

      setGameStatus(GameStatus.TurnEnd);
    } catch (err) {
      setError('There was an issue processing your decision. Please try again.');
      console.error(err);
    } finally {
      setLoadingMessage(null);
    }
  };

  const handleGetForecast = async () => {
    if (gameState.cash < FORECAST_COST) return;

    setLoadingMessage('Retrieving market forecast...');
    setError(null);
    setSummary(null);
    
    setGameState(prev => ({ ...prev, cash: prev.cash - FORECAST_COST }));

    try {
        const forecastData = await getStrategicForecast(gameState);
        setForecast(forecastData);
        setIsForecastVisible(true);
    } catch (err) {
        setError('Could not retrieve market forecast. The fee has been refunded.');
        setGameState(prev => ({ ...prev, cash: prev.cash + FORECAST_COST }));
        console.error(err);
    } finally {
        setLoadingMessage(null);
    }
  };

  const handleGetSummary = async () => {
    setLoadingMessage('Analyzing your position...');
    setError(null);
    setSummary(null);

    try {
        const summaryText = await summarizeCurrentState(gameState);
        setSummary(summaryText);
    } catch (err) {
        setError('Could not retrieve position analysis.');
        console.error(err);
    } finally {
        setLoadingMessage(null);
    }
  };

  const handleNextTurn = () => {
    setTurnOutcome(null);
    setSummary(null);

    const triggerGameOver = async (win: boolean, message: string, finalState: GameState, fullHistory: GameState[]) => {
      soundService.play(win ? 'gameOverWin' : 'gameOverLose');
      
      const initialResult: GameResult = { win, message };
      setGameResult(initialResult);
      setGameStatus(GameStatus.GameOver);

      try {
        const debrief = await generateGameDebrief(fullHistory);
        setGameResult({ ...initialResult, debrief });
      } catch (err) {
        console.error("Failed to generate game debrief:", err);
      }
    };
    
    if (gameState.cash < 0) {
        triggerGameOver(false, "Your company went bankrupt! Better luck next time.", gameState, [...history, gameState]);
        return;
    }

    const nextTurn = gameState.turn + 1;

    if (nextTurn > gameState.maxTurns) {
        if (gameState.cash >= gameState.profitTarget) {
            triggerGameOver(true, `Congratulations! You've exceeded the profit target of $${gameState.profitTarget.toLocaleString()} and built a successful company!`, gameState, [...history, gameState]);
        } else {
            triggerGameOver(false, `The fiscal year is over. You didn't meet the profit target of $${gameState.profitTarget.toLocaleString()}. The board is... disappointed.`, gameState, [...history, gameState]);
        }
        setGameStatus(GameStatus.GameOver);
        return;
    }

    const updatedState = { ...gameState, turn: nextTurn };
    setHistory(prev => [...prev, updatedState]);
    setGameState(updatedState);
    fetchNextEvent(updatedState);
  };


  return (
    <div className="bg-slate-900 text-slate-200 min-h-screen flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto relative">
        {(gameStatus === GameStatus.Playing || gameStatus === GameStatus.TurnEnd) && (
            <button
                onClick={handleTogglePause}
                className="absolute top-2 right-2 z-20 p-2 text-slate-500 hover:text-cyan-400 transition-colors rounded-full"
                aria-label="Pause Game"
            >
                <PauseIcon />
            </button>
        )}
        <header className="text-center mb-6">
          <Logo />
           {gameStatus !== GameStatus.Idle && (
            <p className="text-slate-400 mt-2">Your decisions shape the future. Can you lead your company to success?</p>
           )}
        </header>
        
        {gameStatus !== GameStatus.Idle && gameStatus !== GameStatus.Welcome && gameStatus !== GameStatus.Instructions && <StatusBar gameState={gameState} />}

        <main className="mt-8">
          {error && <div className="bg-red-500/20 text-red-300 p-4 rounded-lg mb-4">{error}</div>}

          {gameStatus === GameStatus.Playing && (
            <div className="flex justify-center flex-wrap gap-4 mb-6">
              {history.length > 1 && (
                <button
                  onClick={() => setShowHistory(s => !s)}
                  className="px-4 py-2 text-sm font-medium text-cyan-300 bg-slate-800 border border-slate-700 rounded-lg hover:bg-slate-700/80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-500 transition-all disabled:opacity-50"
                  aria-expanded={showHistory}
                  aria-controls="history-chart"
                  disabled={!!loadingMessage || isPaused}
                >
                  {showHistory ? 'Hide' : 'Show'} Historical Trends
                </button>
              )}
               <button
                  onClick={handleGetForecast}
                  className="px-4 py-2 text-sm font-medium text-amber-300 bg-slate-800 border border-slate-700 rounded-lg hover:bg-slate-700/80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-amber-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={gameState.cash < FORECAST_COST || !!loadingMessage || isPaused}
                  title={gameState.cash < FORECAST_COST ? "Not enough cash for forecast" : "Get market intelligence"}
                >
                  Get Strategic Forecast (${FORECAST_COST.toLocaleString()})
                </button>
                <button
                  onClick={handleGetSummary}
                  className="px-4 py-2 text-sm font-medium text-purple-300 bg-slate-800 border border-slate-700 rounded-lg hover:bg-slate-700/80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-purple-500 transition-all disabled:opacity-50"
                  disabled={!!loadingMessage || isPaused}
                  title="Get an AI summary of your current position"
                >
                  Analyze Position
                </button>
            </div>
          )}
          
          {showHistory && history.length > 1 && (
            <div id="history-chart">
              <HistoryChart history={history} />
            </div>
          )}

          {summary && <StateSummary summary={summary} onClose={() => setSummary(null)} />}

          {gameStatus === GameStatus.Idle && <SetupScreen onGameSetup={handleGameSetup} />}
          {gameStatus === GameStatus.Welcome && <WelcomeScreen onStart={handleShowInstructions} settings={initialSettings} />}
          {gameStatus === GameStatus.Instructions && <InstructionsModal onStartGame={startGame} settings={initialSettings} />}

          {loadingMessage && <div className="flex justify-center p-10"><LoadingSpinner message={loadingMessage} /></div>}

          {!loadingMessage && gameStatus === GameStatus.Playing && currentEvent && (
            <EventCard event={currentEvent} onChoice={handlePlayerChoice} disabled={isPaused} />
          )}

          {gameStatus === GameStatus.TurnEnd && turnOutcome && (
            <OutcomeModal outcome={turnOutcome} onNextTurn={handleNextTurn} />
          )}

          {isForecastVisible && forecast && (
            <ForecastModal forecasts={forecast} onClose={() => setIsForecastVisible(false)} />
          )}

          {gameStatus === GameStatus.GameOver && gameResult && (
              <GameOverModal result={gameResult} onRestart={() => setGameStatus(GameStatus.Idle)} />
          )}

          {isPaused && <PauseModal onResume={handleTogglePause} />}
        </main>
      </div>
    </div>
  );
}
