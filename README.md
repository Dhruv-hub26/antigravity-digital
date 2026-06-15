# 🌌 Antigravity - Premium Dark Cinematic Landing Page

An agency-grade, high-fidelity landing page engineered to break away from generic AI templates. Built with a unified design token system, micro-interactions, and fluid scroll physics to deliver a $10k custom-build aesthetic.

---

## 🛠️ Tech Stack & Architecture

- **Framework:** Next.js (App Router) & TypeScript
- **Styling Engine:** Tailwind CSS
- **Animation Framework:** Framer Motion
- **Icons:** Lucide React

---

## ✨ Core Features & Design Paradigms

### 1. Dark Cinematic Design System
Configured using a tailored dark space palette featuring deep, pitch-black tones (`#050507`), charcoal graphite, and sleek slate offsets. Ambient radial gradients and emerald teal/cyan neon drop-shadows create an immersive 3D depth effect.

### 2. Layer-Isolated Floating Header
A floating global glassmorphic navbar equipped with backdrop filters (`backdrop-blur-md`) and strict structural stacking (`z-index: 50`). Content flows seamlessly underneath without visual clipping or overlapping.

### 3. High-Performance Motion Physics
Interactive component layouts designed with Framer Motion. Features include smooth, scroll-triggered, staggered fade-in and slide-up card grids running at a stable 60fps across modern viewports.

### 4. Enterprise Services & Social Validation
Includes dynamic, structured layouts for premium feature showcasing, a clean tiered transparent pricing engine with interactive states, and a high-fidelity client testimonial carousel.

---

## 🚀 Getting Started Locally

Follow these steps to spin up the development environment on your machine:

### 1. Clone the repository
```bash
git clone [https://github.com/Dhruv-hub26/antigravity-digital.git](https://github.com/Dhruv-hub26/antigravity-digital.git)
cd antigravity-digital
2. Install dependencies
Bash
npm install
3. Run the local development server
Bash
npm run dev
Open http://localhost:3000 (or the designated local port shown in your terminal) in your browser to view the live interface.

📐 Project Structure
Plaintext
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Global layout & core cinematic styling
│   │   ├── page.tsx         # Root page orchestrating core sections
│   │   └── globals.css      # Custom glow hooks & layout utilities
│   └── components/
│       ├── Navbar.tsx       # Layer-isolated glassmorphic header
│       ├── Hero.tsx         # Glowing cinematic headline section
│       ├── Features.tsx     # Staggered entry animation card grid
│       ├── Pricing.tsx      # Multi-tier transaction layout
│       ├── Testimonials.tsx # Smooth transition slide components
│       └── Footer.tsx       # Sleek utility footer structure
├── tailwind.config.ts       # Design system token parameters
└── package.json             # Build configuration & dependencies# antigravity-digital
