/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

const NeonBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-black">
      {/* Noise Texture Overlay */}
      <div className="absolute inset-0 noise-bg opacity-[0.03] z-[1]" />
      
      {/* CRT Scanline Effect */}
      <div className="absolute inset-0 crt-lines z-[2] opacity-[0.05]" />

      {/* Radial Glows */}
      <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-neon-cyan/10 blur-[150px] rounded-full" />
      <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] bg-neon-magenta/10 blur-[150px] rounded-full" />
      
      {/* Heavy Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(to right, #333 1px, transparent 1px),
            linear-gradient(to bottom, #333 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px',
        }}
      />

      {/* Vertical Glitch Bar */}
      <div className="absolute top-0 left-[30%] w-[2px] h-full bg-neon-magenta/20 animate-pulse blur-[1px]" />
      <div className="absolute top-0 right-[15%] w-[1px] h-full bg-neon-cyan/20 animate-pulse blur-[1px]" />

      {/* Moving Lines */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent"
            style={{
              top: `${20 * i + 10}%`,
              left: '-100%',
              animation: `scanline ${8 + i * 2}s linear infinite`,
              animationDelay: `${i * 1.5}s`
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes scanline {
          0% { transform: translateX(0); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
};

export default NeonBackground;
