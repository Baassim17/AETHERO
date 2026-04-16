"use client";

import React from "react";

export default function PressPage() {
  
  const PRESS_RELEASES = [
    { date: "March 12, 2026", title: "Aether Robotics raises $85M Series B to scale Titan production." },
    { date: "January 04, 2026", title: "Atlas OS achieves unprecedented 99.8% autonomous uptime in simulated disaster zone." },
    { date: "November 18, 2025", title: "Aether Robotics partners with Global Energy Corp for deep-sea inspections." },
  ];

  return (
    <main className="min-h-screen bg-background relative selection:bg-primary selection:text-white pt-32">
            
      <section className="relative px-6 md:px-12 lg:px-24 pt-20 pb-24 border-b border-border">
        <div className="max-w-4xl">
          <h1 className="aether-h1 mb-6">Press & Media</h1>
          <p className="aether-body max-w-2xl">
            Latest announcements, media resources, and brand guidelines for Aether Robotics.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 lg:px-24 bg-card">
         <div className="max-w-7xl mx-auto">
            <h2 className="aether-h2 mb-12">Press Releases</h2>
            <div className="border-t border-border">
               {PRESS_RELEASES.map((press, i) => (
                  <div key={i} className="py-8 border-b border-border flex flex-col md:flex-row gap-4 hover:bg-muted/30 px-4 -mx-4 transition-colors cursor-pointer rounded-lg">
                     <div className="w-48 shrink-0 font-mono text-sm text-muted-foreground">{press.date}</div>
                     <h3 className="text-xl md:text-2xl font-sans">{press.title}</h3>
                  </div>
               ))}
            </div>

            <div className="mt-24">
               <h2 className="aether-h2 mb-8">Media Kit</h2>
               <p className="aether-body mb-8">Download high-resolution logos, product photography, and executive headshots.</p>
               <button className="aether-btn-secondary">Download Assets (.ZIP)</button>
            </div>
         </div>
      </section>

          </main>
  );
}


