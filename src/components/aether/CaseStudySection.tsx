"use client";

import React, { useState, useRef, useEffect } from"react";
import { cn } from"@/lib/utils";
import Link from"next/link";

const videos = ["https://res.cloudinary.com/djkkxy6bz/video/upload/v1776007669/Robot_cleaning_Fukushima_202604122053_f6ektg.mp4","https://res.cloudinary.com/djkkxy6bz/video/upload/v1776008355/Robot_seals_leaking_202604122103_waogma.mp4"
];

export default function CaseStudySection() {
  const [activeVideo, setActiveVideo] = useState(0);
  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Attempt to play the initial video if perfectly muted to bypass strict block policies
    video1Ref.current?.play().catch(e => console.log('Autoplay deferred:', e));
  }, []);

  const handleEnded = (index: number) => {
    if (index === 0) {
      setActiveVideo(1);
      video1Ref.current?.pause();
      if (video1Ref.current) video1Ref.current.currentTime = 0; 
      video2Ref.current?.play().catch(() => {});
    } else {
      setActiveVideo(0);
      video2Ref.current?.pause();
      if (video2Ref.current) video2Ref.current.currentTime = 0; 
      video1Ref.current?.play().catch(() => {});
    }
  };

  return (
    <div className="flex flex-col w-full bg-[#0a0b0f]" id="deployments">
      
      {/* Fukushima Case Study */}
      <section className="relative h-[100vh] min-h-[800px] w-full overflow-hidden border-b border-white/10 bg-black">
        {/* Crossfade Videos */}
        <div className="absolute inset-0 bg-black pointer-events-none">
          <video 
            ref={video1Ref}
            src={videos[0]}
            autoPlay muted playsInline preload="auto"
            onEnded={() => handleEnded(0)}
            className={cn("absolute inset-0 w-full h-full object-cover transition-opacity duration-[2000ms] ease-in-out", activeVideo === 0 ?"opacity-50" :"opacity-0")}
          />
          <video 
            ref={video2Ref}
            src={videos[1]}
            muted playsInline preload="auto"
            onEnded={() => handleEnded(1)}
            className={cn("absolute inset-0 w-full h-full object-cover transition-opacity duration-[2000ms] ease-in-out", activeVideo === 1 ?"opacity-50" :"opacity-0")}
          />
        </div>

        {/* Global Dark Depth Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/40 pointer-events-none" />

        {/* --- GRID SYSTEM --- */}
        <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-white/20 pointer-events-none" />
        <div className="absolute top-[35%] left-0 right-0 h-[1px] bg-white/20 pointer-events-none" />
        {/* Intersection dot — enhanced with pulse ring */}
        <div className="absolute left-1/2 top-[35%] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-10">
          <div className="w-[5px] h-[5px] bg-white shadow-[0_0_15px_rgba(255,255,255,1)]" />
          <div className="absolute inset-0 w-[5px] h-[5px] bg-white/30 animate-ping" />
        </div>

        {/* Typography */}
        <div className="absolute top-[35%] left-1/2 right-0 bottom-0 p-8 md:p-14 pr-16 flex flex-col justify-start items-start">
          <h2 className="font-sans font-medium text-3xl md:text-4xl lg:text-[40px] text-white max-w-sm leading-[1.1] tracking-tight drop-shadow-lg">
            Deployed in Fukushima cleanup operations.
          </h2>
          <Link href="/case-studies/fukushima" className="mt-8 md:mt-10 font-mono text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-white/70 hover:text-[#00E5FF] flex items-center gap-2 group transition-all cursor-pointer">
            CASE STUDY
            <span className="bg-white/10 group-hover:bg-[#00E5FF] group-hover:text-black transition-colors border border-white/20 group-hover:border-[#00E5FF] px-1.5 py-[2px] leading-none rounded-sm text-[10px]">↗</span>
          </Link>
        </div>
      </section>

      {/* Sea Level Case Study */}
      <section className="relative h-[100vh] min-h-[800px] w-full overflow-hidden bg-black">
        {/* Looping Video Background */}
        <div className="absolute inset-0 bg-black pointer-events-none">
          <video 
            src="https://res.cloudinary.com/djkkxy6bz/video/upload/v1776011164/Robotic_drone_repairs_202604122149_y1zvkb.mp4"
            autoPlay muted playsInline loop preload="auto"
            className="absolute inset-0 w-full h-full object-cover opacity-50"
          />
        </div>

        {/* Global Dark Depth Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/40 pointer-events-none" />

        {/* --- GRID SYSTEM --- */}
        <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-white/20 pointer-events-none" />
        <div className="absolute top-[40%] left-0 right-0 h-[1px] bg-white/20 pointer-events-none" />
        {/* Intersection dot — enhanced with pulse ring */}
        <div className="absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-10">
          <div className="w-[5px] h-[5px] bg-white shadow-[0_0_15px_rgba(255,255,255,1)]" />
          <div className="absolute inset-0 w-[5px] h-[5px] bg-white/30 animate-ping" />
        </div>

        {/* Typography */}
        <div className="absolute top-[40%] left-1/2 right-0 bottom-0 p-8 md:p-14 pr-16 flex flex-col justify-start items-start">
          <h2 className="font-sans font-medium text-3xl md:text-4xl lg:text-[40px] text-white max-w-[400px] leading-[1.1] tracking-tight drop-shadow-lg">
            Operating at 4,000 meters below sea level.
          </h2>
          <Link href="/case-studies/deep-sea" className="mt-8 md:mt-10 font-mono text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-white/70 hover:text-[#00E5FF] flex items-center gap-2 group transition-all cursor-pointer">
            CASE STUDY
            <span className="bg-white/10 group-hover:bg-[#00E5FF] group-hover:text-black transition-colors border border-white/20 group-hover:border-[#00E5FF] px-1.5 py-[2px] leading-none rounded-sm text-[10px]">↗</span>
          </Link>
        </div>
      </section>

    </div>
  );
}

