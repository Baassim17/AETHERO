"use client";

import Link from "next/link";
import { Icons } from "@/components/aether/icons";
import { GridSection } from "@/components/aether/LayoutGrid";
import HydrationSafeWrapper from "@/components/aether/HydrationSafeWrapper";

export default function PressPage() {
  const PRESS_RELEASES = [
    {
      date: "March 12, 2026",
      category: "Corporate",
      title: "Aether Robotics raises $150M Series B to scale Titan production.",
      excerpt: "The round, led by Vanguard Ventures, will accelerate the deployment of humanoid labor in high-risk industrial sites.",
    },
    {
      date: "January 04, 2026",
      category: "Technical",
      title: "Atlas OS achieves unprecedented 99.8% autonomous uptime in simulated disaster zone.",
      excerpt: "New benchmarks demonstrate the reliability of distributed neural architectures in communications-denied environments.",
    },
    {
      date: "November 18, 2025",
      category: "Partnership",
      title: "Aether Robotics partners with Global Energy Corp for deep-sea inspections.",
      excerpt: "A multi-year agreement to deploy radiation-hardened systems for underwater reactor maintenance.",
    },
  ];

  return (
    <main className="min-h-screen bg-background relative selection:bg-primary selection:text-white pt-[72px] md:pt-[180px]">
      <HydrationSafeWrapper>
        {/* Press Hero */}
        <GridSection className="pt-24 pb-32">
          <div className="absolute top-0 left-0 right-0 bottom-0 aether-dot-grid opacity-30 pointer-events-none" />
          <div className="px-6 md:px-12 lg:px-24 relative z-10">
            <div className="max-w-4xl gsap-reveal-header" id="hero-headline">
              <div className="aether-breadcrumb mb-16">
                <span>05 - Press & Media</span>
                <span className="w-12 h-px bg-border"></span>
              </div>
              <div className="overflow-hidden mb-8">
                <div className="word">
                  <h1 className="aether-h1 font-normal tracking-tight text-balance leading-[1.05]">
                    The latest dispatches from the <span className="text-primary italic">Aether ecosystem</span>.
                  </h1>
                </div>
              </div>
              <div className="gsap-reveal">
                <p className="aether-body max-w-2xl">
                  Official announcements, technical breakthroughs, and media resources 
                  from the frontier of embodied intelligence.
                </p>
              </div>
            </div>
          </div>
        </GridSection>

        {/* Press Releases List */}
        <GridSection borderBottom={true} className="bg-card/30">
          <div className="px-6 md:px-12 lg:px-24 py-24 w-full">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
              <h2 className="text-3xl md:text-5xl font-sans font-medium tracking-tight">
                Press Releases
              </h2>
              <div className="h-px flex-1 bg-border hidden md:block mx-12 mb-4 opacity-50" />
            </div>

            <div className="space-y-4">
              {PRESS_RELEASES.map((press, i) => (
                <div
                  key={i}
                  className="group relative p-8 md:p-12 bg-background border border-border rounded-2xl hover:border-primary transition-all duration-500 hover:shadow-2xl hover:shadow-black/5 flex flex-col md:flex-row gap-10 items-start cursor-pointer"
                >
                  <div className="w-full md:w-48 shrink-0 flex flex-col gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-primary font-bold">
                      {press.category}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {press.date}
                    </span>
                  </div>
                  
                  <div className="flex-1 space-y-4">
                    <h3 className="text-2xl md:text-3xl font-sans font-medium leading-tight group-hover:text-primary transition-colors">
                      {press.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed max-w-2xl">
                      {press.excerpt}
                    </p>
                  </div>

                  <div className="shrink-0 self-end md:self-center opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                    <div className="w-10 h-10 rounded-full border border-primary flex items-center justify-center text-primary">
                      <Icons.arrowRight className="w-4 h-4 -rotate-45" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </GridSection>

        {/* Assets & Contact */}
        <GridSection borderBottom={false} className="pb-24 md:pb-32">
          <div className="px-6 md:px-12 lg:px-24 py-24 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-32">
              
              {/* Media Kit */}
              <div className="space-y-8 gsap-reveal">
                <div className="aether-label">Resources</div>
                <h2 className="text-3xl md:text-5xl font-sans font-medium">Media Kit</h2>
                <p className="aether-body max-w-lg">
                  Download high-resolution assets including brand logos, Titan chassis 
                  product photography, and executive headshots.
                </p>
                <button className="py-5 px-10 bg-foreground text-background font-mono text-xs uppercase tracking-[0.2em] font-bold hover:bg-primary hover:text-white transition-all rounded-sm flex items-center group">
                  Download Assets (.ZIP)
                  <Icons.arrowRight className="ml-4 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Contact */}
              <div className="bg-muted p-10 md:p-16 rounded-3xl border border-border flex flex-col justify-center gsap-reveal">
                <h3 className="text-2xl font-sans font-medium mb-6">Media Inquiries</h3>
                <p className="text-muted-foreground mb-10 leading-relaxed max-w-sm">
                  For interview requests, technical data deep-dives, or brand partnerships, 
                  please establish a secure connection with our communications team.
                </p>
                <Link 
                  href="mailto:press@aetherrobotics.com" 
                  className="text-xl md:text-2xl font-sans text-foreground hover:text-primary transition-colors border-b border-border hover:border-primary pb-2 inline-block w-fit"
                >
                  press@aetherrobotics.com
                </Link>
                <div className="mt-12 flex gap-6 grayscale opacity-50">
                   <Icons.twitter className="w-5 h-5" />
                   <Icons.linkedin className="w-5 h-5" />
                </div>
              </div>

            </div>
          </div>
        </GridSection>
      </HydrationSafeWrapper>
    </main>
  );
}
