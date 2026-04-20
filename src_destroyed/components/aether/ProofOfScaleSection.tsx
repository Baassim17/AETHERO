"use client";

import React from"react";
import AnimatedCounter from"./AnimatedCounter";

export default function ProofOfScaleSection() {
  return (
    <section className="bg-[#f0f1f3] text-foreground w-full overflow-hidden border-t border-b border-foreground/15" id="impact">
      <div className="w-full">
        {/* TOP ROW: Split Header */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-b border-foreground/15">
          <div className="p-8 md:p-12 lg:p-16 flex items-center border-b md:border-b-0 md:border-r border-foreground/15">
            <h2 className="font-sans font-medium text-3xl md:text-4xl tracking-tight leading-tight max-w-sm text-black">
              Built for environments that break everything else.
            </h2>
          </div>
          <div className="p-8 md:p-12 lg:p-16 flex items-center bg-[#f0f1f3]">
            <h2 className="font-serif text-5xl md:text-6xl font-normal tracking-tight text-black">
              Capability Manifest
            </h2>
          </div>
        </div>

        {/* MIDDLE ROW: Oversized Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-b border-foreground/15">
          {/* Depth Manifest */}
          <div className="flex flex-col md:border-r border-foreground/15 h-full p-8 md:p-12 lg:p-16">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-black/40 mb-8">Operational Depth</span>
            
            <div className="flex items-baseline mb-12">
              <AnimatedCounter 
                value={4000} 
                suffix="m" 
                className="font-mono text-7xl md:text-8xl lg:text-[120px] text-primary font-bold leading-none tracking-tighter" 
              />
            </div>

            <div className="max-w-md  mb-12">
               <p className="font-sans font-semibold text-xl leading-snug text-black">
                  Aether is operating at 4,000 meters below sea level with zero intervention. Our hulls are forged with pressure-resistive architecture that allows for continuous telemetry in high-pressure thermal vents.
               </p>
            </div>

            <div className="mt-auto pt-8 border-t border-black/10 flex items-center gap-8 font-mono text-[10px] uppercase tracking-widest text-black/60">
               <div className="flex gap-2">
                 <span className="opacity-40">PRESSURE:</span> 400 ATM
               </div>
               <div className="flex gap-2">
                 <span className="opacity-40">TEMP:</span> -2°C
               </div>
            </div>
          </div>

          {/* Uptime Manifest */}
          <div className="flex flex-col h-full p-8 md:p-12 lg:p-16">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-black/40 mb-8">Mission Uptime</span>
            
            <div className="flex items-baseline mb-12">
              <AnimatedCounter 
                value={99.97} 
                suffix="%" 
                decimals={2}
                className="font-mono text-7xl md:text-8xl lg:text-[120px] text-primary font-bold leading-none tracking-tighter" 
              />
            </div>

            <div className="max-w-md  mb-12">
               <p className="font-sans font-semibold text-xl leading-snug text-black">
                  With certified mission-critical uptime, our autonomous resilience is field-proven in extreme radiation. We deploy continuous swarm intelligence to ensure failsafe performance when traditional signals vanish.
               </p>
            </div>

            <div className="mt-auto pt-8 border-t border-black/10 flex items-center gap-8 font-mono text-[10px] uppercase tracking-widest text-black/60">
               <div className="flex gap-2">
                 <span className="opacity-40">RAD:</span> 1000+ R/H
               </div>
               <div className="flex gap-2">
                 <span className="opacity-40">FAILSAFE:</span> 0.002MS
               </div>
            </div>
          </div>
        </div>

        {/* SPEC STRIP ROW: Secondary Stats */}
        <div className="grid grid-cols-3 border-b border-foreground/15">
          <div className="p-8 md:p-12 flex flex-col items-center text-center border-r border-foreground/15">
            <span className="font-mono text-2xl md:text-3xl text-black font-bold mb-2">180 kg</span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">Max Payload</span>
          </div>
          <div className="p-8 md:p-12 flex flex-col items-center text-center border-r border-foreground/15">
            <span className="font-mono text-2xl md:text-3xl text-black font-bold mb-2">40+</span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">Active Deployments</span>
          </div>
          <div className="p-8 md:p-12 flex flex-col items-center text-center">
            <span className="font-mono text-2xl md:text-3xl text-black font-bold mb-2">32 DOF</span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">Degrees of Freedom</span>
          </div>
        </div>

        {/* FOOTER ROW: Deployment Teaser */}
        <div className="p-8 md:p-12 flex flex-col md:flex-row justify-between items-center gap-6 border-b border-foreground/15 grayscale opacity-30">
          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] uppercase tracking-widest font-black">Field Operations Summary</span>
            <div className="w-8 h-[1px] bg-black" />
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-center md:text-right">
            FUKUSHIMA • PACIFIC TRENCH • ITER REACTOR • CHERNOBYL SARCOPHAGUS
          </div>
        </div>
      </div>
    </section>
  );
}

