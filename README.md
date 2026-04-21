# AETHERO | Aether Robotics

**Built for the environments humans cannot survive.**

Aether Robotics builds autonomous humanoid robots for hazardous industrial environments, nuclear decommissioning, deep-sea mining, and disaster response. Our platform integrates continuous intelligence with industrial-grade hardware to redefine the boundaries of autonomous labor.

## Core Technology

### Atlas Operating System
A distributed neural architecture that adapts in real time. Atlas constantly learns from its environment, optimizing movement, power consumption, and task execution without cloud reliance.

- **Real-time Spatial Mapping:** 120hz lidar-fused 3D reconstruction.
- **Predictive Maintenance:** Anomaly detection across 400+ sensors.
- **Swarm Intelligence:** Peer-to-peer unstructured mesh networking.

### Titan Chassis
Engineered with radiation-hardened titanium alloys and proprietary solid-state actuators.

- **Radiation Shielding:** Survives 1000+ RAD/HR environments.
- **Hydrostatic Resistance:** Operates at 4,000m below sea level (400 ATM).
- **Thermal Armor:** Active cooling for extreme ambient temperatures.

## Project Overview

This repository contains the official web platform for Aether Robotics, built with a focus on high-fidelity visual storytelling, cinematic animations, and technical transparency.

### Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, React 19)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations:** [GSAP](https://gsap.com/) + [ScrollTrigger](https://gsap.com/scroll/)
- **Smooth Scroll:** [Lenis](https://github.com/darkroomengineering/lenis)
- **Icons:** Custom SVG Icon system
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 24+
- [npm](https://www.npmjs.com/)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/aether-robotics/aethero.git
   cd aethero
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## Project Structure

```text
src/
├── app/              # Next.js App Router (Routes & Layouts)
├── components/       # React Components
│   └── aether/       # Custom Aether UI Components
├── hooks/            # Custom React Hooks (GSAP, Animations)
├── lib/              # Core Logic, Constants, and Utilities
├── types/            # TypeScript Interface Definitions
└── public/           # Static Assets (Videos, Images, SEO)
```

## Commands

- `npm run dev` — Start development server
- `npm run build` — Create production build
- `npm run lint` — Execute ESLint check
- `npm run typecheck` — Execute TypeScript type check
- `npm run check` — Comprehensive check (lint + typecheck + build)

## License

Copyright © 2026 Aether Robotics. All rights reserved.
