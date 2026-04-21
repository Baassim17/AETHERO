"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap-init";

interface Ring {
  id: number;
}

export default function SonarFusionVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scanLineRef = useRef<HTMLDivElement>(null);
  const ringsRef = useRef<HTMLDivElement>(null);
  const [rings, setRings] = useState<Ring[]>([]);
  const ringIdRef = useRef(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!containerRef.current || !scanLineRef.current) return;
    const scanLine = scanLineRef.current;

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

    const createRing = () => {
      const id = ringIdRef.current++;
      setRings((prev) => [...prev, { id }]);

      setTimeout(() => {
        setRings((prev) => prev.filter((r) => r.id !== id));
      }, 3000);
    };

    const interval = setInterval(createRing, 1500);

    return () => {
      clearInterval(interval);
      gsap.killTweensOf(scanLine);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="aspect-[21/9] w-full bg-surface-dark rounded-[40px] relative overflow-hidden flex items-center justify-center border border-white/5 group"
    >
      <div className="absolute inset-0 z-0">
         <Image 
           src="/images/sonar-fusion-bg.webp" 
           alt="Sonar Fusion Visualization"
           fill
           sizes="(max-width: 1024px) 100vw, 60vw"
           className="object-cover opacity-80 mix-blend-lighten scale-[1.02] group-hover:scale-105 transition-transform duration-[10s] ease-linear"
         />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-dark via-transparent to-surface-dark/40 opacity-60" />
      </div>

      <div ref={ringsRef} className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        {mounted && rings.map((ring) => (
          <div
            key={ring.id}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/30 animate-ring-pulse"
            style={{
              width: "0px",
              height: "0px",
              animation: "ring-expand 3s ease-out forwards",
            }}
          />
        ))}
      </div>
      
      <div 
        ref={scanLineRef}
        className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent z-20 shadow-[0_0_15px_rgba(34,211,238,0.5)]"
      />

      <div className="absolute inset-0 z-25 opacity-10 pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="absolute top-6 left-8 z-30 font-mono text-[9px] text-cyan-400/40 uppercase tracking-[0.2em]">
        Acquisition: Active <br/>
        Freq: 450kHz
      </div>
      <div className="absolute bottom-6 right-8 z-30 font-mono text-[9px] text-cyan-400/40 uppercase tracking-[0.2em] text-right">
        Lat: 45.321 N <br/>
        Depth: 4022m
      </div>

      <div className="absolute inset-0 z-35 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.8)]" />
    </div>
  );
}
