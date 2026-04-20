"use client";

import React, { useEffect, useState } from "react";

export default function NeuralCoreVisual() {
  const [activeNodes, setActiveNodes] = useState<number[]>([]);
  const [latency, setLatency] = useState(0.012);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      // Randomly light up nodes
      const randomNode = Math.floor(Math.random() * 8);
      setActiveNodes((prev) => {
        const next = new Set([...prev, randomNode]);
        if (next.size > 3) {
          const arr = Array.from(next);
          arr.shift();
          return arr;
        }
        return Array.from(next);
      });
      setLatency((prev) => +(prev + (Math.random() * 0.005 - 0.0025)).toFixed(3));
    }, 400);

    return () => clearInterval(interval);
  }, []);

  if (!mounted) {
    return (
      <div className="relative w-full h-full flex items-center justify-center min-h-[400px] bg-[#0a0b0f] overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none" 
          style={{ backgroundImage: 'radial-gradient(rgba(0, 229, 255, 0.4) 1px, transparent 1px)', backgroundSize: '24px 24px' }} 
        />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center min-h-[400px] bg-[#0a0b0f] overflow-hidden">
      {/* Background Dot Grid */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(rgba(0, 229, 255, 0.4) 1px, transparent 1px)', backgroundSize: '24px 24px' }} 
      />

      {/* Network Origin / Microkernel Sphere */}
      <div className="relative z-10">
        <div className="w-32 h-32 rounded-full border border-primary/20 flex items-center justify-center relative">
          <div className="absolute inset-[-10px] rounded-full border border-primary/10 animate-[spin_6s_linear_infinite]" style={{ borderTopColor: 'transparent', borderLeftColor: 'transparent' }}/>
          <div className="w-16 h-16 bg-primary/10 backdrop-blur-md rounded-full border border-primary flex items-center justify-center shadow-[0_0_30px_rgba(0,229,255,0.2)]">
             <div className="w-4 h-4 bg-primary rounded-full animate-pulse shadow-[0_0_15px_#00E5FF]" />
          </div>
        </div>

        {/* Distributed Nodes */}
        <div className="absolute top-1/2 left-1/2 -mt-16 -ml-16 w-32 h-32 pointer-events-none">
          {[
            { x: -80, y: -60 },
            { x: 120, y: -40 },
            { x: -100, y: 80 },
            { x: 100, y: 100 },
            { x: 0, y: -120 },
            { x: 0, y: 140 },
            { x: -140, y: 0 },
            { x: 140, y: 20 },
          ].map((pos, i) => (
             <div key={i}>
                {/* Connection Line */}
                <svg className="absolute overflow-visible w-0 h-0" style={{ left: 64, top: 64 }}>
                  <line 
                    x1="0" 
                    y1="0" 
                    x2={pos.x} 
                    y2={pos.y} 
                    stroke="rgba(0, 229, 255, 0.2)" 
                    strokeWidth="1"
                    strokeDasharray={activeNodes.includes(i) ? "4" : "0"}
                    className={activeNodes.includes(i) ? "animate-[dash_1s_linear_infinite] opacity-100" : "opacity-30"}
                  />
                </svg>
                {/* Node */}
                <div 
                  className={`absolute w-4 h-4 -ml-2 -mt-2 rounded border bg-[#0a0b0f] flex items-center justify-center transition-colors duration-300 ${
                    activeNodes.includes(i) ? "border-primary shadow-[0_0_10px_rgba(0,229,255,0.5)]" : "border-primary/20"
                  }`}
                  style={{ transform: `translate(${pos.x + 64}px, ${pos.y + 64}px)` }}
                  suppressHydrationWarning
                >
                  <div className={`w-1 h-1 rounded-sm ${activeNodes.includes(i) ? "bg-primary animate-ping" : "bg-primary/20"}`} />
                  
                  {/* Floating HEX readout */}
                  {activeNodes.includes(i) && (
                    <div className="absolute top-5 left-5 text-[8px] font-mono text-primary/80 uppercase" key={`hex-${i}`}>
                       0x{Math.random().toString(16).substr(2, 4)}
                    </div>
                  )}
                </div>
             </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes dash {
          to { stroke-dashoffset: -8; }
        }
      `}</style>

      {/* Compiler Layer Data Stream */}
      <div className="absolute bottom-12 left-12 right-12 z-20" suppressHydrationWarning>
         <div className="flex justify-between items-end border-b border-primary/20 pb-2 mb-2">
            <div className="text-[10px] text-primary/60 font-mono uppercase tracking-[0.2em]">Neural Engine Sync</div>
            <div className="text-xs text-primary font-mono">{latency.toFixed(3)}ms</div>
         </div>
         <div className="flex gap-[2px] h-4">
            {[...Array(60)].map((_, i) => (
              <div 
                key={i}
                className="flex-1 bg-primary/20"
              >
                <div 
                  className="w-full bg-primary transition-all duration-75"
                  style={{ 
                    height: `${activeNodes.includes(i % 8) ? (Math.random() * 60 + 40) : (Math.random() * 20)}%`,
                    marginTop: 'auto'
                  }}
                />
              </div>
            ))}
         </div>
      </div>

      <div className="absolute top-8 left-8 font-mono text-[10px] text-primary/50 uppercase tracking-[0.2em] border border-primary/20 px-3 py-1">
        [ ATLAS OS :: INFERENCE LAYER MATRIX ]
      </div>
    </div>
  );
}
