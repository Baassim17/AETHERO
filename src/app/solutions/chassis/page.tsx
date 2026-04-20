"use client";

import { GridSection, Crosshair } from "@/components/aether/LayoutGrid";
import Image from "next/image";
import AnimatedCounter from "@/components/aether/AnimatedCounter";
import Link from "next/link";
import HydrationSafeWrapper from "@/components/aether/HydrationSafeWrapper";
import KinematicWireframeVisual from "@/components/aether/KinematicWireframeVisual";

export default function SolutionsChassisPage() {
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
                <span>CHASSIS</span>
              </div>{" "}
              <div className="overflow-hidden">
                <div className="word">
                  <h1 className="aether-h1 font-normal tracking-tight text-balance leading-[1.05]">
                    Survive extreme environments with{" "}
                    <span className="text-primary italic">Titanium</span> grade
                    tolerances.
                  </h1>
                </div>
              </div>
            </div>
          </div>
        </GridSection>

        {/* Hero Image & constraints content */}
        <GridSection className="bg-card">
          <div className="grid grid-cols-1 md:grid-cols-2 min-h-[400px] md:min-h-[600px] flex-col-reverse md:flex-row">
            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center bg-card order-2 md:order-1 border-t md:border-t-0 md:border-r border-border relative">
              <Crosshair className="absolute right-0 top-[100%] hidden md:block" />
              <div className="gsap-reveal">
                <h2 className="text-2xl md:text-3xl font-medium tracking-tight mb-8 text-foreground/90 leading-snug">
                  The physical world is not structured. The Titan Chassis brings
                  order to chaos.
                </h2>
              </div>
              <div className="gsap-reveal">
                <p className="aether-body mb-8">
                  From deep-sea mining facilities facing 400 atmospheres of
                  pressure to nuclear decommission sites bathed in radiation,
                  human bodies are the limiting factor in heavy industry.
                </p>
              </div>
              <div className="gsap-reveal">
                <p className="aether-body mb-8">
                  The Titan Chassis is a breakthrough in embodied materials
                  science. We&apos;ve replaced brittle gears with{" "}
                  <span className="text-primary font-medium">
                    oil-compensated hydrostatic joints
                  </span>{" "}
                  and fragile copper with shielded gold-palladium threading.
                </p>
              </div>
              <div className="gsap-reveal">
                <p className="aether-body font-medium text-foreground text-xl">
                  The most capable heavy-lift humanoid ever constructed.
                </p>
              </div>
              <div className="mt-12 pt-12 border-t border-border gsap-reveal">
                <p className="aether-body text-sm">
                  Aether&apos;s hardware teams utilize aerospace-grade
                  manufacturing techniques to ensure sub-millimeter precision.
                  Combined with the Atlas OS, it turns raw mechanical power into
                  graceful, intentional interaction.
                </p>
              </div>
            </div>

            <div className="relative border-b md:border-b-0 bg-card overflow-hidden flex items-center justify-center p-12 order-1 md:order-2">
              <div className="absolute top-8 left-8 text-muted-foreground/30 font-mono text-xs z-10">
                02 / CHASSIS
              </div>
              <Crosshair className="absolute left-0 top-[100%] hidden md:block" />
              <Image
                src="/images/chassis_hardware.webp"
                alt="Titan Chassis Hardware Joint"
                width={800}
                height={800}
                className="w-full h-auto object-contain scale-90 gsap-reveal transition-transform duration-[2s]"
              />
            </div>
          </div>
        </GridSection>

        {/* Tech Specs */}
        <GridSection>
          <div className="grid grid-cols-2 md:grid-cols-4">
            {[
              {
                val: 1200,
                unit: "NM Torque",
                cmp: "vs. 200 NM standard",
                suf: "",
              },
              { val: 400, unit: "ATM Rating", cmp: "Depth of 4,000m", suf: "" },
              {
                val: 1000,
                unit: "RAD/HR Survival",
                cmp: "Continuous operation",
                suf: "+",
              },
              { val: 32, unit: "DOF", cmp: "Degrees of freedom", suf: "" },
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

        {/* Deep Dive Core Systems */}
        <GridSection className="border-t border-border bg-background pb-24 md:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Block 1: Dark Mode / Critical Systems */}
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
                  <span className="font-mono text-xs uppercase tracking-widest text-[#00E5FF] font-bold">Materials Science</span>
                </div>
                <h3 className="gsap-reveal text-3xl md:text-5xl font-sans font-medium tracking-tight mb-6 leading-tight">
                  Liquid-Metal Thermals
                </h3>
                <p className="gsap-reveal font-sans text-lg text-white/70 max-w-md leading-relaxed font-light">
                  Titan operates safely inside the containment vessels of nuclear reactors. To prevent catastrophic thermal runaway, we utilize a closed-loop liquid gallium cooling system that actively transfers heat away from the logic boards and high-torque actuators.
                </p>
              </div>
            </div>

            {/* Block 2: Light Mode / Precision */}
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
                  <span className="font-mono text-xs uppercase tracking-widest text-primary font-bold">Kinematics</span>
                </div>
                <h3 className="gsap-reveal text-3xl md:text-5xl font-sans font-medium tracking-tight mb-6 text-foreground leading-tight">
                  Micron-Level Precision
                </h3>
                <p className="gsap-reveal aether-body max-w-md">
                  A heavy-lift chassis is useless if it crushes delicate controls. Titan&apos;s hands are wired with 5,000 independent piezoelectric sensors, allowing it to apply 0.1 N of force to defuse delicate hardware or 10,000 N of force to bend steel.
                </p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 border-t border-border">
            
            {/* Block 3: Light Mode / Power */}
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
                  <span className="font-mono text-xs uppercase tracking-widest text-primary font-bold">Power Architecture</span>
                </div>
                <h3 className="gsap-reveal text-3xl md:text-5xl font-sans font-medium tracking-tight mb-6 text-foreground leading-tight">
                  Solid-State Density
                </h3>
                <p className="gsap-reveal aether-body max-w-md">
                  Lithium-ion is too volatile for hazardous deployments. We utilize proprietary solid-state battery architecture woven directly into the chassis frame, providing 24 hours of continuous deployment with zero explosion risk under deep-sea pressures.
                </p>
              </div>
            </div>

            {/* Block 4: Dark Mode Visual Abstract Component */}
            <div className="relative flex items-center justify-center p-8 md:p-16 lg:p-24 bg-[#0a0b0f] overflow-hidden group min-h-[400px]">
               <KinematicWireframeVisual />
            </div>
          </div>
        </GridSection>

      </HydrationSafeWrapper>
    </main>
  );
}

