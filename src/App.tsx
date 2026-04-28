/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import NeonBackground from './components/NeonBackground';
import { TRACKS } from './constants';
import { motion } from 'motion/react';
import { Activity, Radio, Cpu } from 'lucide-react';

export default function App() {
  const [currentScore, setCurrentScore] = useState(0);

  return (
    <div className="relative min-h-screen flex flex-col font-sans overflow-x-hidden selection:bg-neon-magenta/30 bg-black">
      <NeonBackground />

      {/* Header */}
      <header className="relative z-10 p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="flex items-center gap-4 border-l-4 border-neon-cyan pl-6"
        >
          <div>
            <h1 className="text-2xl font-display text-white tracking-widest uppercase glitch-text" data-text="NEO_PULSE.OS">
              NEO_PULSE.OS
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="w-2 h-2 bg-neon-cyan animate-pulse" />
              <span className="text-[10px] font-pixel text-neon-cyan/50 tracking-tighter uppercase">KERNEL_REV: 8.0.4</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-neon-magenta text-black px-8 py-2 shadow-[4px_4px_0_0_#00f7ff]"
        >
          <div className="text-[10px] font-pixel uppercase mb-1">DATA_HARVEST</div>
          <div className="text-4xl font-display font-black tracking-tight leading-none">
            {currentScore.toString().padStart(6, '0')}
          </div>
        </motion.div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-grow container mx-auto px-6 py-8 flex flex-col lg:grid lg:grid-cols-[1fr_450px] gap-12 items-center lg:items-start max-w-7xl">
        
        {/* Game Section */}
        <section className="w-full flex flex-col gap-8 order-1">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
            <div className="flex items-center gap-3">
              <Activity className="w-5 h-5 text-neon-magenta" />
              <h2 className="text-xs font-pixel uppercase tracking-widest text-zinc-300">NEURAL_INTERFACE_WINDOW</h2>
            </div>
            <div className="hidden sm:flex gap-1">
              {[...Array(6)].map((_, i) => (
                <div key={i} className={`w-1 h-3 ${i < 4 ? 'bg-neon-cyan' : 'bg-zinc-800'}`} />
              ))}
            </div>
          </div>
          
          <div className="w-full max-w-[500px] mx-auto lg:mx-0">
            <SnakeGame onScoreChange={setCurrentScore} />
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'CPU_LOAD', val: '44%', color: 'text-neon-cyan' },
              { label: 'PING_MS', val: '0.02', color: 'text-neon-magenta' },
              { label: 'MEM_ALLOC', val: '0x3F', color: 'text-white' },
              { label: 'STATUS', val: 'STABLE', color: 'text-green-500' }
            ].map((stat, i) => (
              <div key={i} className="p-4 bg-black border border-zinc-800 flex flex-col gap-1 shadow-[2px_2px_0_0_#333]">
                <span className="text-[8px] font-pixel text-zinc-500 uppercase">{stat.label}</span>
                <span className={`text-sm font-pixel ${stat.color}`}>{stat.val}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Sidebar/Audio Section */}
        <aside className="w-full flex flex-col gap-8 order-2 mb-20 lg:mb-0">
          <div className="flex items-center gap-3 border-b border-zinc-800 pb-4">
            <Radio className="w-5 h-5 text-neon-cyan" />
            <h2 className="text-xs font-pixel uppercase tracking-widest text-zinc-300">SONIC_DISTURBANCE_MODULE</h2>
          </div>

          <MusicPlayer tracks={TRACKS} />

          <div className="bg-zinc-900/30 border-2 border-dashed border-zinc-800 p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-2 text-[8px] font-pixel text-zinc-700">MOD_ID: 1109</div>
            <h3 className="text-[10px] font-pixel text-neon-magenta uppercase mb-6">&gt; MACHINE_LOGS:</h3>
            <p className="text-zinc-500 font-mono text-xs leading-relaxed mb-6 italic">
              "Biological entity detected. Interaction mandatory. The grid pulses with a frequency known only to the architect. Consume the bits. Feed the simulation. Disconnect is not an option."
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-1 bg-neon-cyan/10 text-neon-cyan text-[8px] font-pixel border border-neon-cyan/20">#SYNTH</span>
              <span className="px-2 py-1 bg-neon-magenta/10 text-neon-magenta text-[8px] font-pixel border border-neon-magenta/20">#GLITCH</span>
              <span className="px-2 py-1 bg-white/5 text-white text-[8px] font-pixel border border-white/10 uppercase">#SIMULACRA</span>
            </div>
          </div>
        </aside>
      </main>

      {/* Footer Decoration */}
      <footer className="relative z-10 p-10 flex flex-col md:flex-row items-center justify-between gap-8 border-t-2 border-neon-cyan bg-black">
        <div className="flex gap-8">
          <div className="text-[8px] font-pixel text-zinc-600 uppercase tracking-widest hover:text-neon-cyan transition-colors cursor-help">
            [SYS_INF]
          </div>
          <div className="text-[8px] font-pixel text-zinc-600 uppercase tracking-widest hover:text-neon-magenta transition-colors cursor-help">
            [DATA_RECOVERY]
          </div>
        </div>
        
        <div className="text-[10px] font-pixel text-white/20 uppercase tracking-[0.2em]">
          &copy; MMXXVI // SYNTH_VOID_CORE // EXECUTING...
        </div>

        <div className="flex items-center gap-2">
          <div className="w-32 h-1 bg-zinc-900 overflow-hidden relative">
            <motion.div 
              className="absolute top-0 left-0 h-full w-4 bg-neon-cyan"
              animate={{ left: ['-20%', '120%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
          </div>
          <span className="text-[8px] font-pixel text-neon-cyan animate-pulse">LIVE</span>
        </div>
      </footer>
    </div>
  );
}
