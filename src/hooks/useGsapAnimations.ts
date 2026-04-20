"use client";

import { useLayoutEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';

export const useGsapAnimations = () => {
  const pathname = usePathname();
  const ctxRef = useRef<ReturnType<typeof gsap.context> | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const tickerCbRef = useRef<((time: number) => void) | null>(null);
  const initializedRef = useRef(false);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    // Silence GSAP warnings globally
    gsap.config({ nullTargetWarn: false });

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

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };
    tickerCbRef.current = tickerCb;
    gsap.ticker.add(tickerCb);

    gsap.ticker.lagSmoothing(0);

    let ctxTimeout: NodeJS.Timeout;

    const initGsap = () => {
      if (initializedRef.current) return;
      initializedRef.current = true;

      // Clean up previous ctx to avoid duplicate triggers
      if (ctxRef.current) {
        try {
          ctxRef.current.revert();
        } catch {}
        ctxRef.current = null;
      }

      const ctx = gsap.context(() => {
        const container = document.getElementById("content-wrapper");

        const runEntranceAnimations = () => {
          const heroHeadline = (container ?? document).querySelector('#hero-headline');
          if (heroHeadline) {
            const words = heroHeadline.querySelectorAll('.word');
            if (words.length > 0) {
              gsap.set(heroHeadline, { autoAlpha: 1 });
              gsap.fromTo(
                words,
                { y: '100%', autoAlpha: 0 },
                {
                  y: '0%',
                  autoAlpha: 1,
                  duration: 1.2,
                  ease: "power3.out",
                  stagger: 0.1,
                  delay: 0.2,
                }
              );
            } else {
              gsap.fromTo(
                heroHeadline,
                { y: 30, autoAlpha: 0 },
                {
                  y: 0,
                  autoAlpha: 1,
                  duration: 1.2,
                  ease: "power3.out",
                  delay: 0.2,
                }
              );
            }
          }

          const scrollIndicator = (container ?? document).querySelector('#scroll-indicator');
          if (scrollIndicator) {
            gsap.to(
              scrollIndicator,
              { autoAlpha: 1, y: 0, duration: 0.8, delay: 0.8, ease: "power2.out" }
            );
          }
        };

        const hasPreloaderSeen = sessionStorage.getItem("aether-preloader-seen");
        
        if (hasPreloaderSeen) {
          runEntranceAnimations();
        } else {
          // Listen for custom event from Preloader.tsx
          window.addEventListener("preloaderComplete", () => {
            // Start entrance animations immediately when preloader begins fade out
            runEntranceAnimations();
          }, { once: true });
        }

        const scrollIndicator = (container ?? document).querySelector('#scroll-indicator');
        if (scrollIndicator) {
          gsap.to(scrollIndicator, {
            autoAlpha: 0,
            y: -10,
            scrollTrigger: {
              trigger: '#hero-section',
              start: "top top",
              end: "10% top",
              scrub: true,
            }
          });
        }

        const parallaxElements = (container ?? document).querySelectorAll<HTMLElement>('.parallax-bg');
        if (parallaxElements.length > 0) {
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
        }

        const revealElements = (container ?? document).querySelectorAll<HTMLElement>('.gsap-reveal');
        if (revealElements.length > 0) {
          revealElements.forEach((el) => {
            gsap.fromTo(
              el,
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
        }

        const lineRevealElements = (container ?? document).querySelectorAll<HTMLElement>('.gsap-reveal-header');
        if (lineRevealElements.length > 0) {
          lineRevealElements.forEach((el) => {
            if (el.id === 'hero-headline') return;
            const words = el.querySelectorAll('.word');
            if (words.length > 0) {
               gsap.set(el, { autoAlpha: 1 });
               gsap.fromTo(
                 words,
                 { y: '100%', autoAlpha: 0 },
                 {
                   y: '0%',
                   autoAlpha: 1,
                   duration: 1,
                   ease: "power3.out",
                   stagger: 0.1,
                   scrollTrigger: {
                     trigger: el,
                     start: "top 90%",
                   }
                 }
               );
            } else {
               gsap.fromTo(
                 el,
                 { y: 30, autoAlpha: 0 },
                 {
                   y: 0,
                   autoAlpha: 1,
                   duration: 1,
                   ease: "power3.out",
                   scrollTrigger: {
                     trigger: el,
                     start: "top 90%",
                   }
                 }
               );
            }
          });
        }
      });

      ctxRef.current = ctx;
      ScrollTrigger.refresh();
    };

    // Delay GSAP initialization until after hydration completes.
    // Elements are hidden by CSS (.js-enabled rules) to prevent FOUC.
    ctxTimeout = setTimeout(initGsap, 50);
    window.addEventListener("pageHydrated", initGsap);
    
    // Ensure accurate trigger positions after full paint/image loads
    const refreshTimeout = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);

    return () => {
      clearTimeout(ctxTimeout);
      clearTimeout(refreshTimeout);
      window.removeEventListener("pageHydrated", initGsap);
      window.removeEventListener("preloaderComplete", initGsap);
      if (ctxRef.current) {
        try {
          ctxRef.current.revert();
        } catch {
        }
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
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [pathname]);
};