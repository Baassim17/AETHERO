"use client";

import React, { useRef, useState, useEffect } from "react";

const VIDEOS = [
  "https://res.cloudinary.com/djkkxy6bz/video/upload/v1775915375/Futuristic_robot_in_202604071635_gazjru.mp4",
  "https://res.cloudinary.com/djkkxy6bz/video/upload/v1775928320/Firefighter_battling_refinery_202604112250_enspxw.mp4"
];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    videoRefs.current.forEach((vid, idx) => {
      if (vid) {
        vid.playbackRate = 0.8;
        if (idx === activeIndex) {
          vid.currentTime = 0;
          vid.play().catch((e) => console.log("Autoplay prevented", e));
        } else {
          // Allow fade out transition before pausing
          setTimeout(() => {
            if (vid && activeIndex !== idx) vid.pause();
          }, 1000);
        }
      }
    });
  }, [activeIndex]);

  const handleVideoEnded = () => {
    setActiveIndex((prev) => (prev + 1) % VIDEOS.length);
  };

  // Split headline into segments for varied typography
  const line1 = "Built for environments";
  const line2Part1 = "humans cannot";
  const line2Part2 = "survive.";

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-black" id="hero-section">
      {VIDEOS.map((src, index) => (
        <video
          key={src}
          ref={(el) => {
            if (el) {
              videoRefs.current[index] = el;
            }
          }}
          src={src}
          muted
          playsInline
          onEnded={handleVideoEnded}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out scale-[1.05] ${
            index === activeIndex ? "opacity-60 z-0" : "opacity-0 -z-10"
          }`}
        />
      ))}
      
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80 pointer-events-none" />

      <div className="absolute inset-0 z-10 px-6 py-6 md:px-8 md:py-8 flex flex-col pointer-events-none">


         {/* The Navbar occupies the top space, we use mt-auto to push content to the bottom */}
         <div className="mt-auto w-full flex flex-col md:flex-row justify-between items-end pointer-events-auto pb-4 gap-12">
            
            <div className="flex flex-col items-start max-w-5xl">

               
               {/* Clean static headline */}
               <h1 className="font-sans font-bold text-6xl md:text-8xl lg:text-[110px] text-white leading-[0.9] tracking-tighter text-balance capitalize" id="hero-headline">
                  <span className="block mb-2 whitespace-nowrap">
                     {line1}
                  </span>
                  <span className="block whitespace-nowrap">
                     {line2Part1} <span className="text-[#00E5FF] italic">{line2Part2}</span>
                  </span>
               </h1>
            </div>
            
            <div className="flex flex-col items-end gap-16">


            </div>
         </div>
      </div>

      {/* Animated Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3 pointer-events-none" id="scroll-indicator">
        <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-white/40">Scroll</span>
        <div className="w-[1px] h-10 bg-white/10 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-white/60 scroll-indicator-line" />
        </div>
      </div>
    </section>
  );
}
