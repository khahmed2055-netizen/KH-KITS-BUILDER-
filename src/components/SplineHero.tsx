"use client";

import { Suspense, lazy } from "react";

const Spline = lazy(() => import("@splinetool/react-spline"));

export default function SplineHero() {
  return (
    <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
      <Suspense fallback={null}>
        <Spline scene="https://prod.spline.design/g3JxA9pJ6uD8QjKc/scene.splinecode" />
      </Suspense>
    </div>
  );
}
