"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Layers, Palette, Rotate3D, Shirt, Sparkles, View } from "lucide-react";
import TiltCard from "./TiltCard";

const features = [
  { icon: View, title: "FRONT & BACK VIEWS", desc: "Switch instantly between front and back views while customizing your kit." },
  { icon: Layers, title: "SLEEVE COLOUR CONTROL", desc: "Change left and right sleeve colours independently with precision." },
  { icon: Rotate3D, title: "REAL 3D PREVIEW", desc: "Spin, zoom and inspect your design in a true 3D product preview." },
  { icon: Palette, title: "FULL PANEL DESIGN", desc: "Every panel, collar, trim and detail is fully customizable." },
  { icon: Shirt, title: "EVERY PRODUCT", desc: "Hoodies, jackets, tees, shorts, bags and footwear — all customizable." },
  { icon: Sparkles, title: "PRO EXPORT", desc: "Export print-ready designs and production sheets in one click." },
];

export default function FeatureCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);

  return (
    <div ref={ref} className="overflow-hidden py-6">
      <motion.div style={{ x }} className="flex gap-6 w-max">
        {[...features, ...features].map((feature, i) => (
          <TiltCard key={i} className="w-[320px] md:w-[380px] shrink-0">
            <div className="h-full bg-[#0d1117] border border-white/10 rounded-2xl p-8 kh-card-glow transition group">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#00b4ff]/20 to-[#00e5ff]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <feature.icon className="h-7 w-7 text-[#00e5ff]" />
              </div>
              <h3 className="text-xl font-black text-white mb-3 uppercase tracking-wide" style={{ fontFamily: "var(--font-heading)" }}>
                {feature.title}
              </h3>
              <p className="text-sm text-[#94a3b8] leading-relaxed">{feature.desc}</p>
            </div>
          </TiltCard>
        ))}
      </motion.div>
    </div>
  );
}
