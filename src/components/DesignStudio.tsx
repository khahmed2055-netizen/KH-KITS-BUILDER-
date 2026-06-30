"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Palette, Shirt, Sparkles, Type, Upload } from "lucide-react";
import Link from "next/link";

const colors = [
  { name: "Electric Blue", value: "#00e5ff" },
  { name: "Crimson Red", value: "#ef4444" },
  { name: "Neon Green", value: "#22c55e" },
  { name: "Royal Purple", value: "#a855f7" },
  { name: "Stealth Black", value: "#111827" },
  { name: "Pure White", value: "#f8fafc" },
  { name: "Sunset Orange", value: "#f97316" },
  { name: "Gold", value: "#eab308" },
];

const features = [
  { icon: Palette, label: "Panel Colors" },
  { icon: Type, label: "Names & Numbers" },
  { icon: Upload, label: "Logo Upload" },
  { icon: Sparkles, label: "3D Preview" },
];

export default function DesignStudio() {
  const [primary, setPrimary] = useState("#00e5ff");
  const [secondary, setSecondary] = useState("#111827");
  const [accent, setAccent] = useState("#ffffff");
  const [step, setStep] = useState(0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div>
        <p className="text-[#00e5ff] text-[10px] font-black uppercase tracking-[0.3em] mb-3">
          Live Design Studio
        </p>
        <h2
          className="text-3xl md:text-6xl font-black uppercase text-white mb-6"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Design Your Kit <span className="kh-gradient-text">In Real Time</span>
        </h2>
        <p className="text-[#94a3b8] mb-8 leading-relaxed text-lg">
          See exactly how your choices look as you make them. Pick colors, add logos,
          set names and numbers — every change updates instantly.
        </p>

        <div className="space-y-6 mb-8">
          <div>
            <label className="text-xs font-black text-white uppercase tracking-widest mb-3 block">Primary Color</label>
            <div className="flex flex-wrap gap-3">
              {colors.map((c) => (
                <button
                  key={c.value + "primary"}
                  onClick={() => setPrimary(c.value)}
                  className={`w-10 h-10 rounded-full border-2 transition ${
                    primary === c.value ? "border-white scale-110" : "border-transparent hover:scale-105"
                  }`}
                  style={{ backgroundColor: c.value }}
                  title={c.name}
                  aria-label={c.name}
                >
                  {primary === c.value && <Check className="h-4 w-4 text-white mx-auto" style={{ filter: c.value === "#f8fafc" ? "invert(1)" : "none" }} />}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-black text-white uppercase tracking-widest mb-3 block">Secondary Color</label>
            <div className="flex flex-wrap gap-3">
              {colors.map((c) => (
                <button
                  key={c.value + "secondary"}
                  onClick={() => setSecondary(c.value)}
                  className={`w-10 h-10 rounded-full border-2 transition ${
                    secondary === c.value ? "border-white scale-110" : "border-transparent hover:scale-105"
                  }`}
                  style={{ backgroundColor: c.value }}
                  title={c.name}
                  aria-label={c.name}
                >
                  {secondary === c.value && <Check className="h-4 w-4 text-white mx-auto" style={{ filter: c.value === "#f8fafc" ? "invert(1)" : "none" }} />}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-black text-white uppercase tracking-widest mb-3 block">Accent Color</label>
            <div className="flex flex-wrap gap-3">
              {colors.map((c) => (
                <button
                  key={c.value + "accent"}
                  onClick={() => setAccent(c.value)}
                  className={`w-10 h-10 rounded-full border-2 transition ${
                    accent === c.value ? "border-white scale-110" : "border-transparent hover:scale-105"
                  }`}
                  style={{ backgroundColor: c.value }}
                  title={c.name}
                  aria-label={c.name}
                >
                  {accent === c.value && <Check className="h-4 w-4 text-white mx-auto" style={{ filter: c.value === "#f8fafc" ? "invert(1)" : "none" }} />}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mb-8">
          {features.map((f) => (
            <div key={f.label} className="flex items-center gap-2 bg-[#0d1117] border border-white/10 rounded-full px-4 py-2">
              <f.icon className="h-4 w-4 text-[#00e5ff]" />
              <span className="text-xs font-semibold text-[#cbd5e1] uppercase tracking-wider">{f.label}</span>
            </div>
          ))}
        </div>

        <Link
          href="/kit-designer-pro"
          className="inline-flex items-center gap-2 kh-btn-primary text-white font-black uppercase tracking-wider px-8 py-4 rounded-full transition"
        >
          <Shirt className="h-5 w-5" />
          Open Full Customizer
        </Link>
      </div>

      <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 bg-gradient-to-br from-[#0d1117] to-[#050505] p-8 md:p-12 min-h-[500px] flex items-center justify-center">
        <div className="absolute inset-0 kh-grid-bg opacity-30" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,180,255,0.1),transparent_60%)]" />

        <AnimatePresence mode="wait">
          <motion.div
            key={`${primary}-${secondary}-${accent}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.4 }}
            className="relative z-10 w-64 md:w-80"
          >
            <svg viewBox="0 0 200 240" className="w-full h-auto drop-shadow-[0_30px_60px_rgba(0,0,0,0.5)]">
              <defs>
                <linearGradient id="jerseyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={primary} />
                  <stop offset="100%" stopColor={secondary} />
                </linearGradient>
              </defs>
              <path
                d="M70 20 L130 20 L150 50 L170 45 L180 90 L155 100 L155 220 L45 220 L45 100 L20 90 L30 45 L50 50 Z"
                fill="url(#jerseyGrad)"
                stroke={accent}
                strokeWidth="2"
              />
              <path d="M70 20 Q100 50 130 20" fill="none" stroke={accent} strokeWidth="2" />
              <rect x="85" y="60" width="30" height="8" rx="2" fill={accent} opacity="0.9" />
              <text x="100" y="120" textAnchor="middle" fill={accent} fontSize="36" fontWeight="900" fontFamily="Oswald">KH</text>
              <text x="100" y="155" textAnchor="middle" fill={accent} fontSize="14" fontWeight="700" letterSpacing="2" fontFamily="Oswald">KIT BUILDER</text>
              <circle cx="100" cy="190" r="14" fill="none" stroke={accent} strokeWidth="2" />
              <text x="100" y="195" textAnchor="middle" fill={accent} fontSize="12" fontWeight="900">07</text>
            </svg>
          </motion.div>
        </AnimatePresence>

        <div className="absolute bottom-6 right-6 z-10 text-right">
          <p className="text-[10px] font-black text-[#00e5ff] uppercase tracking-[0.2em] mb-1">Live Preview</p>
          <p className="text-xs text-[#64748b]">Updates instantly</p>
        </div>
      </div>
    </div>
  );
}
