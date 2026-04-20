"use client";

import { GridSection, Crosshair } from "@/components/aether/LayoutGrid";
import Image from "next/image";
import Link from "next/link";
import HydrationSafeWrapper from "@/components/aether/HydrationSafeWrapper";
import AnimatedCounter from "@/components/aether/AnimatedCounter";
import NeuralCoreVisual from "@/components/aether/NeuralCoreVisual";

export default function SolutionsOSPage() {
  return (
    <main className="min-h-screen bg-background relative selection:bg-primary selection:text-white pt-[72px] md:pt-[180px]">
      <HydrationSafeWrapper>
        {/* Hero Header */}
        <GridSection className="pt-24 pb-32">
          <div className="px-6 md:px-12 lg:px-24">
            <div className="max-w-6xl relative z-10 gsap-reveal-header" id="hero-headline">
              <div className="aether-breadcrumb mb-16">
                <span>01 - Solutions</span>
                <span className="w-12 h-px bg-border"></span>
                <span>OS</span>
              </div>{" "}
              <div className="overflow-hidden">
                <div className="word">
                  <h1 className="aether-h1 font-normal tracking-tight text-balance leading-[1.05]">
                    Reduce AI latency by{" "}
                    <span className="text-primary italic">1000x</span> with
                    continuous embodied intelligence.
                  </h1>
                </div>
              </div>
            </div>
          </div>
        </GridSection>

        {/* Hero Image & constraints content */}
        <GridSection className="bg-card">
          <div className="grid grid-cols-1 md:grid-cols-2 min-h-[400px] md:min-h-[600px]">
            <div className="relative border-b md:border-b-0 md:border-r border-border bg-card overflow-hidden flex items-center justify-center p-8 md:p-12 lg:p-16">
              <div className="absolute top-8 left-8 text-muted-foreground/30 font-mono text-xs z-10">
                01 / OS
              </div>
              <Image
                src="/images/os_chip.webp"
                alt="Neuromorphic Atlas OS Chip"
                width={800}
                height={800}
                className="w-full h-auto object-contain scale-90 gsap-reveal transition-transform duration-[2s]"
              />
              <Crosshair className="absolute right-0 top-[100%] hidden md:block" />
            </div>

            <div className="p-8 md:p-16 lg:p-24 flex flex-col justify-center bg-card">
              <div className="gsap-reveal">
                <h2 className="text-2xl md:text-3xl font-medium tracking-tight mb-8 text-foreground/90 leading-snug">
                  AI demand is exploding. Bigger models, more inference,
                  continuous real-world mapping.
                </h2>
              </div>
              <div className="gsap-reveal">
                <p className="aether-body mb-8">
                  Moore&apos;s Law has flattened. Energy per operation has
                  plateaued. The physical constraints of traditional computing
                  are now the absolute bottleneck for autonomous systems.
                </p>
              </div>
              <div className="gsap-reveal">
                <p className="aether-body mb-8">
                  Energy is now the defining constraint on power budgets,
                  thermal envelopes, and payload lifetimes.
                </p>
              </div>
              <div className="gsap-reveal">
                <p className="aether-body font-medium text-foreground text-xl">
                  The most promising path forward is{" "}
                  <span className="text-primary italic">
                    silicon that computes with physics
                  </span>
                  .
                </p>
              </div>
              <div className="mt-12 pt-12 border-t border-border gsap-reveal">
                <p className="aether-body text-sm">
                  Aether&apos;s physics-based ASICs relax the assumptions made
                  in traditional computing, allowing for stochastic, stateful,
                  and asynchronous computing, unlocking orders-of-magnitude more
                  efficient computation.
                </p>
              </div>
            </div>
          </div>
        </GridSection>

        {/* Tech Specs */}
        <GridSection>
          <div className="grid grid-cols-2 md:grid-cols-4">
            {[
              {
                val: 10,
                unit: "µs Latency",
                cmp: "vs. 5ms standard",
                suf: "",
              },
              { val: 99, unit: "Bandwidth Saved", cmp: "Localized inference", suf: "%" },
              {
                val: 1000,
                unit: "Speedup Execution",
                cmp: "Over traditional OS",
                suf: "x",
              },
              { val: 1000, unit: "Hz Control Loop", cmp: "Deterministic updates", suf: "+" },
            ].map((stat, i) => (
              <div
                key={i}
                className={`p-8 md:p-12 lg:p-16 relative group cursor-default ${i !== 3 ? "border-r" : ""} ${i < 2 ? "border-b md:border-b-0" : ""} border-border hover:bg-muted/30 transition-colors`}
              >
                <div className="text-4xl lg:text-5xl font-mono text-primary mb-4 flex items-baseline gsap-reveal group-hover:scale-105 transition-transform origin-left">
                  <AnimatedCounter
                    value={stat.val}
                    duration={2}
                    suffix={stat.suf}
                  />
                </div>
                <div className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-foreground font-semibold mb-2 gsap-reveal">
                  {stat.unit}
                </div>
                <div className="font-mono text-[10px] text-muted-foreground/60 gsap-reveal">
                  {stat.cmp}
                </div>
              </div>
            ))}
          </div>
        </GridSection>

        {/* Deep Dive Software Architecture */}
        <GridSection className="border-t border-border bg-background pb-24 md:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Block 1: Dark Mode / Neural Sync */}
            <div className="p-8 md:p-16 lg:p-24 border-b lg:border-b-0 lg:border-r border-border flex flex-col justify-between relative bg-[#0a0b0f] text-white overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00E5FF]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="absolute top-6 right-8 flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-[#00E5FF]/50 rounded-sm animate-pulse" />
                <div className="font-mono text-xs font-medium text-[#00E5FF]/50 uppercase tracking-widest leading-none">
                  SYS.01
                </div>
              </div>
              <div className="absolute top-0 left-0 w-16 h-16 border-t border-l border-white/[0.05]" />
              <div className="absolute bottom-0 right-0 w-16 h-16 border-b border-r border-white/[0.05]" />
              <div className="relative z-10">
                <div className="gsap-reveal mb-8 md:mb-12">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#00E5FF] font-bold">Execution</span>
                </div>
                <h3 className="gsap-reveal text-3xl md:text-5xl font-sans font-medium tracking-tight mb-6 leading-tight">
                  Real-Time Microkernel
                </h3>
                <p className="gsap-reveal font-sans text-lg text-white/70 max-w-md leading-relaxed font-light">
                  Standard operating systems are built for throughput, not determinism. Atlas OS is a hyper-optimized microkernel guaranteeing sub-10-microsecond context switching, ensuring actuator commands never wait on garbage collection or heavy I/O interrupts.
                </p>
              </div>
            </div>

            {/* Block 2: Light Mode / Distributed Inference */}
            <div className="p-8 md:p-16 lg:p-24 flex flex-col justify-between relative overflow-hidden group hover:bg-muted/30 transition-colors duration-500 bg-card">
              <div className="absolute top-6 right-8 flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-primary/50 rounded-sm animate-pulse" />
                <div className="font-mono text-xs font-medium text-muted-foreground/50 uppercase tracking-widest leading-none">
                  SYS.02
                </div>
              </div>
              <div className="absolute top-0 left-0 w-16 h-16 border-t border-l border-foreground/[0.05]" />
              <div className="absolute bottom-0 right-0 w-16 h-16 border-b border-r border-foreground/[0.05]" />
              <div className="relative z-10">
                <div className="gsap-reveal mb-8 md:mb-12">
                  <span className="font-mono text-xs uppercase tracking-widest text-primary font-bold">Neural Engine</span>
                </div>
                <h3 className="gsap-reveal text-3xl md:text-5xl font-sans font-medium tracking-tight mb-6 text-foreground leading-tight">
                  Distributed Inference
                </h3>
                <p className="gsap-reveal aether-body max-w-md">
                  Instead of passing all sensor data to a central GPU, Atlas OS distributes inference across localized neuromorphic nodes at the joints and fingertips. This localized processing reduces bus bandwidth by 99% and cuts reaction time to virtually zero.
                </p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 border-t border-border">
            
            {/* Block 3: Light Mode / Toolchain */}
             <div className="p-8 md:p-16 lg:p-24 flex flex-col justify-between relative overflow-hidden group hover:bg-muted/30 transition-colors duration-500 border-b lg:border-b-0 lg:border-r border-border bg-card">
              <div className="absolute top-6 right-8 flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-primary/50 rounded-sm animate-pulse" />
                <div className="font-mono text-xs font-medium text-muted-foreground/50 uppercase tracking-widest leading-none">
                  SYS.03
                </div>
              </div>
              <div className="absolute top-0 left-0 w-16 h-16 border-t border-l border-foreground/[0.05]" />
              <div className="absolute bottom-0 right-0 w-16 h-16 border-b border-r border-foreground/[0.05]" />
              <div className="relative z-10">
                <div className="gsap-reveal mb-8 md:mb-12">
                  <span className="font-mono text-xs uppercase tracking-widest text-primary font-bold">Compiler</span>
                </div>
                <h3 className="gsap-reveal text-3xl md:text-5xl font-sans font-medium tracking-tight mb-6 text-foreground leading-tight">
                  Direct-to-Silicon
                </h3>
                <p className="gsap-reveal aether-body max-w-md">
                  Our proprietary compiler ingests standard PyTorch and JAX models and compiles them directly into physics-based analog weights. No CUDA overhead, no massive software abstraction layers—just pure mathematical intent translated seamlessly into physical states.
                </p>
              </div>
            </div>

            {/* Block 4: Dark Mode Visual Abstract Component - Data Stream */}
            <div className="relative p-0 bg-[#0a0b0f] overflow-hidden group min-h-[400px]">
               <NeuralCoreVisual />
            </div>
          </div>
        </GridSection>

      </HydrationSafeWrapper>
    </main>
  );
}

