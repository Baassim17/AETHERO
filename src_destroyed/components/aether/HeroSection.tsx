"use client";

import { useRef, useState, useEffect } from "react";
import { CLOUDINARY } from "@/lib/urls";
import Link from "next/link";
import { ArrowBadge } from "./ArrowBadge";
import HydrationSafeWrapper from "./HydrationSafeWrapper";
import { cn } from "@/lib/utils";

const VIDEOS = CLOUDINARY.videos.hero;

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    videoRefs.current.forEach((vid, idx) => {
      if (vid) {
        vid.playbackRate = 0.8;
        if (idx === activeIndex) {
          vid.currentTime = 0;
          const playPromise = vid.play();
          if (playPromise !== undefined) {
             playPromise.catch(() => {
                // Autoplay was prevented
             });
          }
        } else {
          setTimeout(() => {
            if (vid && activeIndex !== idx) vid.pause();
          }, 1000);
        }
      }
    });
  }, [activeIndex, mounted]);

  const handleVideoEnded = () => {
    setActiveIndex((prev) => (prev + 1) % VIDEOS.length);
  };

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
          autoPlay={index === 0}
          onEnded={handleVideoEnded}
          className={cn(
            "absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out scale-[1.05]",
            index === activeIndex ? "opacity-60 z-0" : "opacity-0 -z-10",
            index === 0 && "object-[60%_center] md:object-center",
            index === 1 && "object-[35%_center] md:object-center"
          )}
        />
      ))}
      
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80 pointer-events-none" />

      <div className="absolute top-8 left-8 z-20">
         <ArrowBadge text="Autonomous Humanoid Systems" />
      </div>

      <div className="absolute inset-0 z-10 px-6 py-6 md:px-8 md:py-8 flex flex-col pointer-events-none">
         <div className="mt-auto w-full flex flex-col md:flex-row justify-between items-end pointer-events-auto pb-12 md:pb-16 lg:pb-12 xl:pb-4 gap-12">
            
            <div className="flex flex-col items-start w-full max-w-5xl">
               
               <HydrationSafeWrapper>
                  <div className="flex flex-wrap gap-4 mb-8">
                     <Link href="/demo" className="aether-btn-primary">
                        Get a Demo
                     </Link>
                     <Link href="/platform" className="aether-btn-secondary">
                        Explore Platform
                     </Link>
                  </div>
               </HydrationSafeWrapper>

               <h1 className="font-sans font-bold text-4xl sm:text-6xl md:text-[3.5rem] lg:text-[4.5rem] xl:text-[96px] text-white leading-[0.95] md:leading-[0.9] tracking-tighter text-balance capitalize" id="hero-headline">
                  <span className="block mb-2 overflow-hidden sm:whitespace-nowrap">
                     <span className="inline-block word">{line1}</span>
                  </span>
                  <span className="block overflow-hidden sm:whitespace-nowrap">
                     <span className="inline-block word">{line2Part1}</span>{" "}
                     <span className="inline-block word text-[#00E5FF] italic">{line2Part2}</span>
                  </span>
               </h1>
            </div>
            
         </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3 pointer-events-none" id="scroll-indicator">
        <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-white/40">Scroll</span>
        <div className="w-[1px] h-10 bg-white/10 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-white/60 scroll-indicator-line" />
        </div>
      </div>
    </section>
  );
}
