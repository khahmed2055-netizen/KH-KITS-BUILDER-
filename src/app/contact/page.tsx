"use client";

import { FormEvent, useState } from "react";
import { Mail, MapPin, Phone, Send, Sparkles } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrors({});

    const form = new FormData(e.currentTarget);
    const body = {
      name: String(form.get("name")),
      email: String(form.get("email")),
      subject: String(form.get("subject")),
      message: String(form.get("message")),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        e.currentTarget.reset();
      } else {
        setStatus("error");
        setErrors(data.errors || {});
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-28">
      <Reveal>
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00b4ff]/30 bg-[#00b4ff]/10 text-[#00e5ff] text-xs font-black uppercase tracking-[0.2em] mb-5">
            <Sparkles className="h-3.5 w-3.5" />
            Get in touch
          </div>
          <h1 className="text-4xl md:text-6xl font-black uppercase text-white mb-3" style={{ fontFamily: "var(--font-heading)" }}>
            Contact <span className="kh-gradient-text">KH Kit Builder</span>
          </h1>
          <p className="text-[#94a3b8] max-w-2xl mx-auto">
            Have a question about custom kits, integrations or orders? Send us a message.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Reveal className="lg:col-span-2">
          <div className="bg-[#0d1117] border border-white/10 rounded-2xl p-6 md:p-8 kh-card-glow">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-black text-[#cbd5e1] mb-2 uppercase tracking-wider">Name</label>
                  <input id="name" name="name" required className="w-full bg-[#050505] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-[#475569] focus:outline-none focus:border-[#00b4ff] focus:ring-1 focus:ring-[#00b4ff] transition" placeholder="Your name" />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name[0]}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-black text-[#cbd5e1] mb-2 uppercase tracking-wider">Email</label>
                  <input id="email" name="email" type="email" required className="w-full bg-[#050505] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-[#475569] focus:outline-none focus:border-[#00b4ff] focus:ring-1 focus:ring-[#00b4ff] transition" placeholder="you@example.com" />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email[0]}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-black text-[#cbd5e1] mb-2 uppercase tracking-wider">Subject</label>
                <input id="subject" name="subject" required className="w-full bg-[#050505] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-[#475569] focus:outline-none focus:border-[#00b4ff] focus:ring-1 focus:ring-[#00b4ff] transition" placeholder="How can we help?" />
                {errors.subject && <p className="text-red-400 text-xs mt-1">{errors.subject[0]}</p>}
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-black text-[#cbd5e1] mb-2 uppercase tracking-wider">Message</label>
                <textarea id="message" name="message" required rows={5} className="w-full bg-[#050505] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-[#475569] focus:outline-none focus:border-[#00b4ff] focus:ring-1 focus:ring-[#00b4ff] transition resize-none" placeholder="Tell us about your project..." />
                {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message[0]}</p>}
              </div>

              <button type="submit" disabled={status === "loading"} className="inline-flex items-center justify-center gap-2 kh-btn-primary text-white font-black uppercase tracking-wider px-8 py-3 rounded-full transition disabled:opacity-60">
                {status === "loading" ? (
                  <><span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Sending...</>
                ) : (
                  <><Send className="h-4 w-4" />Send Message</>
                )}
              </button>

              {status === "success" && <p className="text-emerald-400 text-sm">Thank you! We have received your message.</p>}
              {status === "error" && !Object.keys(errors).length && <p className="text-red-400 text-sm">Something went wrong. Please try again.</p>}
            </form>
          </div>
        </Reveal>

        <div className="space-y-6">
          <Reveal delay={100}>
            <div className="bg-[#0d1117] border border-white/10 rounded-2xl p-6 kh-card-glow">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00b4ff]/20 to-[#00e5ff]/10 flex items-center justify-center mb-4">
                <Mail className="h-5 w-5 text-[#00e5ff]" />
              </div>
              <h3 className="font-black text-white mb-1 uppercase tracking-wide">Email</h3>
              <p className="text-sm text-[#94a3b8]">khahmed2055@gmail.com</p>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="bg-[#0d1117] border border-white/10 rounded-2xl p-6 kh-card-glow">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00b4ff]/20 to-[#00e5ff]/10 flex items-center justify-center mb-4">
                <Phone className="h-5 w-5 text-[#00e5ff]" />
              </div>
              <h3 className="font-black text-white mb-1 uppercase tracking-wide">Phone</h3>
              <p className="text-sm text-[#94a3b8]">+92 322 222 5074</p>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
