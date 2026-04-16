"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icons } from "./icons";
import { cn } from "@/lib/utils";
import { MAIN_NAV_ITEMS } from "@/lib/constants";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  // Set mounted state
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  // Handle scroll to toggle the navbar background
  useEffect(() => {
    if (!mounted) return;
    
    const handleScroll = () => {
      // Threshold for showing the glass background
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    // Initial check
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [mounted]);

  // Determine if we should show the transparent/blend style or the glass style
  // Home page top: Transparent + Blend
  // Home page scrolled: Glass
  // Other pages: Glass
  const showGlassBackground = !isHomePage || isScrolled;

  // Default to dark background before mount to prevent white flash
  const navClasses = !mounted 
    ? "bg-black/80 backdrop-blur-md border-b border-white/10 text-white"
    : isHomePage 
      ? "bg-transparent border-b border-transparent mix-blend-difference text-white"
      : "bg-background/80 backdrop-blur-md border-b border-border text-foreground";

  return (
    <>
      <nav 
        className={cn(
          "absolute top-0 left-0 right-0 z-[10001] px-6 py-4 flex items-center justify-between transition-transform duration-300 ease-in-out",
          navClasses
        )}
      >
        <Link href="/" className="z-50 relative">
          <Icons.logo className={cn("h-8 md:h-10 transition-colors duration-300", !showGlassBackground ? "text-white" : "text-foreground")} />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex flex-col space-y-0.5 absolute left-64 top-6 group/list">
          {MAIN_NAV_ITEMS.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group flex items-center font-mono text-[13px] font-semibold uppercase tracking-widest transition-colors leading-[1.4] w-fit",
                !showGlassBackground 
                  ? "text-white group-hover/list:text-white/40 hover:!text-white" 
                  : "text-foreground/70 hover:text-primary"
              )}
            >
              {item.name}
              <span className="ml-2 w-3.5 h-3.5 bg-primary text-primary-foreground flex items-center justify-center text-[10px] opacity-0 group-hover:opacity-100 transition-opacity rounded-[1px] font-sans overflow-hidden relative">
                <span className="absolute inset-0 flex items-center justify-center transition-transform duration-[400ms] ease-in-out translate-x-0 translate-y-0 group-hover:translate-x-3 group-hover:-translate-y-3">
                  ↗
                </span>
                <span className="absolute inset-0 flex items-center justify-center transition-transform duration-[400ms] ease-in-out -translate-x-3 translate-y-3 group-hover:translate-x-0 group-hover:translate-y-0">
                  ↗
                </span>
              </span>
            </Link>
          ))}
        </div>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center space-x-6 z-50">
          <Link
            href="/demo"
            className={cn(
              "hidden md:flex items-center font-mono text-[13px] font-semibold uppercase tracking-widest transition-colors leading-[1.4] group",
              !showGlassBackground ? "text-white" : "text-foreground hover:text-primary"
            )}
          >
            REQUEST DEMO
            <span className="ml-2 w-3.5 h-3.5 bg-primary text-primary-foreground flex items-center justify-center text-[10px] opacity-0 group-hover:opacity-100 transition-opacity rounded-[1px] font-sans overflow-hidden relative">
              <span className="absolute inset-0 flex items-center justify-center transition-transform duration-[400ms] ease-in-out translate-x-0 translate-y-0 group-hover:translate-x-3 group-hover:-translate-y-3">
                ↗
              </span>
              <span className="absolute inset-0 flex items-center justify-center transition-transform duration-[400ms] ease-in-out -translate-x-3 translate-y-3 group-hover:translate-x-0 group-hover:translate-y-0">
                ↗
              </span>
            </span>
          </Link>
          <button
            className="md:hidden flex flex-col space-y-1.5 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span
              className={cn(
                "block w-6 h-0.5 transition-transform",
                !showGlassBackground ? "bg-white" : "bg-foreground",
                isMobileMenuOpen ? "rotate-45 translate-y-2" : ""
              )}
            />
            <span
              className={cn(
                "block w-6 h-0.5 transition-opacity",
                !showGlassBackground ? "bg-white" : "bg-foreground",
                isMobileMenuOpen ? "opacity-0" : ""
              )}
            />
            <span
              className={cn(
                "block w-6 h-0.5 transition-transform",
                !showGlassBackground ? "bg-white" : "bg-foreground",
                isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
              )}
            />
          </button>
        </div>
      </nav>

      <MobileMenu isOpen={isMobileMenuOpen} setIsOpen={setIsMobileMenuOpen} />
    </>
  );
}
