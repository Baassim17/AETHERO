"use client";

import React from "react";

export default function TermsOfServicePage() {
  
  return (
    <main className="min-h-screen bg-background relative selection:bg-primary selection:text-white pt-32">
            
      <section className="relative px-6 md:px-12 lg:px-24 pt-20 pb-24 border-b border-border bg-card">
        <div className="max-w-3xl mx-auto space-y-8">
          <h1 className="aether-h1 mb-12">Terms of Service</h1>
          <p className="aether-body">Last updated: April 13, 2026</p>
          <p className="aether-body text-muted-foreground">
             Please read these Legal Terms carefully before using the Aether Robotics website or deploying any Atlas OS software or Titan Chassis hardware.
          </p>
          <h3 className="aether-h3 mt-8">Use License</h3>
           <p className="aether-body text-muted-foreground">
              Permission is granted to temporarily download one copy of the materials (information or software) on Aether Robotics&apos; website for personal, non-commercial transitory viewing only.
           </p>
          <h3 className="aether-h3 mt-8">Hardware Deployments</h3>
          <p className="aether-body text-muted-foreground">
             All hardware deployments are subject to a separate Enterprise Master Services Agreement (MSA). The materials on this website do not constitute an offer to sell hardware to unverified parties.
          </p>
        </div>
      </section>

          </main>
  );
}


