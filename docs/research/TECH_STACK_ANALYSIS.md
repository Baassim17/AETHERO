# Technical Stack Analysis

- Source site framework: Webflow.
- Scroll/transition libraries found in source:
  - GSAP `3.12.4`
  - GSAP `ScrollTrigger`
  - Barba page transitions
  - Finsweet CMS filter/load attributes
  - Lenis-compatible smooth scrolling hooks
  - Swiper
- Clone implementation choice:
  - Next.js 16 App Router
  - Local fonts via `next/font/local`
  - Tailwind v4 plus custom CSS in `globals.css`
  - Local asset download script under `scripts/download-assets.mjs`
- Deliberate simplifications in this clone:
  - No Barba transitions
  - No CMS filtering
  - No 70-frame canvas scrubber; replaced with a static local frame and ambient glow
  - No live newsletter submission
