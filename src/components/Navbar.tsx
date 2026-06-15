"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-4" : "py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <nav className={`w-full glass-panel rounded-full px-6 py-3 flex items-center justify-between transition-all duration-300 ${
          scrolled ? "shadow-[0_10px_30px_rgba(0,0,0,0.8)] border-white/10 bg-space-black/80" : "border-white/5 bg-space-black/40"
        }`}>
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2 group">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-neon-purple to-neon-cyan flex items-center justify-center font-bold text-black text-sm tracking-wider">
              ▲
            </span>
            <span className="font-sans font-bold text-lg tracking-[0.2em] bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-200 to-zinc-400 group-hover:from-white group-hover:to-neon-cyan transition-all duration-300">
              ANTIGRAVITY
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {["Features", "Pricing", "Testimonials"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="font-sans text-xs font-semibold tracking-wider text-zinc-400 hover:text-white transition-colors duration-200 relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-neon-cyan to-neon-purple group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="#contact"
              className="text-xs font-semibold tracking-wider text-zinc-300 hover:text-white transition-colors duration-200"
            >
              Contact Us
            </a>
            <a
              href="#pricing"
              className="relative group overflow-hidden px-5 py-2.5 rounded-full bg-white text-black text-xs font-bold tracking-wider hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all duration-300 flex items-center space-x-1"
            >
              <span>Launch App</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-1.5 text-zinc-400 hover:text-white focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden max-w-7xl mx-auto px-6 mt-2"
          >
            <div className="glass-panel rounded-2xl px-6 py-6 flex flex-col space-y-4 shadow-[0_10px_30px_rgba(0,0,0,0.8)] border-white/10 bg-space-black/95">
              {["Features", "Pricing", "Testimonials"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="font-sans text-sm font-semibold text-zinc-300 hover:text-white py-2 border-b border-white/5"
                >
                  {item}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="font-sans text-sm font-semibold text-zinc-300 hover:text-white py-2 border-b border-white/5"
              >
                Contact Us
              </a>
              <a
                href="#pricing"
                onClick={() => setIsOpen(false)}
                className="w-full text-center py-3 rounded-xl bg-white text-black text-sm font-bold tracking-wider hover:bg-zinc-200 transition-colors duration-200"
              >
                Launch App
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
