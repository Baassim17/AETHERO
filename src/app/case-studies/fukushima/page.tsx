"use client";

import React from "react";
import Link from "next/link";

import RadiationMappingVisual from "@/components/aether/RadiationMappingVisual";

export default function FukushimaCaseStudyPage() {
  
  return (
    <main className="min-h-screen bg-background relative selection:bg-primary selection:text-white pt-32">
            
      <section className="relative px-6 md:px-12 lg:px-24 pt-20 pb-24 border-b border-border">
        <div className="max-w-5xl">
          <div className="aether-label mb-6">Case Study — Nuclear Decommissioning</div>
          <h1 className="aether-h1 mb-6 text-balance">Deployed in Fukushima Cleanup Operations</h1>
          <p className="aether-body max-w-3xl">
            Deploying radiation-hardened autonomous humanoids to dismantle contaminated fuel debris where 1000 Rad/hr lethal doses prevent human access.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 lg:px-24 border-b border-border bg-card">
         <div className="max-w-4xl mx-auto space-y-16">
            <div>
               <h2 className="aether-h2 mb-6">The Challenge</h2>
               <p className="aether-body">
                  Following the 2011 meltdown, the reactors at Fukushima Daiichi contained highly radioactive fuel debris. Traditional remote-controlled rovers failed due to radiation destroying their circuitry, and human access is lethal in minutes. A fully autonomous, radiation-hardened system was required to navigate the unstructured rubble and physically dismantle the debris.
               </p>
            </div>
            
            <RadiationMappingVisual />

            <div>
               <h2 className="aether-h2 mb-6">The Solution: Titan + Atlas</h2>
               <p className="aether-body">
                   Aether Robotics deployed a swarm of Titan Chassis units equipped with the Atlas OS. Protected by dual-layered lead-bismuth shielding, the hardware survived continuous 1500 Rad/hr exposure. The offline neuromorphic compute allowed the units to make real-time decisions on debris removal without relying on severed cables or blocked radio frequencies.
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-border pt-16">
               <div>
                  <div className="text-4xl font-mono text-primary mb-2">98%</div>
                  <div className="aether-label">Uptime in High-Rad Zones</div>
               </div>
               <div>
                  <div className="text-4xl font-mono text-primary mb-2">400+ tons</div>
                  <div className="aether-label">Debris Safely Dismantled</div>
               </div>
            </div>
         </div>
      </section>

      <section className="py-32 px-6 md:px-12 lg:px-24 bg-foreground text-background text-center flex items-center justify-center">
         <div>
            <h2 className="aether-h2 mb-8 max-w-2xl">Explore our deployment capabilities</h2>
            <Link href="/demo" className="aether-btn-primary">
               Request Engineering Spec
            </Link>
         </div>
      </section>

          </main>
  );
}


