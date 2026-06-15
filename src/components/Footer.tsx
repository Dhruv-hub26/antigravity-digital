"use client";

import { ArrowRight, MessageSquare, Sparkles } from "lucide-react";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

export default function Footer() {
  return (
    <footer id="contact" className="relative border-t border-white/5 bg-space-black pt-20 pb-10 overflow-hidden">
      {/* Background glow */}
      <div className="absolute -bottom-20 left-1/3 w-[500px] h-[300px] rounded-full glow-backdrop-cyan opacity-10 blur-[100px] pointer-events-none z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 pb-16">
          {/* Logo / Column 1 */}
          <div className="lg:col-span-2 space-y-6">
            <a href="#" className="flex items-center space-x-2 group">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-neon-purple to-neon-cyan flex items-center justify-center font-bold text-black text-sm tracking-wider">
                ▲
              </span>
              <span className="font-sans font-bold text-lg tracking-[0.2em] bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-200 to-zinc-400">
                ANTIGRAVITY
              </span>
            </a>
            <p className="font-sans text-xs sm:text-sm text-zinc-400 font-light leading-relaxed max-w-sm">
              We design and engineer high-fidelity Next.js experiences and dark cinematic brand identities that elevate your product above the competition.
            </p>
            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {[
                { icon: TwitterIcon, href: "#" },
                { icon: GithubIcon, href: "#" },
                { icon: MessageSquare, href: "#" },
              ].map((social, i) => {
                const Icon = social.icon;
                return (
                  <a
                    key={i}
                    href={social.href}
                    className="w-8 h-8 rounded-full border border-white/5 bg-white/2 hover:border-white/20 hover:bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white transition-all duration-200"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Solutions / Column 2 */}
          <div className="space-y-4">
            <h4 className="font-sans font-bold text-xs text-white tracking-widest uppercase font-mono">
              Solutions
            </h4>
            <ul className="space-y-2.5">
              {["Frontend Engineering", "Art Direction", "Micro-animations", "SEO & Speed Optimization"].map((item) => (
                <li key={item}>
                  <a href="#features" className="font-sans text-xs text-zinc-400 hover:text-white transition-colors duration-200 font-light">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company / Column 3 */}
          <div className="space-y-4">
            <h4 className="font-sans font-bold text-xs text-white tracking-widest uppercase font-mono">
              Company
            </h4>
            <ul className="space-y-2.5">
              {["About Studio", "Engineering Blog", "Careers", "Press Kit"].map((item) => (
                <li key={item}>
                  <a href="#" className="font-sans text-xs text-zinc-400 hover:text-white transition-colors duration-200 font-light">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter / Column 4 */}
          <div className="space-y-4">
            <h4 className="font-sans font-bold text-xs text-white tracking-widest uppercase font-mono">
              Join Dispatch
            </h4>
            <p className="font-sans text-xs text-zinc-400 font-light leading-relaxed">
              Subscribe to receive updates on next-gen UI releases and animations.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex items-center space-x-2">
              <input
                type="email"
                placeholder="your@email.com"
                required
                className="flex-1 px-4 py-2.5 rounded-full border border-white/5 bg-white/2 text-xs text-white focus:outline-none focus:border-neon-cyan/40 transition-colors duration-200"
              />
              <button
                type="submit"
                className="w-10 h-10 rounded-full bg-white text-black hover:bg-neon-cyan hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all duration-300 flex items-center justify-center cursor-pointer"
                aria-label="Subscribe"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-zinc-500 font-mono">
          <div className="flex items-center space-x-1 mb-4 sm:mb-0">
            <Sparkles className="w-3.5 h-3.5 text-neon-cyan/60 animate-pulse" />
            <span>&copy; {new Date().getFullYear()} ANTIGRAVITY. All rights reserved.</span>
          </div>
          <div className="flex items-center space-x-6">
            <a href="#" className="hover:text-zinc-300 transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-zinc-300 transition-colors duration-200">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
