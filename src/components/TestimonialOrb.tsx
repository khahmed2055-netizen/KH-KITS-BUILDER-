"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  { name: "Ahmed K.", role: "Team Captain", text: "KH Kit Builder transformed how we design our kits. The 3D preview is unreal." },
  { name: "Sarah J.", role: "Brand Owner", text: "Our customers love the customization. Sales went up 40% after integration." },
  { name: "Hassan R.", role: "Coach", text: "The sleeve and back view controls are exactly what we needed for team uniforms." },
  { name: "Zara M.", role: "Athlete", text: "Built my entire training wardrobe here. Looks premium and professional." },
];

export default function TestimonialOrb() {
  const [active, setActive] = useState(0);
  const timer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    timer.current = setInterval(() => setActive((a) => (a + 1) % testimonials.length), 5000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, []);

  const current = testimonials[active];

  return (
    <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 bg-gradient-to-br from-[#0d1117] to-[#050505] p-8 md:p-14 text-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,180,255,0.1),transparent_60%)]" />
      <Quote className="h-12 w-12 text-[#00e5ff]/30 mx-auto mb-6" />

      <motion.p
        key={active}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="relative z-10 text-xl md:text-3xl font-medium text-white max-w-3xl mx-auto leading-relaxed mb-8"
      >
        "{current.text}"
      </motion.p>

      <motion.div
        key={active + "-author"}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative z-10"
      >
        <p className="text-white font-black uppercase tracking-wider">{current.name}</p>
        <p className="text-[#00e5ff] text-xs uppercase tracking-widest">{current.role}</p>
      </motion.div>

      <div className="relative z-10 flex justify-center gap-2 mt-8">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`w-2.5 h-2.5 rounded-full transition ${i === active ? "bg-[#00e5ff] scale-125" : "bg-white/20"}`}
            aria-label={`Testimonial ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
