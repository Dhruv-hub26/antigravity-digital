"use client";

import { motion } from "framer-motion";
import { Cpu, Eye, Palette, Rocket, Zap } from "lucide-react";

const features = [
  {
    title: "Interactive Experiences",
    description: "We orchestrate highly-fluid digital environments, blending immersive CSS/WebGL elements, smooth navigation dynamics, and intuitive UI transitions that keep users mesmerized.",
    badge: "Creative UI",
    icon: Eye,
    className: "md:col-span-2 min-h-[320px] lg:min-h-[380px] bg-gradient-to-br from-space-900 to-space-850",
    visual: (
      <div className="absolute right-0 bottom-0 w-2/3 h-1/2 md:w-1/2 md:h-2/3 border-t border-l border-white/10 rounded-tl-3xl bg-space-950/80 p-4 overflow-hidden flex flex-col justify-between shadow-[0_-20px_40px_rgba(0,0,0,0.6)]">
        <div className="flex items-center space-x-1.5 border-b border-white/5 pb-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
          <span className="text-[10px] text-zinc-500 font-mono pl-2">antigravity.studio</span>
        </div>
        <div className="flex-1 py-3 flex flex-col justify-center space-y-2">
          <div className="w-4/5 h-2 rounded bg-white/10 animate-pulse" />
          <div className="w-2/3 h-2 rounded bg-white/5 animate-pulse [animation-delay:0.3s]" />
          <div className="w-3/4 h-2 rounded bg-white/5 animate-pulse [animation-delay:0.6s]" />
        </div>
        <div className="flex items-center justify-between border-t border-white/5 pt-2">
          <span className="text-[10px] text-zinc-500 font-mono">Status: ACTIVE</span>
          <span className="text-[10px] text-neon-cyan font-mono animate-pulse">● 60 FPS</span>
        </div>
      </div>
    ),
  },
  {
    title: "Cinematic Brand Identity",
    description: "Every brand has a rhythm. We design cohesive, dark-themed design systems, typography pairings, and digital logo marks that stand out.",
    badge: "Art Direction",
    icon: Palette,
    className: "md:col-span-1",
    visual: (
      <div className="mt-6 flex flex-wrap gap-2">
        {["#030303", "#06B6D4", "#A855F7", "#F4F4F5"].map((color, i) => (
          <div key={i} className="flex items-center space-x-1 bg-white/5 border border-white/10 rounded-full px-2.5 py-1">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
            <span className="text-[9px] font-mono text-zinc-400">{color}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: "High-Fidelity Animations",
    description: "Framerate matters. Our interface micro-animations are meticulously optimized to run at a consistent 60fps across all modern client viewports.",
    badge: "Micro-UX",
    icon: Rocket,
    className: "md:col-span-1",
    visual: (
      <div className="mt-6 p-4 border border-white/5 rounded-xl bg-space-950/60 relative overflow-hidden">
        <div className="flex items-center justify-between text-xs text-zinc-400 mb-2 font-mono">
          <span>FPS Performance</span>
          <span className="text-neon-cyan">99.8%</span>
        </div>
        <div className="h-1 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "95%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="h-full bg-gradient-to-r from-neon-purple to-neon-cyan"
          />
        </div>
      </div>
    ),
  },
  {
    title: "Next-Gen Software Engineering",
    description: "We construct using the bleeding edge. Fully typed TypeScript, atomic Tailwind CSS utilities, Next.js React 19 architecture, and ultra-performant SSR strategies.",
    badge: "Clean Code",
    icon: Cpu,
    className: "md:col-span-2 min-h-[320px] lg:min-h-[380px] bg-gradient-to-br from-space-850 to-space-900",
    visual: (
      <div className="absolute right-0 bottom-0 w-2/3 h-1/2 md:w-1/2 md:h-2/3 border-t border-l border-white/10 rounded-tl-3xl bg-space-950/80 p-4 font-mono text-[9px] text-zinc-400 overflow-hidden shadow-[0_-20px_40px_rgba(0,0,0,0.6)]">
        <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-2">
          <span className="text-neon-purple text-glow-purple">Component.tsx</span>
          <span>Typescript</span>
        </div>
        <span className="text-zinc-600">{"import { useState } from 'react';"}</span>
        <br />
        <span className="text-zinc-600">{"import { motion } from 'framer-motion';"}</span>
        <br />
        <span className="text-neon-cyan">{"export default function Antigravity() {"}</span>
        <br />
        <span className="text-zinc-300">{"  const [active, setActive] = useState(true);"}</span>
        <br />
        <span className="text-zinc-300">{"  return ("}</span>
        <br />
        <span className="text-zinc-500">{"    <motion.div"}</span>
        <br />
        <span className="text-neon-purple">{"      animate={{ scale: active ? 1 : 0.95 }}"}</span>
        <br />
        <span className="text-zinc-500">{"    />"}</span>
        <br />
        <span className="text-zinc-300">{"  );"}</span>
        <br />
        <span className="text-neon-cyan">{"}"}</span>
      </div>
    ),
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export default function Features() {
  return (
    <section id="features" className="py-24 relative overflow-hidden bg-space-black">
      {/* Glow overlays */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] rounded-full glow-backdrop-cyan opacity-40 -translate-y-1/2 pointer-events-none z-0" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full glow-backdrop-purple opacity-40 -translate-y-1/2 pointer-events-none z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center md:text-left mb-16 md:mb-20 max-w-3xl">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full border border-white/5 bg-white/2 mb-4">
            <span className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase font-mono">
              ★ Our Core Engine
            </span>
          </div>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight mb-6">
            Architecting the
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-neon-cyan to-neon-purple">
              Future of Web Design
            </span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-zinc-400 font-light leading-relaxed">
            We don't build standard web layouts. We craft cinematic digital landscapes where layout symmetry and interactive depth merge to capture user attention.
          </p>
        </div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className={`glass-panel glass-panel-hover rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between ${feature.className}`}
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-[9px] font-bold tracking-widest text-zinc-400 border border-white/5 bg-white/2 rounded-full px-2.5 py-1 uppercase font-mono">
                      {feature.badge}
                    </span>
                    <Icon className="w-5 h-5 text-neon-cyan" />
                  </div>

                  {/* Title & Desc */}
                  <div className="max-w-md">
                    <h3 className="font-sans font-bold text-xl sm:text-2xl text-white tracking-tight mb-4">
                      {feature.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>

                {/* Optional visual overlay */}
                {feature.visual && <div className="mt-8 relative">{feature.visual}</div>}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
