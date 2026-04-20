"use client";

import Link from "next/link";

import RadiationMappingVisual from "@/components/aether/RadiationMappingVisual";

export default function FukushimaCaseStudyPage() {
  return (
    <main className="min-h-screen bg-background relative selection:bg-primary selection:text-white pt-[72px] md:pt-[180px] md:pt-[180px]">
      <section className="relative px-6 md:px-12 lg:px-24 py-20 border-b border-border">
        <div className="max-w-5xl">
          <div className="aether-label mb-6">
            Case Study — Nuclear Decommissioning
          </div>
          <h1 className="aether-h1 mb-6 text-balance">
            Deployed in Fukushima Cleanup Operations
          </h1>
          <p className="aether-body max-w-3xl">
            Deploying radiation-hardened autonomous humanoids to dismantle
            contaminated fuel debris where 1000 Rad/hr lethal doses prevent
            human access.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 lg:px-24 border-b border-border bg-card">
        <div className="max-w-4xl mx-auto space-y-16">
          <div>
            <h2 className="aether-h2 mb-6">The Challenge</h2>
            <p className="aether-body">
              Following the 2011 meltdown, the reactors at Fukushima Daiichi
              contained highly radioactive fuel debris. Traditional
              remote-controlled rovers failed due to radiation destroying their
              circuitry, and human access is lethal in minutes. A fully
              autonomous, radiation-hardened system was required to navigate the
              unstructured rubble and physically dismantle the debris.
            </p>
          </div>

          <RadiationMappingVisual />

          <div>
            <h2 className="aether-h2 mb-6">The Solution: Titan + Atlas</h2>
            <p className="aether-body">
              Aether Robotics deployed a swarm of Titan Chassis units equipped
              with the Atlas OS. Protected by dual-layered lead-bismuth
              shielding, the hardware survived continuous 1500 Rad/hr exposure.
              The offline neuromorphic compute allowed the units to make
              real-time decisions on debris removal without relying on severed
              cables or blocked radio frequencies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-border pt-16">
            <div>
              <div className="text-4xl font-mono text-primary mb-2">98%</div>
              <div className="aether-label">Uptime in High-Rad Zones</div>
            </div>
            <div>
              <div className="text-4xl font-mono text-primary mb-2">
                400+ tons
              </div>
              <div className="aether-label">Debris Safely Dismantled</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-40 px-6 md:px-12 lg:px-24 bg-[#0a0b0f] text-white text-center flex items-center justify-center">
        <div className="flex flex-col items-center max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-7xl lg:text-[84px] font-sans font-medium tracking-tight mb-8 leading-[1.05]">
            Ready to deploy continuous<br/>intelligence?
          </h2>
          
          <div className="font-mono text-[10px] md:text-[11px] text-[#00E5FF] uppercase tracking-[0.3em] font-bold mb-16">
            Currently deploying with 3 enterprise partners
          </div>
          
          <Link 
            href="/demo" 
            className="px-10 py-5 bg-[#00E5FF] text-black rounded-full font-mono text-xs font-bold uppercase tracking-widest hover:bg-white transition-all duration-300 shadow-[0_0_40px_rgba(0,229,255,0.2)] hover:shadow-[0_0_60px_rgba(255,255,255,0.3)] hover:scale-105"
          >
            Request Demo
          </Link>
          
          <Link 
            href="/case-studies" 
            className="mt-12 font-mono text-[10px] md:text-[11px] text-white/40 hover:text-white uppercase tracking-[0.2em] transition-colors flex items-center gap-2 group"
          >
            OR EXPLORE OUR CASE STUDIES <span className="text-white/20 group-hover:text-white group-hover:translate-x-1 transition-all">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
