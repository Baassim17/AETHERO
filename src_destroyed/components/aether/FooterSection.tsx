"use client";

import React from "react";
import Link from "next/link";
import { FOOTER_COMPANY_LINKS, FOOTER_PLATFORM_LINKS } from "@/lib/constants";
import { Icons } from "./icons";

export default function FooterSection() {
  return (
    <footer className="bg-foreground text-background py-16 md:py-24 footer-section">
      <div className="aether-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-24">
          
          <div className="md:col-span-4 flex flex-col items-start">
            <Icons.logo className="h-10 text-background mb-8" />
            <p className="font-mono text-sm uppercase tracking-widest text-muted max-w-xs leading-relaxed">
              Built for the environments humans cannot survive.
            </p>
          </div>
          
          <div className="md:col-span-2 flex flex-col space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-muted/50 mb-2">Company</span>
            {FOOTER_COMPANY_LINKS.map((link) => (
              <Link key={link.name} href={link.href} className="hover:text-primary transition-colors hover:translate-x-1 inline-block transform duration-200">
                {link.name}
              </Link>
            ))}
          </div>

          <div className="md:col-span-2 flex flex-col space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-muted/50 mb-2">Platform</span>
            {FOOTER_PLATFORM_LINKS.map((link) => (
              <Link key={link.name} href={link.href} className="hover:text-primary transition-colors hover:translate-x-1 inline-block transform duration-200">
                {link.name}
              </Link>
            ))}
          </div>

          <div className="md:col-span-4">
            <span className="font-mono text-xs uppercase tracking-widest text-muted/50 mb-6 block">Subscribe to Dispatches</span>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-transparent border-b border-muted/30 pb-2 focus:outline-none focus:border-background flex-1 text-sm font-sans"
              />
              <button className="border-b border-muted/30 pb-2 px-4 hover:text-primary hover:border-primary transition-colors">
                <Icons.arrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-muted/20 flex flex-col md:flex-row items-center justify-between font-mono text-xs text-muted/60">
          <p>© 2026 Aether Robotics Inc. All rights reserved.</p>
          <div className="flex space-x-6 mt-6 md:mt-0">
            <Link href="/privacy" className="hover:text-background transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-background transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
