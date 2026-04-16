"use client";

import React, { useRef, useEffect } from "react";
import RoboCanvas, { RoboCanvasHandle } from "./RoboCanvas";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

interface TelemetryPanelProps {
  stage: string;
  title: string;
  description: string;
  status: string;
  dataPoints?: { label: string; value: string }[];
  idx: number;
}

function TelemetryPanel({ stage, title, description, status, dataPoints, idx }: TelemetryPanelProps) {
  return (
    <div 
      className="w-screen h-full shrink-0 relative flex items-center px-8 md:px-24 lg:px-32 z-10 select-none scroll-panel"
      data-index={idx}
    >
      {/* Watermark Stage Numeral */}
      <div className="scroll-panel-watermark">
        {(idx + 1).toString().padStart(2, "0")}
      </div>

      {/* Content Panel - Left aligned, taking approx 45% width on desktop */}
      <div className="relative z-10 max-w-2xl w-full md:w-[45%] flex flex-col">
        {/* Stage & Status Row */}
        <div className="flex items-center gap-6 mb-8 scroll-panel-content">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#00E5FF] font-bold">
            {stage}
          </span>
          <div className="h-[1px] w-8 bg-white/20" />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
            {status}
          </span>
        </div>

        {/* Heading - Serif style to match Hero */}
        <h2 className="font-serif font-normal text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.05] mb-8 text-white scroll-panel-content">
          {title}
        </h2>

        {/* Description - Constrained width */}
        <p className="font-sans text-lg md:text-xl text-white/50 leading-relaxed font-light mb-12 max-w-md scroll-panel-content">
          {description}
        </p>

        {/* Data Specs Grid */}
        {dataPoints && dataPoints.length > 0 && (
          <div className="pt-10 border-t border-white/10 flex flex-wrap gap-x-12 gap-y-6 scroll-panel-content">
            {dataPoints.map((dp, i) => (
              <div key={i} className="flex flex-col">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/25 mb-2">{dp.label}</span>
                <span className="font-mono text-lg text-white font-medium">{dp.value}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const panels: Omit<TelemetryPanelProps, "idx">[] = [
  {
    stage: "Stage 01",
    title: "Perception Engine",
    description: "Atlas ingests lidar, stereoscopic vision, and thermal data at 120hz. It constructs a dense real-time 3D semantic map of its surroundings, identifying structural weaknesses instantly.",
    status: "ACTIVE",
    dataPoints: [
      { label: "Refresh Rate", value: "120 Hz" },
      { label: "Sensors", value: "LiDAR + IR" },
      { label: "Latency", value: "<8ms" },
    ],
  },
  {
    stage: "Stage 02",
    title: "Predictive Planning",
    description: "Using reinforcement learning models trained on simulated disaster scenarios, Atlas simulates thousands of potential movement trajectories per second to determine the optimal kinetic path.",
    status: "COMPUTING",
    dataPoints: [
      { label: "Trajectories/s", value: "12,400" },
      { label: "Model", value: "RL-v4.2" },
      { label: "Confidence", value: "99.7%" },
    ],
  },
  {
    stage: "Stage 03",
    title: "Precision Execution",
    description: "The Titan chassis executes the plan with sub-millimeter precision. Advanced balancing acts faster than human reflexes to adjust to shifting rubble or unexpected structural failures.",
    status: "EXECUTING",
    dataPoints: [
      { label: "Accuracy", value: "±0.3mm" },
      { label: "Response", value: "2.1ms" },
      { label: "Payload", value: "180kg" },
    ],
  },
];

export default function HorizontalScrollSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const roboRef = useRef<RoboCanvasHandle>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      // Define a total duration for the timeline that corresponds to the number of panels
      // This makes the math for staggering much more predictable
      const totalDuration = panels.length;

      // 1. Core Horizontal Track Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        }
      });

      // Horizontal movement - now explicitly spanning the total duration
      tl.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: "none",
        duration: totalDuration,
      }, 0);

      // 3D Frame Sync - use a separate ScrollTrigger to ensure proper progress calculation
      // This animates a proxy object from 0 to 1 synced with scroll progress
      gsap.to({ progress: 0 }, {
        progress: 1,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            roboRef.current?.updateProgress(self.progress);
          }
        }
      });

      // 2. Individual Panel Content Staggers
      const panelsElements = track.querySelectorAll(".scroll-panel");
      
      panelsElements.forEach((panel, i) => {
        const content = panel.querySelectorAll(".scroll-panel-content");
        const watermark = panel.querySelector(".scroll-panel-watermark");
        
        // Each panel i starts exactly at time i
        const panelStart = i;
        
        // Add staggered content entrance linked to scroll progress
        tl.from(content, {
          y: 60,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: "power2.out",
        }, panelStart + 0.2); // Start animating content slightly after the panel arrives

        if (watermark) {
          tl.from(watermark, {
            x: -150,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out"
          }, panelStart);
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative bg-black text-white"
      id="research"
    >
      <div className="relative h-screen w-full overflow-hidden flex items-center">
        
        {/* 3D Animation Space Background Container */}
        <div className="absolute inset-0 z-0 flex items-center justify-center bg-black pointer-events-none">
          <div className="relative w-full h-full opacity-100">
             <RoboCanvas ref={roboRef} />
             {/* Gradient overlay: Heavier on the left for text legibility, clearing for the 3D content */}
             <div className="absolute inset-0 bg-gradient-to-r from-[#0a0b0f] via-[#0a0b0f]/80 to-transparent" />
          </div>
        </div>

        {/* Horizontal Track content */}
        <div 
          ref={trackRef} 
          className="relative z-10 flex h-full items-center"
          style={{ width: `${panels.length * 100}vw` }}
        >
          {panels.map((panel, idx) => (
            <TelemetryPanel key={idx} idx={idx} {...panel} />
          ))}
        </div>
      </div>
    </section>
  );
}
