"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, Rotate3D } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Pro Football Kit",
    image: "/images/hero-slide-1.jpg",
    hotspots: [
      { x: 52, y: 28, label: "Chest sponsor zone" },
      { x: 42, y: 48, label: "Club crest area" },
      { x: 58, y: 70, label: "Shorts panel" },
    ],
  },
  {
    id: 2,
    name: "Elite Basketball Uniform",
    image: "/images/hero-slide-2.jpg",
    hotspots: [
      { x: 48, y: 32, label: "Team number" },
      { x: 38, y: 55, label: "Side stripe" },
      { x: 55, y: 75, label: "Shorts trim" },
    ],
  },
  {
    id: 3,
    name: "Championship Jersey",
    image: "/images/hero-slide-3.jpg",
    hotspots: [
      { x: 50, y: 30, label: "Logo placement" },
      { x: 45, y: 50, label: "Sleeve patch" },
      { x: 52, y: 72, label: "Hem detail" },
    ],
  },
];

export default function ProductShowcase() {
  const [index, setIndex] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [showHotspots, setShowHotspots] = useState(true);

  const prev = () => setIndex((i) => (i - 1 + products.length) % products.length);
  const next = () => setIndex((i) => (i + 1) % products.length);

  const product = products[index];

  return (
    <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 bg-gradient-to-br from-[#0d1117] to-[#050505] p-2 md:p-3">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 rounded-[2rem] overflow-hidden">
        <div className="lg:col-span-3 relative min-h-[400px] md:min-h-[560px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1, rotateY: rotation }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.6 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.1}
              onDrag={(_, info) => setRotation((r) => r + info.delta.x * 0.3)}
              className="absolute inset-0 cursor-grab active:cursor-grabbing"
              style={{ transformStyle: "preserve-3d" }}
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                draggable={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent" />

              {showHotspots &&
                product.hotspots.map((spot, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4 + i * 0.15 }}
                    className="absolute w-5 h-5 -ml-2.5 -mt-2.5 group"
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  >
                    <span className="absolute inset-0 rounded-full bg-[#00e5ff] animate-ping opacity-40" />
                    <span className="absolute inset-0 rounded-full bg-[#00e5ff] border-2 border-white shadow-[0_0_20px_rgba(0,229,255,0.5)]" />
                    <span className="absolute left-6 top-1/2 -translate-y-1/2 whitespace-nowrap bg-[#050505]/95 border border-[#00e5ff]/40 text-[#00e5ff] text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition pointer-events-none z-20">
                      {spot.label}
                    </span>
                  </motion.div>
                ))}
            </motion.div>
          </AnimatePresence>

          <button
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full kh-glass flex items-center justify-center text-white hover:border-[#00e5ff]/60 transition"
            aria-label="Previous product"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full kh-glass flex items-center justify-center text-white hover:border-[#00e5ff]/60 transition"
            aria-label="Next product"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="lg:col-span-2 bg-[#080b10] border-t lg:border-t-0 lg:border-l border-white/10 p-8 md:p-10 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#00e5ff]/30 bg-[#00e5ff]/10 text-[#00e5ff] text-[10px] font-black uppercase tracking-[0.2em] mb-5 w-fit">
            <Rotate3D className="h-3.5 w-3.5" />
            360° Viewer
          </div>
          <h3
            className="text-2xl md:text-4xl font-black text-white mb-4 uppercase"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {product.name}
          </h3>
          <p className="text-[#94a3b8] mb-8 leading-relaxed">
            Drag the image to rotate. Hover over the glowing hotspots to see exactly
            which parts of the kit you can customize.
          </p>

          <div className="flex flex-wrap gap-3 mb-8">
            <button
              onClick={() => setShowHotspots((v) => !v)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider transition border ${
                showHotspots
                  ? "bg-[#00e5ff]/10 border-[#00e5ff]/40 text-[#00e5ff]"
                  : "bg-white/5 border-white/10 text-[#94a3b8] hover:text-white"
              }`}
            >
              <Maximize2 className="h-3.5 w-3.5" />
              {showHotspots ? "Hide Hotspots" : "Show Hotspots"}
            </button>
          </div>

          <div className="space-y-3">
            {products.map((p, i) => (
              <button
                key={p.id}
                onClick={() => setIndex(i)}
                className={`w-full text-left px-4 py-3 rounded-xl border transition flex items-center justify-between ${
                  i === index
                    ? "bg-[#00b4ff]/10 border-[#00e5ff]/40 text-white"
                    : "bg-[#0d1117] border-white/10 text-[#94a3b8] hover:border-white/20"
                }`}
              >
                <span className="font-semibold text-sm">{p.name}</span>
                {i === index && <span className="w-2 h-2 rounded-full bg-[#00e5ff]" />}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
