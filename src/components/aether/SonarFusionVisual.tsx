"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";

export default function SonarFusionVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scanLineRef = useRef<HTMLDivElement>(null);
  const ringsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scanning horizontal line animation
    gsap.fromTo(
      scanLineRef.current,
      { top: "0%" },
      {
        top: "100%",
        duration: 4,
        ease: "none",
        repeat: -1,
      }
    );

    // Create acoustic wave pulses
    const createRing = () => {
      const ring = document.createElement("div");
      ring.className = "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/30 pointer-events-none";
      ring.style.width = "0px";
      ring.style.height = "0px";
      
      if (ringsRef.current) {
        ringsRef.current.appendChild(ring);
        
        gsap.to(ring, {
          width: "200%",
          height: "200%",
          opacity: 0,
          duration: 3,
          ease: "power1.out",
          onComplete: () => {
            ring.remove();
          }
        });
      }
    };

    const interval = setInterval(createRing, 1500);

    return () => {
      clearInterval(interval);
      gsap.killTweensOf(scanLineRef.current);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="aspect-[21/9] w-full bg-[#0a0b0f] rounded-[40px] relative overflow-hidden flex items-center justify-center border border-white/5 group"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/images/sonar-fusion-bg.png" 
          alt="Sonar Fusion Visualization"
          fill
          className="object-cover opacity-80 mix-blend-lighten scale-[1.02] group-hover:scale-105 transition-transform duration-[10s] ease-linear"
        />
        {/* Dark overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b0f] via-transparent to-[#0a0b0f]/40 opacity-60" />
      </div>

      {/* Animation Layers */}
      <div ref={ringsRef} className="absolute inset-0 z-10 overflow-hidden" />
      
      <div 
        ref={scanLineRef}
        className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent z-20 shadow-[0_0_15px_rgba(34,211,238,0.5)]"
      />

      {/* Aesthetic Grid Overlay */}
      <div className="absolute inset-0 z-25 opacity-10 pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Corners Technical Labels */}
      <div className="absolute top-6 left-8 z-30 font-mono text-[9px] text-cyan-400/40 uppercase tracking-[0.2em]">
        Acquisition: Active <br/>
        Freq: 450kHz
      </div>
      <div className="absolute bottom-6 right-8 z-30 font-mono text-[9px] text-cyan-400/40 uppercase tracking-[0.2em] text-right">
        Lat: 45.321 N <br/>
        Depth: 4022m
      </div>


      {/* Scan vignette */}
      <div className="absolute inset-0 z-35 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.8)]" />
    </div>
  );
}
