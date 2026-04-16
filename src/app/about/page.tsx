"use client";

import React from "react";

export default function AboutPage() {
  
  return (
    <main className="min-h-screen bg-background relative selection:bg-primary selection:text-white pt-32">
            
      <section className="relative px-6 md:px-12 lg:px-24 pt-20 pb-24 border-b border-border">
        <div className="max-w-5xl">
          <h1 className="aether-h1 mb-6">Designed for exactly what you can&apos;t do.</h1>
          <p className="aether-body max-w-3xl">
            Aether Robotics was founded on a simple premise: human potential should not be limited by human biology.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 lg:px-24 border-b border-border bg-card">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-7xl mx-auto">
            <div>
               <div className="aether-label mb-6">Our Mission</div>
               <p className="aether-body mb-8">
                  We build general-purpose autonomous humanoids for the most hazardous industrial environments on Earth. From nuclear decommissioning to deep-sea mining, our robots go where humans cannot survive.
               </p>
               <p className="aether-body mb-8">
                  The future of heavy industry relies on automation, but existing robotics are rigid, pre-programmed, and brittle in unstructured environments. We are solving this through continuous, embodied intelligence.
               </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
               {/* Minimal team/company stats grid */}
               <div className="bg-muted p-8 rounded-xl flex flex-col justify-center">
                  <div className="text-4xl font-mono text-primary mb-2">2024</div>
                  <div className="aether-label !text-muted-foreground">Founded</div>
               </div>
               <div className="bg-muted p-8 rounded-xl flex flex-col justify-center">
                  <div className="text-4xl font-mono text-primary mb-2">SF</div>
                  <div className="aether-label !text-muted-foreground">Headquarters</div>
               </div>
               <div className="bg-muted p-8 rounded-xl flex flex-col justify-center">
                  <div className="text-4xl font-mono text-primary mb-2">120+</div>
                  <div className="aether-label !text-muted-foreground">Patents Filed</div>
               </div>
               <div className="bg-muted p-8 rounded-xl flex flex-col justify-center">
                  <div className="text-4xl font-mono text-primary mb-2">$85M</div>
                  <div className="aether-label !text-muted-foreground">Funding</div>
               </div>
            </div>
         </div>
      </section>

          </main>
  );
}


