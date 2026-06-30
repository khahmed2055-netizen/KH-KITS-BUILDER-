"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import Link from "next/link";

const slides = [
  {
    id: 1,
    title: "BUILT FOR THE RELENTLESS",
    subtitle: "Custom sports jerseys engineered for every rep, every run, every win.",
    cta: "Design Jerseys",
    href: "/kit-designer-pro",
    image: "/images/hero-slide-1.jpg",
  },
  {
    id: 2,
    title: "OWN THE COURT",
    subtitle: "Premium basketball uniforms with full panel control and zero limits.",
    cta: "Design Basketball",
    href: "/kit-designer-pro",
    image: "/images/hero-slide-2.jpg",
  },
  {
    id: 3,
    title: "RULE THE PITCH",
    subtitle: "Football kits customized down to the last thread.",
    cta: "Design Football",
    href: "/kit-designer-pro",
    image: "/images/hero-slide-3.jpg",
  },
  {
    id: 4,
    title: "BUILT FOR THE SQUAD",
    subtitle: "Team uniforms that unite, inspire and dominate.",
    cta: "Design Team Kits",
    href: "/kit-designer-pro",
    image: "/images/hero-slide-4.jpg",
  },
  {
    id: 5,
    title: "SWING FOR GREATNESS",
    subtitle: "Baseball jerseys that look premium and perform harder.",
    cta: "Design Baseball",
    href: "/kit-designer-pro",
    image: "/images/hero-slide-5.jpg",
  },
];

export default function Hero3DSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  const slide = slides[index];

  return (
    <div
      className="relative h-[100vh] min-h-[700px] w-full overflow-hidden bg-[#050505]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: [0.43, 0.13, 0.23, 0.96] }}
          className="absolute inset-0"
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/95 via-[#050505]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/40" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center pt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-2xl"
          >
            <p className="text-[#00e5ff] text-xs md:text-sm font-black tracking-[0.25em] uppercase mb-5">
              KH Kit Builder Pro
            </p>

            <h1
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase leading-[0.92] tracking-tight mb-6 text-white"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {slide.title.split(" ").map((word, i) => (
                <span key={i} className={i % 2 === 1 ? "kh-gradient-text" : ""}>
                  {word}{" "}
                </span>
              ))}
            </h1>

            <p className="text-[#cbd5e1] text-lg md:text-xl max-w-lg mb-10">
              {slide.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href={slide.href}
                className="inline-flex items-center justify-center gap-2 kh-btn-primary text-white font-black uppercase tracking-wider px-8 py-4 rounded-full transition text-sm"
              >
                {slide.cta}
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/categories"
                className="inline-flex items-center justify-center gap-2 kh-btn-outline text-white font-black uppercase tracking-wider px-8 py-4 rounded-full transition text-sm"
              >
                Browse Categories
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <button
        onClick={prev}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full kh-glass flex items-center justify-center text-white hover:border-[#00e5ff]/60 hover:scale-110 transition"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full kh-glass flex items-center justify-center text-white hover:border-[#00e5ff]/60 hover:scale-110 transition"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((s, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className="group relative h-1 rounded-full transition-all overflow-hidden"
            style={{ width: i === index ? 48 : 16 }}
            aria-label={`Go to slide ${i + 1}`}
          >
            <span className="absolute inset-0 bg-white/20 group-hover:bg-white/40" />
            {i === index && (
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 6, ease: "linear" }}
                className="absolute inset-0 bg-[#00e5ff] origin-left"
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
