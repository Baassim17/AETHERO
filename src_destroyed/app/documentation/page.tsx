"use client";

import React from "react";

export default function DocumentationPage() {
  
  return (
    <main className="min-h-screen bg-background relative selection:bg-primary selection:text-white pt-32">
            
      <section className="relative px-6 md:px-12 lg:px-24 pt-20 pb-24 border-b border-border">
        <div className="max-w-4xl">
          <h1 className="aether-h1 mb-6">Documentation</h1>
          <p className="aether-body max-w-2xl">
            Technical guides and deployment procedures for the Atlas OS and Titan Chassis.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 lg:px-24 bg-card">
         <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="aether-h2">Access Restricted</h2>
            <p className="aether-body">Hardware and software documentation is currently restricted to active enterprise partners and deployment engineers.</p>
            <button className="aether-btn-primary mt-8">Login with Partner Portal</button>
         </div>
      </section>

          </main>
  );
}


