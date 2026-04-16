"use client";

import React from "react";
import AnimatedCounter from "./AnimatedCounter";

export default function BlueprintSpecVisual() {
  return (
    <div className="w-full h-full border border-border/50 rounded-2xl bg-[#0a0b0f] overflow-hidden relative flex flex-col">
      {/* Blueprint Grid Background Pattern */}
      <div 
         className="absolute inset-0 opacity-10" 
         style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)`,
            backgroundSize: `20px 20px`
         }}
      />
      
      {/* Corner Brackets */}
      <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-primary/50" />
      <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-primary/50" />
      <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-primary/50" />
      <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-primary/50" />

      {/* Grid Content */}
      <div className="flex-1 grid grid-cols-2 grid-rows-2 relative z-10 m-8 gap-4">
         <div className="flex flex-col justify-center items-start border-b border-r border-white/10 relative p-4">
            <span className="text-white/30 font-mono text-[10px] tracking-widest uppercase mb-2 absolute top-0 left-0">Torque</span>
            <div className="flex items-baseline text-white">
               <AnimatedCounter value={1200} duration={2} className="text-3xl sm:text-4xl lg:text-5xl font-mono text-primary mr-2" />
               <span className="text-xs font-mono text-white/50">NM</span>
            </div>
         </div>
         
         <div className="flex flex-col justify-center items-start border-b border-white/10 relative p-4">
            <span className="text-white/30 font-mono text-[10px] tracking-widest uppercase mb-2 absolute top-0 left-0">Pressure</span>
            <div className="flex items-baseline text-white">
               <AnimatedCounter value={400} duration={2} className="text-3xl sm:text-4xl lg:text-5xl font-mono text-primary mr-2" />
               <span className="text-xs font-mono text-white/50">ATM</span>
            </div>
         </div>

         <div className="flex flex-col justify-center items-start border-r border-white/10 relative p-4">
            <span className="text-white/30 font-mono text-[10px] tracking-widest uppercase mb-2 absolute top-0 left-0">Radiation</span>
            <div className="flex items-baseline text-white">
               <AnimatedCounter value={1000} duration={2} className="text-3xl sm:text-4xl lg:text-5xl font-mono text-primary mr-2" suffix="+" />
               <span className="text-xs font-mono text-white/50">RAD/HR</span>
            </div>
         </div>

         <div className="flex flex-col justify-center items-start relative p-4">
            <span className="text-white/30 font-mono text-[10px] tracking-widest uppercase mb-2 absolute top-0 left-0">Mobility</span>
            <div className="flex items-baseline text-white">
               <AnimatedCounter value={32} duration={2} className="text-3xl sm:text-4xl lg:text-5xl font-mono text-primary mr-2" />
               <span className="text-xs font-mono text-white/50">DOF</span>
            </div>
         </div>
      </div>
    </div>
  );
}
