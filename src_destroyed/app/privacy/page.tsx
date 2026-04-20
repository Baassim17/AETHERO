"use client";

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-background relative selection:bg-primary selection:text-white pt-[72px] md:pt-[180px] md:pt-[180px]">
      <section className="relative px-6 md:px-12 lg:px-24 py-20 border-b border-border bg-card">
        <div className="max-w-3xl mx-auto space-y-8">
          <h1 className="aether-h1 mb-12">Privacy Policy</h1>
          <p className="aether-body">Last updated: April 13, 2026</p>
          <p className="aether-body text-muted-foreground">
            Aether Robotics Inc. (&quot;we,&quot; &quot;our,&quot; or
            &quot;us&quot;) is committed to protecting your privacy. This
            Privacy Policy explains how your personal information is collected,
            used, and disclosed by Aether Robotics.
          </p>
          <h3 className="aether-h3 mt-8">Information We Collect</h3>
          <p className="aether-body text-muted-foreground">
            We collect information directly from you when you request a demo for
            our platform, apply for a career, or contact us. This may include
            your name, email address, company name, and project details.
          </p>
          <h3 className="aether-h3 mt-8">Telemetry Data</h3>
          <p className="aether-body text-muted-foreground">
            For deployed Titan Chassis units, Atlas OS collects anonymized
            spatial mapping and environmental telemetry data to improve the
            global swarm intelligence. No personally identifiable information is
            collected by our hardware unless explicitly configured by the
            enterprise partner.
          </p>
        </div>
      </section>
    </main>
  );
}
