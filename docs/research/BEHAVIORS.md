# Normal Computing Homepage Behaviors

- Browser MCP was not available in this session, so behaviors were extracted from the live HTML, CSS, and bundled client script rather than interactive browser automation.
- Hero behavior: four hero images crossfade on a loop. The production site uses GSAP to swap opacity every 2 seconds with a 1 second fade.
- Global scroll behavior: Lenis hooks are present in the page CSS and bundled script. Overscroll is contained on `html, body`.
- Horizontal showcase: the beige section is scroll-driven on desktop. A sticky visual remains pinned while the horizontal track translates left as the page scrolls.
- 3D visual: the showcase loads a 70-frame image sequence into a canvas and scrubs frames with scroll position.
- CTA image sections: both dark sections use parallax-style movement with the chip background and text block moving slightly during scroll.
- Nav behavior: the mobile menu is animated with a burger-to-close transition. The nav burger also slides in/out based on page scroll.
- Button behavior: arrow buttons invert to the brand red on hover and animate the arrow layers horizontally.
- Writing list behavior: the production site uses CMS filter/load scripts and hover-linked sticky imagery on desktop.
- Footer behavior: footer elements animate upward into view as the footer enters the viewport.
