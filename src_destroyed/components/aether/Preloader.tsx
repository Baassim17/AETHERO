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
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    // Check if we've already seen the preloader in this session
    if (typeof window !== "undefined") {
      const hasSeen = sessionStorage.getItem("aether-preloader-seen");
      if (hasSeen) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setComplete(true);
        // Dispatch custom event to let other components know preloader finished
        window.dispatchEvent(new CustomEvent("preloaderComplete"));
        return;
      }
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
          
          // Dispatch custom event to let other components know preloader finished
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

      // 1. Initial Flicker/Scan
      tl.from(".scan-line", {
        scaleX: 0,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.inOut",
      });

      // 2. Ring Calibration
      tl.fromTo(
        ".logo-ring",
        { strokeDasharray: "100 100", strokeDashoffset: 100 },
        { strokeDashoffset: 0, duration: 1.5, ease: "expo.inOut" },
        "-=0.2"
      );
      tl.from(".logo-dot", { scale: 0, duration: 0.5, ease: "back.out(2)" }, "-=0.8");

      // 3. Text Reveal (Glitch-style)
      tl.from(textRef.current, {
        opacity: 0,
        filter: "blur(10px)",
        scale: 1.1,
        transformOrigin: "center",
        duration: 1.2,
        ease: "power4.out",
      }, "-=0.5");

      // 4. Status Logs Loop
      messages.forEach((msg, i) => {
        tl.call(() => {
          if (statusRef.current) statusRef.current.innerText = msg;
        }, [], i * 0.4 + 0.5);
      });

      // Cleanup lines
      tl.to(".scan-line", { opacity: 0, duration: 0.3 }, "-=0.5");
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn(
        "fixed inset-0 z-[100000] flex flex-col items-center justify-center bg-[#0a0b0f] overflow-hidden",
        complete ? "hidden pointer-events-none" : "flex"
      )}
      style={{ isolation: 'isolate' }}
    >
      {/* Decorative scanning lines */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="scan-line absolute h-px w-full bg-[#00E5FF]/30"
            style={{ top: `${20 * (i + 1)}%` }}
          />
        ))}
      </div>

      <div className="relative flex flex-col items-center">
        <svg
          ref={logoRef}
          viewBox="0 0 200 80"
          className="w-48 md:w-64 h-auto text-white"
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
              strokeWidth="2"
            />
            <circle
              className="logo-dot"
              cx="170"
              cy="40"
              r="4"
              fill="#00E5FF"
            />
          </g>
          <text
            ref={textRef}
            x="10"
            y="55"
            fill="currentColor"
            className="font-sans font-bold text-4xl"
            style={{ letterSpacing: '0.05em' }}
          >
            AETHER
          </text>
        </svg>

        {/* Status Log */}
        <div
          ref={statusRef}
          className="mt-8 font-mono text-[10px] uppercase tracking-[0.35em] text-[#00E5FF] opacity-80"
        >
          [ BOOTING ]
        </div>
      </div>

      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#00E5FF]/5 blur-[120px] rounded-full pointer-events-none" />
    </div>
  );
}
