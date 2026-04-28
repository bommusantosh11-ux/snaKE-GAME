/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Direction, Point } from '../types';
import { GRID_SIZE, INITIAL_SNAKE } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCw } from 'lucide-react';

interface SnakeGameProps {
  onScoreChange: (score: number) => void;
}

const SnakeGame: React.FC<SnakeGameProps> = ({ onScoreChange }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(Direction.UP);
  const [nextDirection, setNextDirection] = useState<Direction>(Direction.UP);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isColliding = currentSnake.some(p => p.x === newFood!.x && p.y === newFood!.y);
      if (!isColliding) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(Direction.UP);
    setNextDirection(Direction.UP);
    setFood(generateFood(INITIAL_SNAKE));
    setIsGameOver(false);
    setScore(0);
    onScoreChange(0);
    setGameStarted(true);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== Direction.DOWN) setNextDirection(Direction.UP); break;
        case 'ArrowDown': if (direction !== Direction.UP) setNextDirection(Direction.DOWN); break;
        case 'ArrowLeft': if (direction !== Direction.RIGHT) setNextDirection(Direction.LEFT); break;
        case 'ArrowRight': if (direction !== Direction.LEFT) setNextDirection(Direction.RIGHT); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (!gameStarted || isGameOver) return;

    const moveSnake = () => {
      setDirection(nextDirection);
      const head = { ...snake[0] };
      switch (nextDirection) {
        case Direction.UP: head.y -= 1; break;
        case Direction.DOWN: head.y += 1; break;
        case Direction.LEFT: head.x -= 1; break;
        case Direction.RIGHT: head.x += 1; break;
      }

      // Wall collision
      if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        setIsGameOver(true);
        return;
      }

      // Self collision
      if (snake.some(p => p.x === head.x && p.y === head.y)) {
        setIsGameOver(true);
        return;
      }

      const newSnake = [head, ...snake];
      if (head.x === food.x && head.y === food.y) {
        setScore(s => {
          const newScore = s + 10;
          onScoreChange(newScore);
          if (newScore > highScore) setHighScore(newScore);
          return newScore;
        });
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }
      setSnake(newSnake);
    };

    const gameLoop = setInterval(moveSnake, 150);
    return () => clearInterval(gameLoop);
  }, [gameStarted, isGameOver, snake, food, nextDirection, generateFood, onScoreChange, highScore]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear canvas
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Grid
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw Snake
    snake.forEach((segment, i) => {
      const isHead = i === 0;
      ctx.fillStyle = isHead ? '#00f7ff' : '#00a2ff';
      ctx.shadowBlur = 10;
      ctx.shadowColor = isHead ? '#00f7ff' : '#00a2ff';
      
      const x = segment.x * cellSize + 2;
      const y = segment.y * cellSize + 2;
      const size = cellSize - 4;
      
      ctx.beginPath();
      ctx.roundRect(x, y, size, size, 4);
      ctx.fill();
    });

    // Draw Food
    ctx.fillStyle = '#ff0055';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff0055';
    const foodX = food.x * cellSize + cellSize / 2;
    const foodY = food.y * cellSize + cellSize / 2;
    ctx.beginPath();
    ctx.arc(foodX, foodY, cellSize / 3, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.shadowBlur = 0;
  }, [snake, food]);

  return (
    <div id="game-container" className="relative">
      {/* Glitch borders */}
      <div className="absolute -top-1 -left-1 w-[calc(100%+8px)] h-[calc(100%+8px)] border-2 border-neon-magenta shadow-[0_0_15px_#ff00ff] opacity-50 pointer-events-none" />
      <div className="absolute -top-2 -left-2 w-[calc(100%+4px)] h-[calc(100%+4px)] border border-neon-cyan shadow-[0_0_15px_#00f7ff] opacity-30 pointer-events-none animate-pulse" />

      <div className="relative bg-black overflow-hidden border border-zinc-800">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className={`w-full aspect-square transition-all duration-75 ${isGameOver ? 'invert sepia saturate-[20] hue-rotate-180 brightness-50 blur-[1px]' : ''}`}
          id="game-canvas"
        />
        
        {/* Dynamic Scanline Glitch Overlay */}
        {gameStarted && !isGameOver && (
          <motion.div 
            className="absolute top-0 left-0 w-full h-[2px] bg-neon-cyan/50 z-20 pointer-events-none"
            animate={{ top: ['0%', '100%'] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
        )}

        <AnimatePresence>
          {(!gameStarted || isGameOver) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center p-6 text-center z-30"
            >
              <div className="absolute inset-0 noise-bg opacity-10 pointer-events-none" />
              
              {!gameStarted ? (
                <>
                  <h2 className="text-2xl font-pixel text-neon-cyan mb-6 glitch-text" data-text="NEURON_SNAKE_v1">
                    NEURON_SNAKE_v1
                  </h2>
                  <div className="space-y-4 mb-8 font-mono text-[10px] text-zinc-500 uppercase tracking-widest leading-loose">
                    <p>&gt; LOADED_CORE_MODULES: OK</p>
                    <p>&gt; UPLINK_ESTABLISHED: OK</p>
                    <p>&gt; TARGET: CONSUME_FRAGMENTS</p>
                  </div>
                  <button
                    onClick={resetGame}
                    className="px-10 py-4 bg-transparent border-2 border-neon-cyan text-neon-cyan font-pixel text-xs hover:bg-neon-cyan hover:text-black transition-all shadow-[4px_4px_0_0_#ff00ff] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                    id="start-button"
                  >
                    BOOT_UP
                  </button>
                </>
              ) : (
                <>
                  <div className="mb-4 text-neon-magenta animate-pulse">
                    <Trophy className="w-12 h-12" />
                  </div>
                  <h2 className="text-3xl font-pixel text-red-600 mb-2 glitch-text tracking-tighter" data-text="FATAL_EXCEPTION">
                    FATAL_EXCEPTION
                  </h2>
                  <p className="text-xs font-pixel text-neon-magenta mb-8 uppercase tracking-widest animate-bounce">
                    Runtime: {score}ms
                  </p>
                  <button
                    onClick={resetGame}
                    className="flex items-center gap-4 px-8 py-4 bg-neon-magenta text-black font-pixel text-xs hover:bg-white transition-all shadow-[4px_4px_0_0_#00f7ff] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                    id="retry-button"
                  >
                    <RefreshCw className="w-4 h-4" />
                    RELOAD_SYSTEM
                  </button>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="absolute top-4 left-4 pointer-events-none z-20">
          <div className="bg-black border border-neon-cyan px-3 py-2">
            <span className="text-[8px] font-pixel text-neon-cyan uppercase block mb-1">STREAK_HIGH</span>
            <div className="text-lg font-pixel text-white leading-none">{highScore}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SnakeGame;
