"use client";

import { useLayoutEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { gsap, ScrollTrigger } from '@/lib/gsap-init';
import Lenis from '@studio-freight/lenis';

/**
 * useGsapAnimations - The central engine for site-wide smooth scrolling and entrance animations.
 * Implements "Best Behavior" by balancing cinematic reveals with native browser navigation.
 */
export const useGsapAnimations = () => {
  const pathname = usePathname();
  const ctxRef = useRef<ReturnType<typeof gsap.context> | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const tickerCbRef = useRef<((time: number) => void) | null>(null);
  const initializedRef = useRef(false);

  // 1. Enable standard browser scroll restoration for high-quality "Back" navigation.
  useLayoutEffect(() => {
    if (typeof window !== 'undefined' && window.history.scrollRestoration) {
      window.history.scrollRestoration = 'auto';
    }
  }, []);

  useLayoutEffect(() => {
    // 2. Setup Plugins & Global Config
    gsap.registerPlugin(ScrollTrigger);
    gsap.config({ nullTargetWarn: false });
    
    // Config ScrollTrigger for high-performance SPA navigation
    ScrollTrigger.config({ 
      limitCallbacks: true,
      ignoreMobileResize: true
    });

    // 3. Initialize Smooth Scrolling (Lenis)
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    // Sync GSAP ticker with Lenis
    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };
    tickerCbRef.current = tickerCb;
    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    const initGsap = () => {
      if (initializedRef.current) return;
      initializedRef.current = true;

      // 4. Scoped GSAP Context for Flawless Cleanup
      const ctx = gsap.context(() => {
        const container = document.getElementById("content-wrapper");

        /**
         * Core Entrance Animation Logic
         */
        const prepareEntrance = () => {
          const headers = (container ?? document).querySelectorAll('#hero-headline, .gsap-reveal-header');
          gsap.set(headers, { autoAlpha: 0 });
          headers.forEach(header => {
            const words = header.querySelectorAll('.word');
            if (words.length > 0) gsap.set(words, { y: '100%', autoAlpha: 0 });
          });
        };

        const runEntranceAnimations = () => {
          const headers = (container ?? document).querySelectorAll('#hero-headline, .gsap-reveal-header');
          
          headers.forEach(header => {
            const words = header.querySelectorAll('.word');
            if (words.length > 0) {
              gsap.set(header, { autoAlpha: 1 });
              gsap.to(words, { 
                y: '0%', 
                autoAlpha: 1, 
                duration: 1.4, 
                ease: "expo.out", 
                stagger: 0.08, 
                overwrite: "auto"
              });
            } else {
              gsap.to(header, { autoAlpha: 1, duration: 1.2, ease: "power2.out", overwrite: "auto" });
            }
          });

          const scrollIndicator = (container ?? document).querySelector('#scroll-indicator');
          if (scrollIndicator) {
            gsap.to(scrollIndicator, { autoAlpha: 1, y: 0, duration: 1, delay: 0.6, ease: "power2.out", overwrite: "auto" });
          }
        };

        const hasSeenPreloader = sessionStorage.getItem("aether-preloader-seen") === "true";
        if (hasSeenPreloader) {
          prepareEntrance();
          requestAnimationFrame(runEntranceAnimations);
        } else {
          prepareEntrance();
          window.addEventListener("preloaderComplete", () => {
            // Small delay to let the preloader exit animation start before we reveal
            setTimeout(runEntranceAnimations, 100);
          }, { once: true });
        }

        // 6. Global Parallax & Reveal Listeners
        const parallaxElements = (container ?? document).querySelectorAll<HTMLElement>('.parallax-bg');
        parallaxElements.forEach((el) => {
          gsap.to(el, {
            yPercent: 20,
            ease: "none",
            scrollTrigger: {
              trigger: el.closest('section') || el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            }
          });
        });

        const revealElements = (container ?? document).querySelectorAll<HTMLElement>('.gsap-reveal');
        revealElements.forEach((el) => {
          gsap.fromTo(el,
            { y: 30, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: {
                trigger: el,
                start: "top 85%",
                toggleActions: "play none none none"
              }
            }
          );
        });
      });

      ctxRef.current = ctx;
      
      // 7. Robust Layout Refresh
      // Delay refresh slightly to account for dynamic content and hydration shifts
      setTimeout(() => {
        ScrollTrigger.refresh();
      }, 500);
    };

    const ctxTimeout = setTimeout(initGsap, 10);

    // 8. Flawless Unmount Cleanup
    return () => {
      clearTimeout(ctxTimeout);
      window.removeEventListener("preloaderComplete", () => {}); // Handled by {once: true} but good for safety
      
      if (ctxRef.current) {
        ctxRef.current.revert();
        ctxRef.current = null;
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      if (tickerCbRef.current) {
        gsap.ticker.remove(tickerCbRef.current);
        tickerCbRef.current = null;
      }
      initializedRef.current = false;
    };
  }, [pathname]);
};
