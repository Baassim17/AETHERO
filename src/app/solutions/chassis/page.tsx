"use client";

import React from "react";
import { GridSection, Crosshair } from "@/components/aether/LayoutGrid";
import Image from "next/image";
import AnimatedCounter from "@/components/aether/AnimatedCounter";
import Link from "next/link";

export default function SolutionsChassisPage() {
  
  return (
    <main className="min-h-screen bg-background relative selection:bg-primary selection:text-white pt-[72px]">
      
      {/* Hero Header */}
      <GridSection className="pt-24 pb-32">
        <div className="px-6 md:px-12 lg:px-24">
           <div className="max-w-6xl relative z-10 gsap-reveal-header">
             <div className="aether-breadcrumb mb-16">
                 <span>02 — Solutions</span>
                 <span className="w-12 h-px bg-border"></span>
                 <span>Hardware</span>
             </div>
             <div className="overflow-hidden">
               <div className="word">
                 <h1 className="aether-h1 font-normal tracking-tight text-balance leading-[1.05]">
                   Survive extreme environments with <span className="text-primary italic">Titanium</span> grade tolerances.
                 </h1>
               </div>
             </div>
           </div>
        </div>
      </GridSection>

      {/* Hero Image & constraints content */}
      <GridSection className="bg-card">
         <div className="grid grid-cols-1 md:grid-cols-2 min-h-[600px] flex-col-reverse md:flex-row">
            <div className="p-8 md:p-16 lg:p-24 flex flex-col justify-center bg-card order-2 md:order-1 border-t md:border-t-0 md:border-r border-border relative">
               <Crosshair className="absolute right-0 top-[100%] hidden md:block" />
               <div className="gsap-reveal">
                 <h2 className="text-2xl md:text-3xl font-medium tracking-tight mb-8 text-foreground/90 leading-snug">
                    The physical world is not structured. The Titan Chassis brings order to chaos.
                 </h2>
               </div>
               <div className="gsap-reveal"><p className="aether-body mb-8">
                  From deep-sea mining facilities facing 400 atmospheres of pressure to nuclear decommission sites bathed in radiation, human bodies are the limiting factor in heavy industry.
               </p></div>
                <div className="gsap-reveal"><p className="aether-body mb-8">
                   The Titan Chassis is a breakthrough in embodied materials science. We&apos;ve replaced brittle gears with <span className="text-primary font-medium">oil-compensated hydrostatic joints</span> and fragile copper with shielded gold-palladium threading.
                </p></div>
               <div className="gsap-reveal"><p className="aether-body font-medium text-foreground text-xl">
                  The most capable heavy-lift humanoid ever constructed.
               </p></div>
                <div className="mt-12 pt-12 border-t border-border gsap-reveal">
                   <p className="aether-body text-sm">
                      Aether&apos;s hardware teams utilize aerospace-grade manufacturing techniques to ensure sub-millimeter precision. Combined with the Atlas OS, it turns raw mechanical power into graceful, intentional interaction.
                   </p>
                </div>
            </div>

            <div className="relative border-b md:border-b-0 bg-card overflow-hidden flex items-center justify-center p-12 order-1 md:order-2">
               <div className="absolute top-8 left-8 text-muted-foreground/30 font-mono text-xs z-10">02 / CHASSIS</div>
               <Crosshair className="absolute left-0 top-[100%] hidden md:block" />
               <Image 
                 src="/images/chassis_hardware.png" 
                 alt="Titan Chassis Hardware Joint" 
                 width={800} height={800} 
                 className="w-full h-auto object-contain scale-90 gsap-reveal transition-transform duration-[2s]"
               />
            </div>
         </div>
      </GridSection>

      {/* Tech Specs */}
      <GridSection>
         <div className="grid grid-cols-2 md:grid-cols-4">
            {[
               { val: 1200, unit: "NM Torque", cmp: "vs. 200 NM standard", suf: "" },
               { val: 400, unit: "ATM Rating", cmp: "Depth of 4,000m", suf: "" },
               { val: 1000, unit: "RAD/HR Survival", cmp: "Continuous operation", suf: "+" },
               { val: 32, unit: "DOF", cmp: "Degrees of freedom", suf: "" }
            ].map((stat, i) => (
               <div key={i} className={`p-8 md:p-12 lg:p-16 relative group cursor-default ${i !== 3 ? 'border-r' : ''} ${i < 2 ? 'border-b md:border-b-0' : ''} border-border hover:bg-muted/30 transition-colors`}>
                  <div className="text-4xl lg:text-5xl font-mono text-primary mb-4 flex items-baseline gsap-reveal group-hover:scale-105 transition-transform origin-left">
                     <AnimatedCounter value={stat.val} duration={2} suffix={stat.suf} />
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

      {/* Next Step Section */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-background text-center flex flex-col items-center">
         <div className="gsap-reveal"><span className="aether-label mb-6 text-primary">Integration</span></div>
         <div className="gsap-reveal"><h2 className="aether-h2 mb-10 max-w-2xl">Deploy Titan with Atlas OS</h2></div>
         <div className="gsap-reveal">
           <Link href="/demo" className="aether-btn-primary">
             Discuss Requirements
           </Link>
         </div>
      </section>

          </main>
  );
}


