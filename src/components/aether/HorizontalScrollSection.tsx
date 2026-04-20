"use client";

import { useRef, useLayoutEffect } from "react";
import RoboCanvas, { RoboCanvasHandle } from "./RoboCanvas";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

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
          <div className="bg-black/40 backdrop-blur-md border border-white/10 border-l-2 border-l-[#00E5FF] rounded-sm p-6 sm:p-8 md:p-10 flex flex-col min-h-[300px] md:min-h-[380px]">
          <div className="flex items-center gap-6 mb-8">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#00E5FF] font-bold">{stage}</span>
            <div className="h-px flex-1 bg-white/10" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00E5FF]">{status}</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.05] mb-6 text-white drop-shadow-lg whitespace-normal overflow-hidden">
            {title}
          </h2>

          <p className="text-lg md:text-xl text-white/70 leading-relaxed mb-0 max-w-xl">
            {description}
          </p>

          {dataPoints && (
            <div className="pt-6 mt-6 md:mt-auto border-t border-white/15 flex flex-wrap gap-x-12 gap-y-6">
              {dataPoints.map((dp, i) => (
                <div key={i} className="min-w-[100px]">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-white/50 mb-2">{dp.label}</div>
                  <div className="font-mono text-lg md:text-xl text-white font-medium">{dp.value}</div>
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
  const roboRef = useRef<RoboCanvasHandle>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const totalWidth = track.scrollWidth - window.innerWidth;
      
      const horizontalTween = gsap.to(track, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${totalWidth}`,
          pin: true,
          scrub: 0.5,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            roboRef.current?.updateProgress(self.progress);
          }
        }
      });

      const panelElements = section.querySelectorAll(".scroll-panel");
      panelElements.forEach((panel) => {
        const content = panel.querySelector(".scroll-panel-content");

        if (content) {
          gsap.to(content,
            {
              y: 0,
              opacity: 1,
              scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontalTween,
                start: "left 80%",
                end: "left 30%",
                scrub: true,
              }
            }
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-black text-white" id="research">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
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
