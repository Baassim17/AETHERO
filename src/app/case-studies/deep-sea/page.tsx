"use client";

import React from "react";
import Link from "next/link";

import SonarFusionVisual from "@/components/aether/SonarFusionVisual";

export default function DeepSeaCaseStudyPage() {
  
  return (
    <main className="min-h-screen bg-background relative selection:bg-primary selection:text-white pt-32">
            
      <section className="relative px-6 md:px-12 lg:px-24 pt-20 pb-24 border-b border-border">
        <div className="max-w-5xl">
          <div className="aether-label mb-6">Case Study — Deep Sea Environments</div>
          <h1 className="aether-h1 mb-6 text-balance">Operating 4000 Meters Below Sea Level</h1>
          <p className="aether-body max-w-3xl">
            Autonomous maintenance of subsea infrastructure under crushing hydrostatic pressure and zero-visibility environments.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 lg:px-24 border-b border-border bg-card">
         <div className="max-w-4xl mx-auto space-y-16">
            <div>
               <h2 className="aether-h2 mb-6">The Challenge</h2>
               <p className="aether-body">
                  Deep-sea oil and gas infrastructure, as well as underwater communication cables, require routine maintenance. Human divers cannot survive past 500 meters, and tethered ROVs (Remotely Operated Vehicles) suffer from catastrophic entanglement risks and latency. We needed an untethered, fully autonomous humanoid to perform intricate valve manipulation at 400 atmospheres of pressure.
               </p>
            </div>
            
            <SonarFusionVisual />

            <div>
               <h2 className="aether-h2 mb-6">The Solution: Oil-Compensated Joints</h2>
               <p className="aether-body">
                   To prevent implosion, the Titan Chassis was modified with oil-filled, pressure-compensated actuation cavities. This equalizes internal and external pressure flawlessly. Without light, Atlas OS utilized multi-beam acoustic sonar fusion and touch-sensitive haptic fingertips to &quot;see&quot; and manipulate subsea valves with millimeter precision.
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-border pt-16">
               <div>
                  <div className="text-4xl font-mono text-primary mb-2">400 ATM</div>
                  <div className="aether-label">Pressure Resistance</div>
               </div>
               <div>
                  <div className="text-4xl font-mono text-primary mb-2">Zero</div>
                  <div className="aether-label">Visibility Required</div>
               </div>
            </div>
         </div>
      </section>

      <section className="py-32 px-6 md:px-12 lg:px-24 bg-foreground text-background text-center flex items-center justify-center">
         <div>
            <h2 className="aether-h2 mb-8 max-w-2xl">Solve impossible terrestrial problems</h2>
            <Link href="/demo" className="aether-btn-primary">
               Request a Demo
            </Link>
         </div>
      </section>

          </main>
  );
}


