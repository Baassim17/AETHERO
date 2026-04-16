"use client";

import React, { useState } from "react";

export default function DemoPage() {
    const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-background relative selection:bg-primary selection:text-white pt-32">
            
      <section className="relative px-6 md:px-12 lg:px-24 pt-20 pb-24 border-b border-border">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
           <div>
              <h1 className="aether-h1 mb-6">Request Access</h1>
              <p className="aether-body mb-12">
                Deploy Aether Robotics systems to your high-risk environments. Get in touch with our engineering team to discuss capabilities and integration.
              </p>
              
              <div className="space-y-6">
                 <div>
                    <h4 className="font-sans font-semibold mb-2">Global Headquarters</h4>
                    <p className="font-sans text-muted-foreground">100 Cybernetics Way<br/>San Francisco, CA 94105</p>
                 </div>
                 <div>
                    <h4 className="font-sans font-semibold mb-2">Direct Inquiry</h4>
                    <p className="font-mono text-sm text-primary">deployment@aetherrobotics.com</p>
                 </div>
              </div>
           </div>

           <div className="bg-card border border-border p-8 md:p-12 rounded-2xl">
              {submitted ? (
                 <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary text-2xl font-bold">✓</div>
                    <h3 className="aether-h3">Request Received</h3>
                    <p className="aether-body">Our deployment specialists will contact you within 24 hours.</p>
                 </div>
              ) : (
                 <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                       <div className="space-y-2">
                          <label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">First Name</label>
                          <input type="text" required className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors" />
                       </div>
                       <div className="space-y-2">
                          <label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Last Name</label>
                          <input type="text" required className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors" />
                       </div>
                    </div>
                    <div className="space-y-2">
                       <label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Company / Organization</label>
                       <input type="text" required className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors" />
                    </div>
                    <div className="space-y-2">
                       <label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Work Email</label>
                       <input type="email" required className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors" />
                    </div>
                    <div className="space-y-2">
                       <label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Project Details</label>
                       <textarea required rows={4} className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors resize-none"></textarea>
                    </div>
                    <button type="submit" className="w-full aether-btn-primary">
                       Submit Request
                    </button>
                 </form>
              )}
           </div>
        </div>
      </section>

          </main>
  );
}


