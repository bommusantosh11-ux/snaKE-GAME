/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Track } from '../types';
import { Play, Pause, SkipForward, SkipBack, Volume2, AudioLines } from 'lucide-react';
import { motion } from 'motion/react';

interface MusicPlayerProps {
  tracks: Track[];
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({ tracks }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = tracks[currentIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleEnded = () => {
    handleNext();
  };

  const handleTogglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % tracks.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
    setProgress(0);
  };

  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const width = rect.width;
      const percentage = x / width;
      audioRef.current.currentTime = percentage * audioRef.current.duration;
    }
  };

  return (
    <div id="music-player" className="bg-black border-2 border-neon-magenta p-6 shadow-[8px_8px_0_0_#00f7ff] overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full noise-bg opacity-[0.05] pointer-events-none" />
      
      <audio
        ref={audioRef}
        src={currentTrack.audioUrl}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      <div className="flex flex-col gap-6 relative z-10">
        <div className="flex gap-6 items-start">
          <div className="relative flex-shrink-0">
            <div className="w-28 h-28 border-2 border-neon-cyan p-1 bg-black relative">
              <img
                src={currentTrack.coverUrl}
                alt={currentTrack.title}
                className={`w-full h-full object-cover transition-all ${isPlaying ? 'hue-rotate-90 contrast-125' : 'grayscale'}`}
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-0 left-0 w-full h-full border border-white/20 pointer-events-none" />
              {isPlaying && (
                <motion.div 
                  className="absolute inset-0 bg-neon-magenta/20"
                  animate={{ opacity: [0, 0.4, 0] }}
                  transition={{ duration: 0.2, repeat: Infinity }}
                />
              )}
            </div>
          </div>

          <div className="flex-grow min-w-0">
            <div className="mb-4">
              <h3 className="text-lg font-pixel text-neon-cyan leading-tight mb-2 truncate uppercase glitch-text" data-text={currentTrack.title}>
                {currentTrack.title}
              </h3>
              <p className="text-xs font-pixel text-neon-magenta uppercase tracking-tighter">
                &gt; {currentTrack.artist}
              </p>
            </div>
            
            <div className="flex items-center gap-2 text-[10px] font-pixel text-zinc-500 uppercase">
              <span className="text-neon-cyan">AUDIO_LOCK</span>
              <span className="animate-pulse">|||</span>
              <span>BUFFERING...</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div 
            className="h-4 w-full bg-zinc-900 border border-zinc-700 cursor-pointer relative group/progress overflow-hidden"
            onClick={seek}
          >
            <div 
              className="h-full bg-neon-cyan relative shadow-[0_0_15px_#00f7ff]"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute right-0 top-0 h-full w-2 bg-white animate-pulse" />
            </div>
            {/* Progress glitch effect */}
            {isPlaying && (
              <motion.div 
                className="absolute top-0 h-full w-4 bg-neon-magenta/30"
                animate={{ left: ['0%', '100%', '0%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
            )}
          </div>

          <div className="flex items-center justify-between font-pixel">
            <div className="flex items-center gap-4">
              <button 
                onClick={handlePrev}
                className="text-neon-cyan hover:text-white transition-colors"
                id="prev-track"
              >
                [PREV]
              </button>
              <button 
                onClick={handleTogglePlay}
                className="px-6 py-2 bg-neon-magenta text-black hover:bg-white transition-all shadow-[4px_4px_0_0_#00f7ff] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none font-pixel text-xs"
                id="play-pause"
              >
                {isPlaying ? 'PAUSE' : 'LEVEL_START'}
              </button>
              <button 
                onClick={handleNext}
                className="text-neon-cyan hover:text-white transition-colors"
                id="next-track"
              >
                [NEXT]
              </button>
            </div>

            <div className="flex items-center gap-2 text-[10px] text-neon-magenta/50">
              <Volume2 className="w-4 h-4" />
              <span className="hidden sm:inline">0x7F</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
