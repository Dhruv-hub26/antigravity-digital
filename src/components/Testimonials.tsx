"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Antigravity completely re-engineered our digital footprint. The dark cinematic design, fluid micro-interactions, and stellar loading speed boosted our conversion rate by 42% in just under two weeks.",
    author: "Marcus Vance",
    role: "VP of Product, Vektor Inc.",
    initials: "MV",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    quote: "Working with Antigravity felt like working with a high-fidelity engineering studio from 2030. Every animation is pixel-perfect and runs at a buttery 60fps. Highly recommended.",
    author: "Elena Rostova",
    role: "Creative Director, Aether Labs",
    initials: "ER",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    quote: "The attention to typography, spacing details, and glowing mesh backdrops is truly world-class. They didn't just build a landing page—they built a digital masterpiece for our brand.",
    author: "Devon Cole",
    role: "Tech Lead, Horizon Data",
    initials: "DC",
    gradient: "from-emerald-500 to-teal-500",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const nextStep = () => {
    setDirection(1);
    setIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevStep = () => {
    setDirection(-1);
    setIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(nextStep, 6000);
    return () => clearInterval(timer);
  }, []);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden bg-space-black">
      {/* Glow backgrounds */}
      <div className="absolute top-1/3 left-10 w-[400px] h-[400px] rounded-full glow-backdrop-cyan opacity-20 pointer-events-none z-0" />
      <div className="absolute bottom-1/3 right-10 w-[400px] h-[400px] rounded-full glow-backdrop-purple opacity-20 pointer-events-none z-0" />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full border border-white/5 bg-white/2 mb-4">
            <span className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase font-mono">
              ★ Client Reviews
            </span>
          </div>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight mb-4">
            Engineered Trust.
          </h2>
          <p className="font-sans text-xs sm:text-sm text-zinc-500 font-light tracking-wide uppercase">
            What forward-thinking executives and engineers say
          </p>
        </div>

        {/* Carousel Slider Card */}
        <div className="relative glass-panel rounded-3xl p-8 sm:p-12 md:p-16 max-w-4xl mx-auto min-h-[380px] flex flex-col justify-between overflow-hidden">
          <Quote className="absolute right-8 top-8 w-24 h-24 text-white/5 pointer-events-none" />

          {/* Slide Content */}
          <div className="relative flex-1 flex flex-col justify-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={index}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6 md:space-y-8"
              >
                <p className="font-sans text-base sm:text-lg md:text-xl text-zinc-100 font-light leading-relaxed">
                  "{testimonials[index].quote}"
                </p>

                <div className="flex items-center space-x-4">
                  {/* Avatar Placeholder */}
                  <div className={`w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-gradient-to-tr ${testimonials[index].gradient} flex items-center justify-center font-bold text-black text-sm tracking-wider shadow-lg`}>
                    {testimonials[index].initials}
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-sm text-white">
                      {testimonials[index].author}
                    </h4>
                    <p className="font-sans text-xs text-zinc-500 font-light">
                      {testimonials[index].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8 border-t border-white/5 pt-6 z-20">
            {/* Pagination Indicators */}
            <div className="flex items-center space-x-2 font-sans">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    i === index ? "w-6 bg-neon-cyan" : "w-1.5 bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex items-center space-x-3">
              <button
                onClick={prevStep}
                className="w-10 h-10 rounded-full border border-white/10 hover:border-white/25 hover:bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white transition-all duration-200 cursor-pointer"
                aria-label="Previous Testimonial"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextStep}
                className="w-10 h-10 rounded-full border border-white/10 hover:border-white/25 hover:bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white transition-all duration-200 cursor-pointer"
                aria-label="Next Testimonial"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
