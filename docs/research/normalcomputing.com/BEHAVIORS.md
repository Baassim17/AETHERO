# Behaviors

- Hero image stack crossfades automatically on a 2 second interval after load.
- The homepage uses GSAP `ScrollTrigger` extensively for scroll-driven section reveals, fades, horizontal transitions, and footer motion.
- The solutions stack is scroll-driven, not click-driven. Each `.solution-section-trigger` advances the next panel horizontally into view.
- The scroll-snap storytelling section scales the pinned visual layer while text and overlays fade based on scroll progress.
- The footer logo and content animate in on scroll using GSAP timelines.
- Video controls are custom. Play/pause, mute, and scrubber progress are wired through jQuery event handlers.
- Mobile navigation opens with a burger animation and overlay menu timeline.
- Links use Barba page transitions in the original source. In the local clone, homepage links stay absolute to `https://www.normalcomputing.com/...` so they preserve source behavior without requiring cloned secondary routes.
