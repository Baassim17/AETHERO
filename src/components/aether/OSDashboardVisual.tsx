"use client";

import React from "react";

export default function OSDashboardVisual() {
  return (
    <div className="w-full h-full border border-border/50 rounded-2xl bg-[#0a0b0f] overflow-hidden relative font-mono text-[10px] sm:text-xs">
      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 h-8 border-b border-white/10 flex items-center px-4 justify-between bg-white/[0.02] z-10">
         <div className="flex gap-2 items-center">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-white/50 tracking-widest uppercase">System Core</span>
         </div>
         <span className="text-white/30">v16.4.2</span>
      </div>

      {/* Terminal Output */}
      <div className="absolute top-12 left-4 bottom-4 w-[60%] flex flex-col justify-end text-primary/70 mask-image-fade-top overflow-hidden">
         <div className="flex flex-col gap-1.5 animate-pulse" style={{ animationDuration: '3s' }}>
            <div className="text-white/40">{">"} Initializing spatial mapping protocol...</div>
            <div>[OK] Lidar point cloud synced</div>
            <div>[OK] Thermals stabilized at 32°C</div>
            <div className="text-white/40">{">"} Compiling predictive path...</div>
            <div>[OK] Swarm instance #04 connected</div>
            <div className="text-white/40">{">"} Emulating physics constraints...</div>
            <div>[OK] Thermodynamic convergence reached</div>
            <div>_</div>
         </div>
      </div>

      {/* Radical Status UI */}
      <div className="absolute top-12 right-4 bottom-4 w-[35%] flex flex-col items-end gap-4 border-l border-white/5 pl-4">
         
         <div className="w-full aspect-square border border-primary/20 rounded-full flex items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-2 border border-primary/40 rounded-full border-t-transparent animate-spin" style={{ animationDuration: '4s' }} />
            <div className="absolute inset-4 border border-primary/10 rounded-full border-b-transparent animate-spin" style={{ animationDuration: '8s', animationDirection: 'reverse' }} />
            <div className="text-center">
               <div className="text-primary font-bold text-xl leading-none mb-1">99.8%</div>
               <div className="text-white/40 tracking-widest scale-75 origin-top">SYNC</div>
            </div>
         </div>

         <div className="w-full flex-1 border border-white/10 rounded p-2 flex flex-col justify-between">
            <div className="text-white/40 tracking-widest uppercase">Nodes</div>
            <div className="grid grid-cols-4 gap-1">
               {[...Array(16)].map((_, i) => (
                  <div key={i} className={`h-2 rounded-[1px] ${i % 3 === 0 ? 'bg-primary/50 animate-pulse' : 'bg-white/10'}`} style={{ animationDelay: `${i * 0.1}s` }} />
               ))}
            </div>
         </div>

      </div>
    </div>
  );
}
