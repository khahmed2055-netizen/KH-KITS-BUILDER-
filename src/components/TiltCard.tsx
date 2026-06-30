"use client";

import { useEffect, useRef, type ReactNode } from "react";
import VanillaTilt from "vanilla-tilt";

export default function TiltCard({
  children,
  className = "",
  glare = true,
}: {
  children: ReactNode;
  className?: string;
  glare?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    VanillaTilt.init(el, {
      max: 8,
      speed: 400,
      glare,
      "max-glare": 0.18,
      scale: 1.02,
      perspective: 1000,
    });

    return () => {
      (el as HTMLDivElement & { vanillaTilt?: { destroy: () => void } }).vanillaTilt?.destroy();
    };
  }, [glare]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
