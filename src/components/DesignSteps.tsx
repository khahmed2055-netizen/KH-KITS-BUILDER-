"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Palette, Shirt, Sparkles, View } from "lucide-react";

const steps = [
  {
    id: 1,
    title: "CHOOSE YOUR PRODUCT",
    desc: "Pick from jerseys, hoodies, shorts, jackets and more. Every category unlocks the full customizer.",
    icon: Shirt,
  },
  {
    id: 2,
    title: "CUSTOMIZE EVERY PANEL",
    desc: "Change colours on the front, back, sleeves, collar and trim. Every zone is under your control.",
    icon: Palette,
  },
  {
    id: 3,
    title: "SWITCH VIEWS",
    desc: "Instantly jump between front view, back view and 360° rotation to see every detail.",
    icon: View,
  },
  {
    id: 4,
    title: "EXPORT & ORDER",
    desc: "Save your design, export production-ready files and place your order — all in one place.",
    icon: Sparkles,
  },
];

export default function DesignSteps() {
  const [active, setActive] = useState(1);
  const current = steps.find((s) => s.id === active) || steps[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
      <div>
        <p className="text-[#00e5ff] text-[10px] font-black uppercase tracking-[0.3em] mb-3">How It Works</p>
        <h2 className="text-3xl md:text-6xl font-black uppercase text-white mb-8" style={{ fontFamily: "var(--font-heading)" }}>
          Build Your Kit in <span className="kh-gradient-text">4 Steps</span>
        </h2>

        <div className="space-y-4">
          {steps.map((step) => (
            <button
              key={step.id}
              onClick={() => setActive(step.id)}
              className={`w-full text-left p-5 rounded-2xl border transition flex items-center gap-4 ${
                active === step.id
                  ? "bg-[#00b4ff]/10 border-[#00e5ff]/40"
                  : "bg-[#0d1117] border-white/10 hover:border-white/20"
              }`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition ${active === step.id ? "bg-[#00e5ff]/20" : "bg-white/5"}`}>
                <step.icon className={`h-6 w-6 ${active === step.id ? "text-[#00e5ff]" : "text-[#64748b]"}`} />
              </div>
              <div className="flex-1">
                <h3 className={`font-black uppercase tracking-wide ${active === step.id ? "text-white" : "text-[#94a3b8]"}`}>
                  {step.title}
                </h3>
              </div>
              <ChevronRight className={`h-5 w-5 transition ${active === step.id ? "text-[#00e5ff] rotate-90" : "text-[#475569]"}`} />
            </button>
          ))}
        </div>
      </div>

      <div className="relative h-[420px] rounded-[2.5rem] overflow-hidden border border-white/10 bg-gradient-to-br from-[#0d1117] to-[#050505] p-8 flex items-center justify-center">
        <div className="absolute inset-0 kh-grid-bg opacity-30" />
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            exit={{ opacity: 0, scale: 0.9, rotateY: 15 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 text-center"
          >
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-[#00b4ff]/20 to-[#00e5ff]/10 flex items-center justify-center mx-auto mb-6">
              <current.icon className="h-12 w-12 text-[#00e5ff]" />
            </div>
            <h3 className="text-2xl font-black text-white uppercase mb-4" style={{ fontFamily: "var(--font-heading)" }}>
              {current.title}
            </h3>
            <p className="text-[#94a3b8] max-w-sm mx-auto leading-relaxed">{current.desc}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
