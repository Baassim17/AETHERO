"use client";

import React from "react";
import { GridSection, Crosshair } from "@/components/aether/LayoutGrid";
import Image from "next/image";

export default function SolutionsOSPage() {
  
  return (
    <main className="min-h-screen bg-background relative selection:bg-primary selection:text-white pt-[72px]">
      
      {/* Hero Header */}
      <GridSection className="pt-24 pb-32">
        <div className="px-6 md:px-12 lg:px-24">
           <div className="max-w-6xl relative z-10 gsap-reveal-header">
             <div className="aether-breadcrumb mb-16">
                 <span>01 — Solutions</span>
                 <span className="w-12 h-px bg-border"></span>
                 <span>Software</span>
             </div>
             <div className="overflow-hidden">
               <div className="word">
                 <h1 className="aether-h1 font-normal tracking-tight text-balance leading-[1.05]">
                   Reduce AI latency by <span className="text-primary italic">1000x</span> with continuous embodied intelligence.
                 </h1>
               </div>
             </div>
           </div>
        </div>
      </GridSection>

      {/* Hero Image & constraints content */}
      <GridSection className="bg-card">
         <div className="grid grid-cols-1 md:grid-cols-2 min-h-[600px]">
            <div className="relative border-b md:border-b-0 md:border-r border-border bg-card overflow-hidden flex items-center justify-center p-12">
               <div className="absolute top-8 left-8 text-muted-foreground/30 font-mono text-xs z-10">01 / OS</div>
               <Image 
                 src="/images/os_chip.png" 
                 alt="Neuromorphic Atlas OS Chip" 
                 width={800} height={800} 
                 className="w-full h-auto object-contain scale-90 gsap-reveal transition-transform duration-[2s]"
               />
               <Crosshair className="absolute right-0 top-[100%] hidden md:block" />
            </div>
            
            <div className="p-8 md:p-16 lg:p-24 flex flex-col justify-center bg-card">
               <div className="gsap-reveal">
                 <h2 className="text-2xl md:text-3xl font-medium tracking-tight mb-8 text-foreground/90 leading-snug">
                    AI demand is exploding. Bigger models, more inference, continuous real-world mapping.
                 </h2>
               </div>
                <div className="gsap-reveal"><p className="aether-body mb-8">
                   Moore&apos;s Law has flattened. Energy per operation has plateaued. The physical constraints of traditional computing are now the absolute bottleneck for autonomous systems.
                </p></div>
               <div className="gsap-reveal"><p className="aether-body mb-8">
                  Energy is now the defining constraint on power budgets, thermal envelopes, and payload lifetimes.
               </p></div>
               <div className="gsap-reveal"><p className="aether-body font-medium text-foreground text-xl">
                  The most promising path forward is <span className="text-primary italic">silicon that computes with physics</span>.
               </p></div>
                <div className="mt-12 pt-12 border-t border-border gsap-reveal">
                   <p className="aether-body text-sm">
                      Aether&apos;s physics-based ASICs relax the assumptions made in traditional computing, allowing for stochastic, stateful, and asynchronous computing, unlocking orders-of-magnitude more efficient computation.
                   </p>
                </div>
            </div>
         </div>
      </GridSection>

      {/* Features Grid */}
      <GridSection>
         <div className="grid grid-cols-1 md:grid-cols-3">
            {[
               {
                  num: "01",
                  title: "Thermodynamic AI",
                  desc: "Analog systems that naturally settle into low-energy states, replicating complex optimization algorithms instantly without digital overhead.",
                  icon: <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
               },
               {
                  num: "02",
                  title: "Stateful Inference",
                  desc: "Inherent memory inside the physical structure of the architecture eliminates memory wall latency during crucial autonomous decisions.",
                  icon: <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
               },
               {
                  num: "03",
                  title: "Asynchronous Exec.",
                  desc: "No global clock. Nodes compute strictly based on immediate signal availability, reducing wasted cycles for parallel perception tasks.",
                  icon: <path d="M12 2v20m-5-5l5 5 5-5m0-10L12 2 7 7"/>
               }
            ].map((feature, i) => (
               <div key={i} className={`aether-feature-card group gsap-reveal ${i < 2 ? 'border-b md:border-b-0 md:border-r' : ''}`}>
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute top-8 right-8 font-mono text-[10px] text-muted-foreground group-hover:text-primary transition-colors">{feature.num}</div>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-8 transition-transform group-hover:scale-110">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">{feature.icon}</svg>
                  </div>
                  <h3 className="font-sans text-2xl font-semibold mb-4 text-foreground">{feature.title}</h3>
                  <p className="aether-body text-base">
                     {feature.desc}
                  </p>
               </div>
            ))}
         </div>
      </GridSection>
      
      <div className="h-24 bg-background" />

          </main>
  );
}


