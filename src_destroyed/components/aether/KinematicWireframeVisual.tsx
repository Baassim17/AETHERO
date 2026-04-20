"use client";

import React, { useEffect, useState } from "react";

export default function KinematicWireframeVisual() {
  const [angle, setAngle] = useState(45.021);
  const [torque, setTorque] = useState(1200);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setAngle((prev) => +(prev + (Math.random() * 0.1 - 0.05)).toFixed(3));
      setTorque((prev) => +(prev + (Math.random() * 5 - 2.5)).toFixed(1));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) {
    return (
      <div className="relative w-full h-full flex items-center justify-center min-h-[400px]">
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none" 
          style={{ 
            backgroundImage: 'linear-gradient(rgba(0, 229, 255, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 229, 255, 0.2) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            backgroundPosition: 'center center'
          }} 
        />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center min-h-[400px]">
      {/* Background CAD Grid */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none" 
        style={{ 
          backgroundImage: 'linear-gradient(rgba(0, 229, 255, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 229, 255, 0.2) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          backgroundPosition: 'center center'
        }} 
      />

      {/* Crosshairs & Axis bounds */}
      <div className="absolute top-1/2 left-0 right-0 h-px bg-[#00E5FF]/20" />
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#00E5FF]/20" />

      {/* Center Articulation Assembly */}
      <div className="relative z-10 flex items-center justify-center">
        {/* Outer Bearing Ring */}
        <div className="w-64 h-64 border border-[#00E5FF]/30 rounded-full relative animate-[spin_20s_linear_infinite]">
           {/* Notches */}
           {[...Array(12)].map((_, i) => (
             <div 
               key={i} 
               className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-[#00E5FF]/40 -ml-[1px]"
               style={{ transform: `rotate(${i * 30}deg)` }}
             >
                <div className="w-full h-2 bg-[#00E5FF]" />
             </div>
           ))}
        </div>

        {/* Inner Servo Drive */}
        <div className="absolute w-48 h-48 border-[2px] border-dashed border-[#00E5FF]/40 rounded-full animate-[spin_12s_linear_infinite_reverse]" />
        
        {/* Core Actuator Hub */}
        <div className="absolute w-24 h-24 bg-[#0a0b0f] border border-[#00E5FF] rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(0,229,255,0.15)_inset]">
           <div className="w-10 h-10 border-4 border-[#00E5FF]/80 rounded-full" />
           <div className="absolute w-full h-px bg-[#00E5FF]/50" />
           <div className="absolute h-full w-px bg-[#00E5FF]/50" />
        </div>

        {/* Articulation Arm (SVG Overlay) */}
        <svg className="absolute w-96 h-96 pointer-events-none drop-shadow-[0_0_8px_rgba(0,229,255,0.5)]" viewBox="0 0 100 100">
           <path 
             d="M 50 50 L 85 20 L 95 20" 
             fill="none" 
             stroke="#00E5FF" 
             strokeWidth="0.5"
             className="opacity-70"
           />
           <circle cx="85" cy="20" r="2" fill="#00E5FF" />
           
           <path 
             d="M 50 50 L 20 80 L 10 80" 
             fill="none" 
             stroke="#00E5FF" 
             strokeWidth="0.5"
             className="opacity-70"
           />
           <circle cx="20" cy="80" r="2" fill="#00E5FF" />
        </svg>

        {/* Trajectory Arcs */}
        <svg className="absolute w-96 h-96 pointer-events-none" viewBox="0 0 100 100">
           <path 
             d="M 20 50 A 30 30 0 0 1 50 20" 
             fill="none" 
             stroke="#00E5FF" 
             strokeWidth="0.2"
             strokeDasharray="1 2"
             className="opacity-80"
           />
           <path 
             d="M 50 80 A 30 30 0 0 0 80 50" 
             fill="none" 
             stroke="#00E5FF" 
             strokeWidth="0.2"
             strokeDasharray="1 2"
             className="opacity-80"
           />
        </svg>
      </div>

      {/* Readout Panels */}
      <div className="absolute top-12 left-12 font-mono flex flex-col gap-1">
        <div className="text-[10px] text-[#00E5FF]/50 uppercase tracking-[0.2em] mb-1">Kinematic State</div>
        <div className="text-xs text-[#00E5FF] flex items-center justify-between min-w-[120px]">
          <span>θ_RAD</span>
          <span>{angle.toFixed(3)}°</span>
        </div>
        <div className="text-xs text-[#00E5FF] flex items-center justify-between min-w-[120px]">
          <span>τ_LOAD</span>
          <span>{torque.toFixed(1)} NM</span>
        </div>
        <div className="text-xs text-[#00E5FF] flex items-center justify-between min-w-[120px]">
          <span>STATUS</span>
          <span className="text-[#00E5FF] animate-pulse">LOCKED</span>
        </div>
      </div>

      <div className="absolute bottom-12 right-12 text-right font-mono flex flex-col gap-1 items-end" suppressHydrationWarning>
        <div className="text-[10px] text-[#00E5FF]/50 uppercase tracking-[0.2em] mb-1">Vector Field</div>
        <div className="flex gap-1 h-8 items-end w-24">
           {[...Array(12)].map((_, i) => (
             <div 
               key={i} 
               className="flex-1 bg-[#00E5FF]/60"
               style={{ 
                 height: `${Math.max(20, Math.random() * 100)}%`,
                 transition: 'height 0.2s ease'
               }}
             />
           ))}
        </div>
      </div>

      <div className="absolute top-6 right-6 border border-[#00E5FF]/30 px-3 py-1 bg-[#00E5FF]/5 backdrop-blur-sm">
        <span className="font-mono text-[10px] text-[#00E5FF]/80 uppercase tracking-widest">
          LIVE TELEMETRY
        </span>
      </div>
    </div>
  );
}
