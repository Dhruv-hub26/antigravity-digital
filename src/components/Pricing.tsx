"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ShieldCheck, Zap } from "lucide-react";

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  const plans = [
    {
      name: "Essential Design",
      price: billingCycle === "monthly" ? 2900 : 2320,
      description: "Ideal for startups needing rapid, premium frontend landing pages and modern aesthetics.",
      features: [
        "Sleek responsive Next.js landing page",
        "Tailwind CSS styling",
        "Standard Framer Motion transitions",
        "Fully typed TypeScript codebase",
        "Mobile viewport optimization",
        "1 iteration round per week",
      ],
      cta: "Secure Essential",
      highlighted: false,
    },
    {
      name: "Elite Agency Scale",
      price: billingCycle === "monthly" ? 5800 : 4640,
      description: "Our signature high-fidelity plan. Full branding, advanced animations, and custom interactions.",
      features: [
        "Everything in Essential, plus:",
        "Complete dark cinematic design system",
        "Custom WebGL / Canvas interactive headers",
        "Custom cursor-tracking & spotlight physics",
        "Advanced scroll-linked animations",
        "Unlimited iterations, prioritized delivery",
        "Direct Slack channels & dedicated squad",
      ],
      cta: "Activate Elite Care",
      highlighted: true,
    },
    {
      name: "Enterprise Dedicated",
      price: "Custom",
      description: "For teams requiring dedicated design and engineering squads for long-term product building.",
      features: [
        "Dedicated UI designers & engineers",
        "Tailored backend & database integration",
        "End-to-end Figma UI/UX prototype handoffs",
        "Custom animations & full screen video modules",
        "99.9% uptime SLA and tech support",
        "Enterprise-grade security audits",
      ],
      cta: "Schedule Consultation",
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-space-black">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full glow-backdrop-purple opacity-30 blur-[100px] pointer-events-none z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full border border-white/5 bg-white/2 mb-4">
            <Zap className="w-3.5 h-3.5 text-neon-purple" />
            <span className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase font-mono">
              ★ Pricing Models
            </span>
          </div>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight mb-6">
            Transparent Pricing.
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-neon-purple to-neon-cyan">
              Engineered for Value.
            </span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-zinc-400 font-light leading-relaxed max-w-2xl mx-auto">
            Choose the membership tier that fits your development velocity. Pause or cancel your subscription at any time.
          </p>

          {/* Toggle */}
          <div className="mt-10 inline-flex items-center justify-center p-1.5 rounded-full border border-white/10 bg-space-950">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-5 py-2 rounded-full text-xs font-bold tracking-wider transition-all duration-300 cursor-pointer ${
                billingCycle === "monthly"
                  ? "bg-white text-black shadow-lg"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Monthly billing
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-5 py-2 rounded-full text-xs font-bold tracking-wider transition-all duration-300 cursor-pointer flex items-center space-x-1.5 ${
                billingCycle === "yearly"
                  ? "bg-white text-black shadow-lg"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <span>Yearly billing</span>
              <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/30">
                -20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`glass-panel rounded-3xl p-8 relative flex flex-col justify-between transition-all duration-300 ${
                plan.highlighted
                  ? "border-neon-purple/40 shadow-[0_0_30px_rgba(168,85,247,0.15)] bg-space-900/90"
                  : "border-white/5 hover:border-white/15"
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-neon-purple to-neon-cyan text-black text-[10px] font-black tracking-widest px-4 py-1 rounded-full uppercase shadow-lg">
                  Most Popular
                </span>
              )}

              <div>
                <h3 className="font-sans font-bold text-lg text-zinc-300 tracking-wide mb-2">
                  {plan.name}
                </h3>
                <div className="flex items-baseline my-6">
                  <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white font-sans">
                    {typeof plan.price === "number" ? `$${plan.price.toLocaleString()}` : plan.price}
                  </span>
                  {typeof plan.price === "number" && (
                    <span className="text-xs text-zinc-500 font-semibold tracking-wider uppercase ml-2">
                      / month
                    </span>
                  )}
                </div>
                <p className="font-sans text-xs text-zinc-400 font-light leading-relaxed mb-8 border-b border-white/5 pb-6">
                  {plan.description}
                </p>

                {/* Features List */}
                <ul className="space-y-4 mb-8 font-sans">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start space-x-3 text-xs text-zinc-300 font-light">
                      <div className="mt-0.5 flex-shrink-0">
                        {plan.highlighted ? (
                          <ShieldCheck className="w-4 h-4 text-neon-purple" />
                        ) : (
                          <Check className="w-4 h-4 text-neon-cyan" />
                        )}
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <button
                className={`w-full py-4 rounded-xl text-xs font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                  plan.highlighted
                    ? "bg-gradient-to-r from-neon-purple to-neon-cyan text-black hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]"
                    : "bg-white/5 text-white hover:bg-white/10 border border-white/10"
                }`}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
