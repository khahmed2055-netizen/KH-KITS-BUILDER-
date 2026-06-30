import Link from "next/link";
import { ArrowRight, Mail, Phone, Shirt, Sparkles } from "lucide-react";
import { getCategories } from "@/lib/kitbuilder";
import Hero3DSlider from "@/components/Hero3DSlider";
import Marquee from "@/components/Marquee";
import TiltCard from "@/components/TiltCard";
import Reveal from "@/components/Reveal";
import StatCounter from "@/components/StatCounter";
import ProductShowcase from "@/components/ProductShowcase";
import FeatureCarousel from "@/components/FeatureCarousel";
import TestimonialOrb from "@/components/TestimonialOrb";
import ThreeBackground from "@/components/ThreeBackground";
import DesignStudio from "@/components/DesignStudio";
import DesignSteps from "@/components/DesignSteps";
import Newsletter from "@/components/Newsletter";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let categories: Awaited<ReturnType<typeof getCategories>> = [];
  try {
    categories = await getCategories();
  } catch {
    categories = [];
  }

  const rootCategories = categories.filter(
    (c) => c.parentId === null || categories.every((p) => p.id !== c.parentId)
  );

  return (
    <div className="space-y-4">
      <Hero3DSlider />
      <Marquee />

      <section className="relative py-28 overflow-hidden">
        <ThreeBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Reveal>
            <div className="text-center mb-16">
              <p className="text-[#00e5ff] text-[10px] font-black uppercase tracking-[0.3em] mb-3">
                Why KH Kit Builder?
              </p>
              <h2 className="text-3xl md:text-6xl font-black uppercase text-white mb-4" style={{ fontFamily: "var(--font-heading)" }}>
                Engineered for Champions
              </h2>
              <p className="text-[#94a3b8] max-w-2xl mx-auto">
                Built for teams, brands and creators who demand total control over every detail.
              </p>
            </div>
          </Reveal>
          <FeatureCarousel />
        </div>
      </section>

      <section className="border-y border-white/5 bg-gradient-to-b from-[#080b10] to-[#050505] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
              <StatCounter target={12} suffix="+" label="Years Experience" />
              <StatCounter target={250} suffix="+" label="Product Templates" />
              <StatCounter target={50} suffix="K+" label="Kits Designed" />
              <StatCounter target={99} suffix="%" label="Satisfaction" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28">
        <Reveal>
          <DesignStudio />
        </Reveal>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28">
        <Reveal>
          <div className="text-center mb-16">
            <p className="text-[#00e5ff] text-[10px] font-black uppercase tracking-[0.3em] mb-3">
              Explore in 360°
            </p>
            <h2 className="text-3xl md:text-6xl font-black uppercase text-white mb-4" style={{ fontFamily: "var(--font-heading)" }}>
              Interactive Product Viewer
            </h2>
            <p className="text-[#94a3b8] max-w-2xl mx-auto">
              Drag to rotate and click hotspots to discover every customizable zone.
            </p>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <ProductShowcase />
        </Reveal>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28">
        <Reveal>
          <DesignSteps />
        </Reveal>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28">
        <Reveal>
          <div className="text-center mb-16">
            <p className="text-[#00e5ff] text-[10px] font-black uppercase tracking-[0.3em] mb-3">
              Full Catalogue
            </p>
            <h2 className="text-3xl md:text-6xl font-black uppercase text-white mb-4" style={{ fontFamily: "var(--font-heading)" }}>
              Pick a Category
            </h2>
            <p className="text-[#94a3b8] max-w-2xl mx-auto">
              Every category unlocks the full customizer with every view and control.
            </p>
          </div>
        </Reveal>

        {rootCategories.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rootCategories.map((category, i) => (
              <Reveal key={category.id} delay={i * 80}>
                <TiltCard className="h-full">
                  <Link
                    href={`/kit-designer-pro/#/catalogue/${category.id}`}
                    className="group h-full bg-[#0d1117] border border-white/10 rounded-2xl p-7 kh-card-glow transition flex items-center justify-between"
                  >
                    <div>
                      <h3 className="text-xl font-black text-white group-hover:text-[#00e5ff] transition uppercase tracking-wide" style={{ fontFamily: "var(--font-heading)" }}>
                        {category.name}
                      </h3>
                      <p className="text-sm text-[#64748b] mt-1 uppercase tracking-wider">Customize</p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#00b4ff]/20 transition">
                      <ArrowRight className="h-5 w-5 text-[#00e5ff] group-hover:translate-x-0.5 transition" />
                    </div>
                  </Link>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="p-12 bg-[#0d1117] rounded-2xl border border-white/10 text-center">
            <p className="text-[#94a3b8]">Categories are loading or temporarily unavailable.</p>
            <Link href="/kit-designer-pro" className="inline-block mt-4 text-[#00e5ff] font-bold hover:underline uppercase tracking-wider">
              Open the Kit Designer
            </Link>
          </div>
        )}
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-28">
        <Reveal>
          <TestimonialOrb />
        </Reveal>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-28">
        <Reveal>
          <Newsletter />
        </Reveal>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-28">
        <Reveal>
          <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 bg-gradient-to-br from-[#00b4ff]/10 to-[#0d1117] p-10 md:p-20 text-center">
            <div className="absolute inset-0 kh-grid-bg opacity-30" />
            <div className="relative z-10">
              <Shirt className="h-14 w-14 text-[#00e5ff] mx-auto mb-6" />
              <h2 className="text-3xl md:text-6xl font-black uppercase text-white mb-4" style={{ fontFamily: "var(--font-heading)" }}>
                Ready to Build Your Kit?
              </h2>
              <p className="text-[#94a3b8] max-w-xl mx-auto mb-10 text-lg">
                Launch the full 3D customizer and start designing every panel, sleeve, front, back and 3D view.
              </p>
              <Link href="/kit-designer-pro" className="inline-flex items-center gap-2 kh-btn-primary text-white font-black uppercase tracking-wider px-10 py-5 rounded-full transition text-base">
                Launch Kit Designer
                <ArrowRight className="h-5 w-5" />
              </Link>

              <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-[#94a3b8]">
                <a href="mailto:khahmed2055@gmail.com" className="flex items-center gap-2 hover:text-[#00e5ff] transition">
                  <Mail className="h-4 w-4" />
                  khahmed2055@gmail.com
                </a>
                <a href="tel:+923222225074" className="flex items-center gap-2 hover:text-[#00e5ff] transition">
                  <Phone className="h-4 w-4" />
                  +92 322 222 5074
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
