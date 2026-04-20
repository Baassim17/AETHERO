"use client";

import { useState, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icons } from "./icons";
import { cn } from "@/lib/utils";
import { MAIN_NAV_ITEMS } from "@/lib/constants";
import MobileMenu from "./MobileMenu";
import { ArrowBadge } from "./ArrowBadge";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const showGlassBackground = isHomePage;

  const navClasses = !mounted
    ? "bg-black/80 backdrop-blur-md border-b border-white/10 text-white"
    : isHomePage
      ? "bg-transparent border-b border-transparent mix-blend-difference text-white"
      : "bg-background/80 backdrop-blur-md border-b border-border text-foreground";

  return (
    <>
      <nav
        aria-label="Main navigation"
        suppressHydrationWarning
        className={cn(
          "absolute top-0 left-0 right-0 z-[10001] px-6 py-4 md:py-6 md:min-h-[180px] flex items-center md:items-start justify-between",
          navClasses,
        )}
      >
        <Link href="/" className="z-50 relative">
          <Icons.logo
            suppressHydrationWarning
            className={cn(
              "h-8 md:h-10 transition-colors duration-300",
              showGlassBackground ? "text-white" : "text-foreground",
            )}
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex flex-col space-y-0.5 absolute left-64 top-6 group/list">
          {MAIN_NAV_ITEMS.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              suppressHydrationWarning
              className={cn(
                "group flex items-center font-mono text-[13px] font-semibold uppercase tracking-widest transition-colors leading-[1.4] w-fit",
                showGlassBackground
                  ? "text-white group-has-[a:hover]/list:text-white/40 hover:!text-white font-mono"
                  : "text-foreground/70 hover:text-primary",
              )}
            >
              {" "}
              {item.name}
              <ArrowBadge />
            </Link>
          ))}
        </div>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center md:items-start space-x-6 z-50 md:mt-2">
          <Link
            href="/demo"
            suppressHydrationWarning
            className={cn(
              "hidden md:flex items-center font-mono text-[13px] font-semibold uppercase tracking-widest transition-colors leading-[1.4] group",
              showGlassBackground
                ? "text-white hover:text-[#00E5FF]"
                : "text-foreground hover:text-primary font-mono",
            )}
          >
            REQUEST DEMO
            <ArrowBadge />
          </Link>
          <button
            ref={hamburgerRef}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            suppressHydrationWarning
            className="md:hidden flex flex-col space-y-1.5 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span
              suppressHydrationWarning
              className={cn(
                "block w-6 h-0.5 transition-transform",
                showGlassBackground ? "bg-white" : "bg-foreground",
                isMobileMenuOpen ? "rotate-45 translate-y-2" : "",
              )}
            />
            <span
              suppressHydrationWarning
              className={cn(
                "block w-6 h-0.5 transition-opacity",
                showGlassBackground ? "bg-white" : "bg-foreground",
                isMobileMenuOpen ? "opacity-0" : "",
              )}
            />
            <span
              suppressHydrationWarning
              className={cn(
                "block w-6 h-0.5 transition-transform",
                showGlassBackground ? "bg-white" : "bg-foreground",
                isMobileMenuOpen ? "-rotate-45 -translate-y-2" : "",
              )}
            />
          </button>
        </div>
      </nav>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        setIsOpen={setIsMobileMenuOpen}
        triggerRef={hamburgerRef}
      />
    </>
  );
}
