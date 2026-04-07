# Design Tokens

- Background: light neutral `#eceeef`
- Dark text: near-black `#1e1d1d`
- Light surface: off-white `#fbfaf7`
- Accent red: `#d61912`
- Border: translucent black `#0003`

- Primary body font: `Abcdiatype`
- Mono/supporting labels: `Abcdiatypemono`
- Display serif: `Tobias`

- Layout system:
  - Webflow custom property grid with site margin, column width, gutter, and breakout tokens.
  - Responsive root font size driven by viewport width, capped at `18px`.
  - Major spacing and type scales rely on `clamp(...)` tokens defined inline in the source.
