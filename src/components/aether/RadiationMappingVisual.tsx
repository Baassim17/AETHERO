"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap-init";

interface HotSpot {
  id: number;
  size: number;
  x: number;
  y: number;
}

export default function RadiationMappingVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scanCircleRef = useRef<HTMLDivElement>(null);
  const [hotSpots, setHotSpots] = useState<HotSpot[]>([]);
  const hotSpotIdRef = useRef(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!containerRef.current || !scanCircleRef.current) return;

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

    const createHotSpot = () => {
      const id = hotSpotIdRef.current++;
      const size = Math.random() * 100 + 50;
      const x = Math.random() * 100;
      const y = Math.random() * 100;

      setHotSpots((prev) => [...prev, { id, size, x, y }]);

      setTimeout(() => {
        setHotSpots((prev) => prev.filter((h) => h.id !== id));
      }, 3500);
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
      <div className="absolute inset-0 z-0">
         <Image 
           src="/images/fukushima-mapping-bg.webp" 
           alt="Radiation Mapping Visualization"
           fill
           sizes="(max-width: 1024px) 100vw, 60vw"
           className="object-cover opacity-60 mix-blend-screen scale-[1.02] group-hover:scale-105 transition-transform duration-[10s] ease-linear"
         />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a08] via-transparent to-[#0d0a08]/40 opacity-70" />
      </div>

      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        {mounted && hotSpots.map((spot) => (
          <div
            key={spot.id}
            className="absolute rounded-full bg-amber-500/20 blur-2xl border border-amber-400/30 animate-hotspot"
            style={{
              width: `${spot.size}px`,
              height: `${spot.size}px`,
              left: `${spot.x}%`,
              top: `${spot.y}%`,
              transform: "translate(-50%, -50%)",
              animation: "hotspot-fade 3.5s ease-out forwards",
            }}
          />
        ))}
      </div>
      
      <div 
        ref={scanCircleRef}
        className="absolute border-2 border-amber-500/30 rounded-full z-20 shadow-[0_0_30px_rgba(245,158,11,0.2)] pointer-events-none"
      />

      <div className="absolute inset-0 z-25 opacity-10 pointer-events-none bg-[linear-gradient(rgba(245,158,11,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(245,158,11,0.05)_1px,transparent_1px)] bg-[size:30px_30px]" />

      <div className="absolute top-6 left-8 z-30 font-mono text-[9px] text-amber-500/60 uppercase tracking-[0.2em]">
        Status: Mapping <br/>
        Dose: 1420 Rad/hr
      </div>
      <div className="absolute bottom-6 right-8 z-30 font-mono text-[9px] text-amber-500/60 uppercase tracking-[0.2em] text-right">
        Zone: Reactor 3 <br/>
        Temp: 42.5°C
      </div>

      <div className="absolute inset-0 z-35 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.9)]" />
    </div>
  );
}
