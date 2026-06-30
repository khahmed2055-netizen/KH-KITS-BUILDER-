import KitBuilderEmbed from "@/components/KitBuilderEmbed";
import Reveal from "@/components/Reveal";
import { ArrowRight, Loader2, Maximize2, Rotate3D } from "lucide-react";

export const metadata = {
  title: "Kit Designer - KH Kit Builder",
  description: "Design your custom kit with front view, back view, sleeve colours and 3D preview.",
};

export default function KitDesignerPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-28">
      <Reveal>
        <div className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="text-[#00e5ff] text-xs font-black uppercase tracking-[0.25em] mb-2">
              3D Customizer
            </p>
            <h1 className="text-4xl md:text-6xl font-black uppercase text-white mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              Kit Designer <span className="kh-gradient-text">Pro</span>
            </h1>
            <p className="text-[#94a3b8] max-w-2xl">
              Create and design your own apparel. Select a category, pick a product,
              and customize every panel, sleeve, front, back and 3D view.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#00e5ff] bg-[#00b4ff]/10 px-4 py-2 rounded-full border border-[#00b4ff]/20">
            <Loader2 className="h-4 w-4 animate-spin" />
            Live 3D engine loading
          </div>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <div className="relative rounded-[2rem] overflow-hidden border border-white/10 bg-[#0d1117] p-1 shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-[#00b4ff]/10 via-transparent to-transparent pointer-events-none" />
          <KitBuilderEmbed />
        </div>
      </Reveal>

      <Reveal delay={200}>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="bg-[#0d1117] border border-white/10 rounded-2xl p-5 flex items-start gap-4 kh-card-glow">
            <div className="w-10 h-10 rounded-lg bg-[#00b4ff]/10 flex items-center justify-center shrink-0">
              <Maximize2 className="h-5 w-5 text-[#00e5ff]" />
            </div>
            <div>
              <strong className="text-white block mb-1 uppercase tracking-wide">Front & Back</strong>
              <p className="text-[#94a3b8]">Use the view buttons inside the designer to switch perspectives.</p>
            </div>
          </div>
          <div className="bg-[#0d1117] border border-white/10 rounded-2xl p-5 flex items-start gap-4 kh-card-glow">
            <div className="w-10 h-10 rounded-lg bg-[#00b4ff]/10 flex items-center justify-center shrink-0">
              <Rotate3D className="h-5 w-5 text-[#00e5ff]" />
            </div>
            <div>
              <strong className="text-white block mb-1 uppercase tracking-wide">Sleeve Colours</strong>
              <p className="text-[#94a3b8]">Each sleeve panel can be coloured independently.</p>
            </div>
          </div>
          <div className="bg-[#0d1117] border border-white/10 rounded-2xl p-5 flex items-start gap-4 kh-card-glow">
            <div className="w-10 h-10 rounded-lg bg-[#00b4ff]/10 flex items-center justify-center shrink-0">
              <ArrowRight className="h-5 w-5 text-[#00e5ff]" />
            </div>
            <div>
              <strong className="text-white block mb-1 uppercase tracking-wide">3D View</strong>
              <p className="text-[#94a3b8]">Click 3D View to rotate and inspect your finished design.</p>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
