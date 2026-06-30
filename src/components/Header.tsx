"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Kit Designer", href: "/kit-designer-pro" },
  { label: "Categories", href: "/categories" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3 bg-[#050505]/85 backdrop-blur-xl border-b border-white/10" : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src="/images/kh-logo.png"
              alt="KH Kit Builder"
              className="h-11 w-auto object-contain drop-shadow-[0_0_20px_rgba(0,229,255,0.5)]"
            />
            <span className="hidden md:inline text-lg font-black tracking-[0.08em] kh-gradient-text uppercase">
              KH KIT BUILDER
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative px-4 py-2 text-sm font-semibold text-[#94a3b8] hover:text-white transition uppercase tracking-wider group"
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-0 bg-[#00e5ff] group-hover:w-4/5 transition-all rounded-full" />
              </Link>
            ))}
          </nav>

          <Link
            href="/kit-designer-pro"
            className="hidden md:inline-flex items-center gap-2 kh-btn-primary text-white text-sm font-black uppercase tracking-wider px-6 py-2.5 rounded-full transition"
          >
            Design Now
          </Link>

          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden p-2 text-white hover:text-[#00e5ff] transition"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden absolute top-full left-0 right-0 border-t border-white/10 bg-[#050505]/95 backdrop-blur-xl">
          <div className="px-4 py-6 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block px-4 py-3 text-[#94a3b8] hover:text-white hover:bg-white/5 rounded-lg transition uppercase font-semibold tracking-wider"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/kit-designer-pro"
              onClick={() => setOpen(false)}
              className="block mt-3 text-center kh-btn-primary text-white text-sm font-black uppercase tracking-wider px-6 py-3 rounded-full transition"
            >
              Design Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
