"use client";

import React from "react";
import Link from "next/link";
import { Icons } from "@/components/aether/icons";
import { GridSection } from "@/components/aether/LayoutGrid";

export default function ResearchPage() {
  
  const RESEARCH_PAPERS = [
    {
      title: "Self-Supervised Locomotion in Microgravity",
      date: "Mar 2026",
      category: "Robotics",
    },
    {
      title: "Neural Architectures for Radiation-Dense Zones",
      date: "Feb 2026",
      category: "Materials Science",
    },
    {
      title: "Distributed Swarm Intelligence in Deep-Sea Mining",
      date: "Dec 2025",
      category: "AI",
    },
    {
      title: "Energy Recovery from High-Torque Actuators",
      date: "Oct 2025",
      category: "Hardware",
    }
  ];

  return (
    <main className="min-h-screen bg-background relative selection:bg-primary selection:text-white pt-32">
            
      {/* Research Hero */}
      <GridSection className="pt-24 pb-32">
        <div className="px-6 md:px-12 lg:px-24">
          <div className="max-w-4xl gsap-reveal-header">
            <div className="aether-breadcrumb mb-16">
              <span>02 — Research</span>
              <span className="w-12 h-px bg-border"></span>
            </div>
            <div className="overflow-hidden">
              <div className="word">
                <h1 className="aether-h1 font-normal tracking-tight text-balance leading-[1.05]">
                  Moving from pre-programmed paths to <span className="text-primary italic">true robotic autonomy</span>.
                </h1>
              </div>
            </div>
            <div className="gsap-reveal">
              <p className="aether-body max-w-2xl mb-12">
                Our research team works at the intersection of embodied AI, materials science, and extreme-environment engineering to solve problems previously thought impossible.
              </p>
            </div>
          </div>
        </div>
      </GridSection>

      {/* Publications List */}
      <section className="py-24 px-6 md:px-12 lg:px-24 border-b border-border bg-card">
         <div className="max-w-7xl mx-auto">
            <div className="gsap-reveal"><h2 className="aether-h2 mb-16">Latest Publications</h2></div>
            
            <div className="border-t border-border">
              {RESEARCH_PAPERS.map((paper, idx) => (
                <div key={idx} className="gsap-reveal group border-b border-border py-8 md:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-muted/30 transition-colors px-4 -mx-4 rounded-xl cursor-pointer">
                  <div className="flex-1">
                     <div className="flex items-center gap-4 mb-4">
                        <span className="font-mono text-sm uppercase text-primary font-bold">{paper.category}</span>
                        <span className="font-mono text-sm text-muted-foreground">{paper.date}</span>
                     </div>
                     <h3 className="text-2xl md:text-4xl font-sans font-medium tracking-tight group-hover:text-primary transition-colors">{paper.title}</h3>
                  </div>
                  <div className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 group-hover:translate-x-0 duration-300">
                    <div className="w-12 h-12 rounded-full border border-primary flex items-center justify-center text-primary">
                       <Icons.arrowRight className="w-5 h-5 -rotate-45" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 text-center">
               <Link href="/writing" className="aether-btn-secondary">
                 View all articles
               </Link>
            </div>
         </div>
      </section>

          </main>
  );
}


