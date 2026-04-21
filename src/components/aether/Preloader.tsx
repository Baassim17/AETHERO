"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

export default function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<SVGSVGElement>(null);
  const ringsRef = useRef<SVGGElement>(null);
  const textRef = useRef<SVGTextElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  
  const [complete, setComplete] = useState(() => {
    if (typeof window !== "undefined") {
      try {
        return sessionStorage.getItem("aether-preloader-seen") === "true";
      } catch (e) {
        return false;
      }
    }
    return false;
  });

  useEffect(() => {
    if (complete) {
      window.dispatchEvent(new CustomEvent("preloaderComplete"));
      return;
    }

    if (typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }

    const messages = [
      "[ INITIALIZING CORE ]",
      "[ CALIBRATING LIDAR ]",
      "[ SCANNING DEPTH MESH ]",
      "[ LINKING NEURAL SYNC ]",
      "[ SYSTEM READY ]",
    ];

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem("aether-preloader-seen", "true");
          document.documentElement.classList.remove('preloader-loading');
          document.documentElement.classList.add('preloader-seen');
          
          window.dispatchEvent(new CustomEvent("preloaderComplete"));
          
          gsap.to(containerRef.current, {
            opacity: 0,
            scale: 1.1,
            duration: 1,
            ease: "power4.inOut",
            onComplete: () => setComplete(true),
          });
        },
      });

      tl.from(".scan-line", {
        scaleX: 0,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.inOut",
      });

      tl.fromTo(
        ".logo-ring",
        { strokeDasharray: "100 100", strokeDashoffset: 100 },
        { strokeDashoffset: 0, duration: 1.5, ease: "expo.inOut" },
        "-=0.2"
      );
      tl.from(".logo-dot", { scale: 0, duration: 0.5, ease: "back.out(2)" }, "-=0.8");

      tl.from(textRef.current, {
        opacity: 0,
        filter: "blur(10px)",
        scale: 1.1,
        transformOrigin: "center",
        duration: 1.2,
        ease: "power4.out",
      }, "-=0.5");

      messages.forEach((msg, i) => {
        tl.call(() => {
          if (statusRef.current) statusRef.current.innerText = msg;
        }, [], i * 0.4 + 0.5);
      });

      tl.to(".scan-line", { opacity: 0, duration: 0.3 }, "-=0.5");
    }, containerRef);

    return () => ctx.revert();
  }, [complete]);

  return (
    <div
      id="aether-preloader"
      ref={containerRef}
      className={cn(
        "fixed inset-0 z-[100000] flex flex-col items-center justify-center bg-[#050608] overflow-hidden",
        complete ? "hidden pointer-events-none" : "flex"
      )}
      style={{ isolation: 'isolate' }}
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#00E5FF]/5 blur-[120px] rounded-full animate-[pulse_8s_infinite]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-[#00E5FF]/10 blur-[150px] rounded-full animate-[pulse_12s_infinite_reverse]" />
      </div>

      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%] rotate-[15deg]"
          style={{
            background: 'conic-gradient(from 0deg at 50% 50%, transparent 0deg, #00E5FF 20deg, transparent 40deg, transparent 180deg, #00E5FF 200deg, transparent 220deg)',
            filter: 'blur(60px)',
            animation: 'spin-slow 20s linear infinite'
          }}
        />
      </div>

      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-[#00E5FF] rounded-full opacity-20 animate-float"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 10}s`,
              transform: `scale(${0.5 + Math.random()})`,
              filter: 'blur(1px)'
            }}
          />
        ))}
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] pointer-events-none">
        <div className="absolute inset-0 bg-[#00E5FF]/5 blur-[100px] rounded-full animate-pulse" />
        <div className="absolute inset-20 border border-[#00E5FF]/10 rounded-full animate-spin-slow opacity-30" />
      </div>

      <div className="relative flex flex-col items-center z-10">
        <div className="absolute -inset-20 bg-[#00E5FF]/5 blur-[80px] rounded-full" />
        
        <svg
          ref={logoRef}
          viewBox="0 0 200 80"
          className="w-48 md:w-64 h-auto text-white relative mix-blend-screen"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g ref={ringsRef} className="logo-rings">
            <circle
              className="logo-ring"
              cx="170"
              cy="40"
              r="18"
              stroke="currentColor"
              strokeWidth="1.5"
              style={{ filter: 'drop-shadow(0 0 8px #00E5FF)' }}
            />
            <circle
              className="logo-dot"
              cx="170"
              cy="40"
              r="3.5"
              fill="#00E5FF"
              style={{ filter: 'drop-shadow(0 0 12px #00E5FF)' }}
            />
          </g>
          <text
            ref={textRef}
            x="10"
            y="55"
            fill="currentColor"
            className="font-sans font-bold text-4xl"
            style={{ letterSpacing: '0.08em' }}
          >
            AETHER
          </text>
        </svg>

        <div
          ref={statusRef}
          className="mt-12 px-6 py-2 rounded-full border border-white/5 bg-white/5 backdrop-blur-md font-mono text-[9px] uppercase tracking-[0.4em] text-[#00E5FF]/80 animate-pulse"
        >
          [ BOOTING ]
        </div>
      </div>
    </div>
  );
}
