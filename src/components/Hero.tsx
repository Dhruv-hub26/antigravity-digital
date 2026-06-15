"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { useEffect, useRef } from "react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 60, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 25 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Grid and Glowing backdrops */}
      <div className="absolute inset-0 grid-bg-dots pointer-events-none opacity-40 z-0" />
      
      {/* Dynamic Cursor Spotlight Overlay */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full bg-gradient-to-r from-neon-cyan/8 via-neon-purple/5 to-transparent pointer-events-none blur-3xl z-10 hidden md:block"
        style={{
          x: springX,
          y: springY,
          left: -300,
          top: -300,
        }}
      />

      {/* Static background glows for mobile / fallback */}
      <div className="absolute top-1/4 left-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full glow-backdrop-cyan animate-glow-pulse z-0" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full glow-backdrop-purple animate-glow-pulse [animation-delay:2s] z-0" />

      {/* Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8"
        >
          <Sparkles className="w-3.5 h-3.5 text-neon-cyan animate-pulse" />
          <span className="text-xs font-semibold tracking-widest text-zinc-300 uppercase">
            Elevating Digital Gravity
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-sans font-extrabold text-4xl sm:text-6xl md:text-8xl tracking-tight leading-none mb-8"
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-400">
            Defy the Standard.
          </span>
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-neon-cyan via-white to-neon-purple text-glow-cyan">
            Experience Antigravity.
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-sans text-base sm:text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-12 font-light leading-relaxed"
        >
          We architect premium Next.js experiences, dynamic brand architectures, and cinematic digital products that pull your users in—and never let go.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#features"
            className="w-full sm:w-auto relative group overflow-hidden px-8 py-4 rounded-full bg-white text-black text-sm font-bold tracking-wider hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] transition-all duration-300 flex items-center justify-center space-x-2"
          >
            <span>Explore Showcase</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </a>
          <a
            href="#pricing"
            className="w-full sm:w-auto px-8 py-4 rounded-full glass-panel text-zinc-300 hover:text-white text-sm font-bold tracking-wider hover:bg-white/5 hover:border-white/20 transition-all duration-300 flex items-center justify-center space-x-2"
          >
            <Play className="w-4 h-4 text-neon-purple" />
            <span>View Pricing</span>
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 cursor-pointer z-20"
        onClick={() => {
          document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <span className="text-[10px] tracking-[0.2em] uppercase text-zinc-500 font-semibold">
          Scroll Down
        </span>
        <div className="w-5 h-8 rounded-full border-2 border-zinc-700 flex items-start justify-center p-1">
          <motion.div
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-1.5 h-1.5 rounded-full bg-neon-cyan"
          />
        </div>
      </motion.div>
    </section>
  );
}
