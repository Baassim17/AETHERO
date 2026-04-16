"use client";

import { useLayoutEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';

export const useGsapAnimations = () => {
  const pathname = usePathname();

  // Use useLayoutEffect for synchronous cleanup to prevent NotFoundError during navigation
  useLayoutEffect(() => {
    // 1. Register Plugins
    gsap.registerPlugin(ScrollTrigger);

    // 2. Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // 3. Animation Context initialization
    const ctx = gsap.context(() => {

      // ── 0. Hero Headline ──
      const heroHeadline = document.querySelector('#hero-headline');
      if (heroHeadline) {
        const words = heroHeadline.querySelectorAll('.word');
        gsap.fromTo(
          words,
          { y: '110%', opacity: 0 },
          {
            y: '0%',
            opacity: 1,
            duration: 1.2,
            ease: "power3.out",
            stagger: 0.08,
            delay: 0.3,
          }
        );
      }

      // ── 0b. Scroll Indicator ──
      const scrollIndicator = document.querySelector('#scroll-indicator');
      if (scrollIndicator) {
        gsap.fromTo(
          scrollIndicator,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.8, delay: 1.8, ease: "power2.out" }
        );
        gsap.to(scrollIndicator, {
          opacity: 0,
          y: -10,
          scrollTrigger: {
            trigger: '#hero-section',
            start: "top top",
            end: "10% top",
            scrub: true,
          }
        });
      }

      // ── 1. Parallax ──
      const parallaxElements = document.querySelectorAll<HTMLElement>('.parallax-bg');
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
      
      // ── 2. Navbar ──
      // Removed fixed-nav hide/show logic as navbar is now absolute

      // ── 3. Reveals ──
      const revealElements = document.querySelectorAll<HTMLElement>('.gsap-reveal');
      revealElements.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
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

      // ── 4. Headers ──
      const lineRevealElements = document.querySelectorAll<HTMLElement>('.gsap-reveal-header');
      lineRevealElements.forEach((el) => {
        if (el.id === 'hero-headline') return;
        const words = el.querySelectorAll('.word');
        if (words.length > 0) {
           gsap.fromTo(
             words,
             { y: '100%', opacity: 0 },
             {
               y: '0%',
               opacity: 1,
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
             { y: 50, opacity: 0 },
             {
               y: 0,
               opacity: 1,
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
    });

    return () => {
      // Step 1: Revert context
      ctx.revert();
      // Step 2: Stop Lenis
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
      // Step 3: Nuclear ScrollTrigger Kill
      ScrollTrigger.getAll().forEach(st => st.kill());
      // Step 4: Refresh global state
      ScrollTrigger.refresh();
    };
  }, [pathname]);
};
