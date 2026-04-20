"use client";

import React from "react";

export default function APIReferencePage() {
  
  return (
    <main className="min-h-screen bg-background relative selection:bg-primary selection:text-white pt-32">
            
      <section className="relative px-6 md:px-12 lg:px-24 pt-20 pb-24 border-b border-border">
        <div className="max-w-4xl">
          <h1 className="aether-h1 mb-6">API Reference</h1>
          <p className="aether-body max-w-2xl">
            Integrate your enterprise systems with the Atlas OS continuous intelligence telemetry stream.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 lg:px-24 bg-card">
         <div className="max-w-3xl mx-auto space-y-12">
            <div>
               <h3 className="aether-h3 mb-4">Authentication</h3>
               <p className="aether-body mb-4">All API requests require an API key in the Authorization header. Keys are issued per-deployment.</p>
               <div className="bg-muted p-4 rounded text-sm font-mono text-muted-foreground overflow-x-auto">
                 Authorization: Bearer ae_test_123456789
               </div>
            </div>
            
            <div className="pt-8 border-t border-border">
               <h3 className="aether-h3 mb-4">GET /v1/telemetry</h3>
               <p className="aether-body mb-4">Retrieves the latest real-time telemetry from an active Titan Chassis unit.</p>
               <div className="bg-muted p-4 rounded text-sm font-mono text-muted-foreground overflow-x-auto">
                 {`{
  "unit_id": "titan-omega-04",
  "status": "active",
  "environmental": {
    "temp_c": 45.2,
    "radiation_rad": 12.5,
    "pressure_atm": 1.0
  }
}`}
               </div>
            </div>
         </div>
      </section>

          </main>
  );
}


