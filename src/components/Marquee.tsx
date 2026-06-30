"use client";

export default function Marquee() {
  const items = [
    "FULLY CUSTOMIZABLE",
    "3D PREVIEW",
    "FRONT & BACK VIEWS",
    "SLEEVE CONTROL",
    "PRO-GRADE KITS",
    "DRAG TO ROTATE",
  ];

  return (
    <div className="py-6 bg-[#00e5ff]/5 border-y border-white/5 overflow-hidden">
      <div className="kh-marquee">
        <div className="kh-marquee-content">
          {[...items, ...items].map((item, i) => (
            <span
              key={i}
              className="mx-8 text-sm md:text-base font-black uppercase tracking-[0.25em] text-white/70 whitespace-nowrap"
            >
              {item}
              <span className="ml-8 text-[#00e5ff]">•</span>
            </span>
          ))}
        </div>
        <div className="kh-marquee-content" aria-hidden="true">
          {[...items, ...items].map((item, i) => (
            <span
              key={i}
              className="mx-8 text-sm md:text-base font-black uppercase tracking-[0.25em] text-white/70 whitespace-nowrap"
            >
              {item}
              <span className="ml-8 text-[#00e5ff]">•</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
