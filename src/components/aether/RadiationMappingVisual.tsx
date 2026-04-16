"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";

export default function RadiationMappingVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scanCircleRef = useRef<HTMLDivElement>(null);
  const hotSpotsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Expanding circle scan animation
    gsap.fromTo(
      scanCircleRef.current,
      { width: "0%", height: "0%", opacity: 0.8 },
      {
        width: "150%",
        height: "150%",
        opacity: 0,
        duration: 5,
        ease: "power1.inOut",
        repeat: -1,
      }
    );

    // Create radiation hot spots
    const createHotSpot = () => {
      const spot = document.createElement("div");
      const size = Math.random() * 100 + 50;
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      
      spot.className = "absolute rounded-full bg-amber-500/20 blur-2xl pointer-events-none border border-amber-400/30";
      spot.style.width = `${size}px`;
      spot.style.height = `${size}px`;
      spot.style.left = `${x}%`;
      spot.style.top = `${y}%`;
      spot.style.transform = "translate(-50%, -50%) scale(0)";
      
      if (hotSpotsRef.current) {
        hotSpotsRef.current.appendChild(spot);
        
        gsap.to(spot, {
          scale: 1,
          opacity: 0.6,
          duration: 1,
          ease: "back.out(1.7)",
          onComplete: () => {
            gsap.to(spot, {
              opacity: 0,
              scale: 1.5,
              duration: 2,
              delay: 0.5,
              onComplete: () => spot.remove()
            });
          }
        });
      }
    };

    const interval = setInterval(createHotSpot, 2000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="aspect-[21/9] w-full bg-[#0d0a08] rounded-[40px] relative overflow-hidden flex items-center justify-center border border-amber-900/20 group"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/images/fukushima-mapping-bg.png" 
          alt="Radiation Mapping Visualization"
          fill
          className="object-cover opacity-60 mix-blend-screen scale-[1.02] group-hover:scale-105 transition-transform duration-[10s] ease-linear"
        />
        {/* Amber overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a08] via-transparent to-[#0d0a08]/40 opacity-70" />
      </div>

      {/* Animation Layers */}
      <div ref={hotSpotsRef} className="absolute inset-0 z-10 overflow-hidden" />
      
      <div 
        ref={scanCircleRef}
        className="absolute border-2 border-amber-500/30 rounded-full z-20 shadow-[0_0_30px_rgba(245,158,11,0.2)] pointer-events-none"
      />

      {/* Technical Grid Overlay */}
      <div className="absolute inset-0 z-25 opacity-10 pointer-events-none bg-[linear-gradient(rgba(245,158,11,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(245,158,11,0.05)_1px,transparent_1px)] bg-[size:30px_30px]" />

      {/* Corners Technical Labels */}
      <div className="absolute top-6 left-8 z-30 font-mono text-[9px] text-amber-500/60 uppercase tracking-[0.2em]">
        Status: Mapping <br/>
        Dose: 1420 Rad/hr
      </div>
      <div className="absolute bottom-6 right-8 z-30 font-mono text-[9px] text-amber-500/60 uppercase tracking-[0.2em] text-right">
        Zone: Reactor 3 <br/>
        Temp: 42.5°C
      </div>


      {/* Noise vignette */}
      <div className="absolute inset-0 z-35 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.9)]" />
    </div>
  );
}
