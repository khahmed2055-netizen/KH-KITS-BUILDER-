"use client";

import { FormEvent, useState } from "react";
import { Send, Sparkles } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success">("idle");

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("success");
    setEmail("");
  }

  return (
    <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 bg-gradient-to-br from-[#00b4ff]/10 via-[#0d1117] to-[#050505] p-10 md:p-16 text-center">
      <div className="absolute inset-0 kh-grid-bg opacity-30" />
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00e5ff]/30 bg-[#00e5ff]/10 text-[#00e5ff] text-[10px] font-black uppercase tracking-[0.2em] mb-5">
          <Sparkles className="h-3.5 w-3.5" />
          Stay Updated
        </div>
        <h2 className="text-3xl md:text-5xl font-black uppercase text-white mb-4" style={{ fontFamily: "var(--font-heading)" }}>
          Join the KH Kit Builder Movement
        </h2>
        <p className="text-[#94a3b8] max-w-xl mx-auto mb-8">
          Get early access to new templates, features and exclusive custom kit drops.
        </p>

        {status === "success" ? (
          <p className="text-[#00e5ff] font-black uppercase tracking-wider">You're on the list!</p>
        ) : (
          <form onSubmit={submit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 bg-[#050505] border border-white/10 rounded-full px-6 py-4 text-white placeholder:text-[#475569] focus:outline-none focus:border-[#00e5ff] transition"
            />
            <button type="submit" className="inline-flex items-center justify-center gap-2 kh-btn-primary text-white font-black uppercase tracking-wider px-8 py-4 rounded-full transition">
              <Send className="h-4 w-4" />
              Subscribe
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
