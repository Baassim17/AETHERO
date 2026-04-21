"use client";

import Link from "next/link";
import { useState } from "react";
import { FOOTER_COMPANY_LINKS, FOOTER_PLATFORM_LINKS } from "@/lib/constants";
import { Icons } from "./icons";

export default function FooterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    console.log("Newsletter subscription (coming soon):", email);
  };

  return (
    <footer className="bg-surface-dark text-white py-12 md:py-16 footer-section overflow-hidden">
      <div className="aether-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-16 md:mb-24">
          
          <div className="md:col-span-5 flex flex-col items-start pr-8">
            <Icons.logo className="h-8 text-white mb-8" />
            <p className="font-mono text-[11px] md:text-xs uppercase tracking-[0.2em] text-white/40 max-w-sm leading-relaxed">
              Built for the environments humans cannot survive.
            </p>
          </div>
          
          <div className="md:col-span-2 flex flex-col space-y-4">
            <span className="font-mono text-[10px] uppercase tracking-widest text-primary/80 mb-4 font-bold">Company</span>
            {FOOTER_COMPANY_LINKS.map((link) => (
              <Link key={link.name} href={link.href} className="text-sm font-sans hover:text-primary transition-colors hover:translate-x-1 inline-block transform duration-200">
                {link.name}
              </Link>
            ))}
          </div>

          <div className="md:col-span-2 flex flex-col space-y-4">
            <span className="font-mono text-[10px] uppercase tracking-widest text-primary/80 mb-4 font-bold">Platform</span>
            {FOOTER_PLATFORM_LINKS.map((link) => (
              <Link key={link.name} href={link.href} className="text-sm font-sans hover:text-primary transition-colors hover:translate-x-1 inline-block transform duration-200">
                {link.name}
              </Link>
            ))}
          </div>

          <div className="md:col-span-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-primary/80 mb-6 block font-bold">Subscribe to Dispatches</span>
            {subscribed ? (
              <p className="font-mono text-sm text-primary">Thanks! We&apos;ll be in touch soon.</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex group/form" aria-label="Email subscription">
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  aria-label="Email address"
                  className="bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-primary flex-1 text-sm font-sans transition-colors placeholder:text-white/20"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="border-b border-white/10 py-3 px-4 hover:text-primary hover:border-primary transition-all group-hover/form:translate-x-1"
                >
                  <Icons.arrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between font-mono text-[10px] text-white/30 uppercase tracking-widest">
          <p>&copy; 2026 Aether Robotics Inc. All rights reserved.</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
