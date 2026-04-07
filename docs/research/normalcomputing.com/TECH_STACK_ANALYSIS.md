# Tech Stack Analysis

- Site platform: Webflow export.
- Primary runtime: jQuery + Webflow runtime.
- Animation: GSAP 3.12.4 with `ScrollTrigger` and `CustomEase`.
- Navigation/transitions: `@barba/core`.
- Utilities/plugins: Finsweet attributes (`cmsfilter`, `cmsload`, `scrolldisable`), Swiper 8, MathJax.
- Fonts in shipped CSS:
  - `Abcdiatype` 400/500/700
  - `Abcdiatypemono` 500
  - `Tobias` 400
- Key source files extracted into the repo:
  - `public/normalcomputing/home-body.html`
  - `public/normalcomputing/normal-shared.css`
  - `public/normalcomputing/normal-webflow.js`
  - `public/normalcomputing/head-inline.css`
- Clone strategy used locally:
  - Preserve the exported DOM/CSS/JS rather than reconstructing sections in React.
  - Let the original scripts execute from SSR HTML.
  - Keep internal links absolute to the production site because only the homepage was cloned in this pass.
