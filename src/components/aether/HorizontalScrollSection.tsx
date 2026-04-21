"use client";

import { useRef, useLayoutEffect, useState } from "react";
import RoboCanvas, { RoboCanvasHandle } from "./RoboCanvas";
import { gsap, ScrollTrigger } from "@/lib/gsap-init";

interface TelemetryPanelProps {
  stage: string;
  title: React.ReactNode;
  description: string;
  status: string;
  dataPoints?: { label: string; value: string }[];
  idx: number;
}

function TelemetryPanel({ stage, title, description, status, dataPoints, idx }: TelemetryPanelProps) {
  return (
    <div 
      className="h-full w-screen flex items-center px-8 md:px-24 lg:px-32 scroll-panel relative"
      data-index={idx}
    >
      <div className="scroll-panel-content relative z-20 max-w-2xl w-full md:w-[60%]">
        {/* Glassmorphism card */}
        <div
          className="relative rounded-xl p-6 sm:p-8 md:p-10 flex flex-col min-h-[300px] md:min-h-[380px] overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(0,229,255,0.06) 0%, rgba(0,0,0,0.55) 60%, rgba(0,229,255,0.03) 100%)",
            backdropFilter: "blur(20px) saturate(160%)",
            WebkitBackdropFilter: "blur(20px) saturate(160%)",
            border: "1px solid rgba(0,229,255,0.18)",
            borderLeft: "2px solid #00E5FF",
            boxShadow: "0 0 40px rgba(0,229,255,0.08), inset 0 1px 0 rgba(0,229,255,0.12), 0 8px 32px rgba(0,0,0,0.6)",
          }}
        >
          {/* Subtle top-edge cyan shimmer */}
          <div
            className="absolute top-0 left-0 right-0 h-px pointer-events-none"
            style={{ background: "linear-gradient(90deg, transparent 0%, #00E5FF 40%, rgba(0,229,255,0.4) 70%, transparent 100%)" }}
          />
          {/* Faint inner radial glow (top-left) */}
          <div
            className="absolute -top-12 -left-12 w-48 h-48 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(0,229,255,0.10) 0%, transparent 70%)" }}
          />

          {/* Header row */}
          <div className="flex items-center gap-6 mb-8 relative z-10">
            <span
              className="font-mono text-xs uppercase tracking-[0.3em] font-bold"
              style={{ color: "#00E5FF", textShadow: "0 0 10px rgba(0,229,255,0.6)" }}
            >
              {stage}
            </span>
            <div className="h-px flex-1" style={{ background: "linear-gradient(90deg, rgba(0,229,255,0.3), rgba(255,255,255,0.06))" }} />
            <span
              className="font-mono text-xs uppercase tracking-[0.2em]"
              style={{ color: "#00E5FF", textShadow: "0 0 8px rgba(0,229,255,0.5)" }}
            >
              {status}
            </span>
          </div>

          {/* Title */}
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.05] mb-6 text-white drop-shadow-lg whitespace-normal overflow-hidden relative z-10">
            {title}
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-white/70 leading-relaxed mb-0 max-w-xl relative z-10">
            {description}
          </p>

          {/* Data points */}
          {dataPoints && (
            <div
              className="pt-6 mt-6 md:mt-auto flex flex-wrap gap-x-12 gap-y-6 relative z-10"
              style={{ borderTop: "1px solid rgba(0,229,255,0.15)" }}
            >
              {dataPoints.map((dp, i) => (
                <div key={i} className="min-w-[100px]">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-white/50 mb-2">{dp.label}</div>
                  <div
                    className="font-mono text-lg md:text-xl font-semibold"
                    style={{ color: "#00E5FF", textShadow: "0 0 12px rgba(0,229,255,0.5)" }}
                  >
                    {dp.value}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const panels: Omit<TelemetryPanelProps, "idx">[] = [
  {
    stage: "Stage 01",
    title: "Perception Engine",
    description: "Atlas ingests lidar, stereoscopic vision, and thermal data at 120hz. It constructs a real-time 3D semantic map.",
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
    description: "Using reinforcement learning models, Atlas simulates thousands of movement trajectories per second.",
    status: "COMPUTING",
    dataPoints: [
      { label: "Paths/sec", value: "12,400" },
      { label: "Model", value: "RL-v4.2" },
      { label: "Confidence", value: "99.7%" },
    ],
  },
  {
    stage: "Stage 03",
    title: "Precision Execution",
    description: "The Titan chassis executes with sub-millimeter precision, adjusting faster than human reflexes.",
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
  const stickyRef = useRef<HTMLDivElement>(null);
  const roboRef = useRef<RoboCanvasHandle>(null);
  const [viewportHeight, setViewportHeight] = useState<number | null>(null);

  useLayoutEffect(() => {
    const setVH = () => setViewportHeight(window.innerHeight);
    setVH();
    window.addEventListener("resize", setVH);
    return () => window.removeEventListener("resize", setVH);
  }, []);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    let ctx: ReturnType<typeof gsap.context> | null = null;

    const init = () => {
      ctx = gsap.context(() => {
        const totalWidth = track.scrollWidth - window.innerWidth;
        if (totalWidth <= 0) return;

        // Initialise panel content to hidden
        const panelElements = section.querySelectorAll(".scroll-panel");
        panelElements.forEach((panel) => {
          const content = panel.querySelector(".scroll-panel-content");
          if (content) gsap.set(content, { y: 40, autoAlpha: 0 });
        });

        const horizontalTween = gsap.to(track, {
          x: () => -(track.scrollWidth - window.innerWidth),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${track.scrollWidth - window.innerWidth}`,
            pin: true,
            scrub: 1, // Smoother scrub
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              roboRef.current?.updateProgress(self.progress);
            },
          },
        });

        panelElements.forEach((panel) => {
          const content = panel.querySelector(".scroll-panel-content");
          if (content) {
            gsap.to(content, {
              y: 0,
              autoAlpha: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontalTween,
                start: "left 80%",
                end: "left 30%",
                scrub: true,
              },
            });
          }
        });
      }, section);

      // Force a refresh after a frame to ensure pins are calculated correctly
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };

    // Delay slightly to allow useGsapAnimations (Lenis) to set up
    const timer = setTimeout(init, 100);

    return () => {
      clearTimeout(timer);
      ctx?.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-black text-white" id="research">
      <div ref={stickyRef} className="sticky top-0 w-full overflow-hidden" style={viewportHeight ? { height: `${viewportHeight}px` } : { height: "100vh" }}>
        <div className="absolute inset-0 z-0">
          <RoboCanvas ref={roboRef} />
        </div>

        <div className="absolute inset-0 z-[1] pointer-events-none bg-black/50" />

        <div 
          ref={trackRef} 
          className="relative z-10 flex h-full will-change-transform"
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