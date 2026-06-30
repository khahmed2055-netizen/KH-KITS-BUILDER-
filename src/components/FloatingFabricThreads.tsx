"use client";

import { useEffect, useRef } from "react";

export default function FloatingFabricThreads() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const threads = Array.from({ length: 18 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      len: Math.random() * 120 + 80,
      angle: Math.random() * Math.PI * 2,
      speed: (Math.random() - 0.5) * 0.004,
      amp: Math.random() * 20 + 10,
      color: Math.random() > 0.5 ? "rgba(0,229,255," : "rgba(0,180,255,",
    }));

    let raf = 0;
    let t = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      t += 0.01;

      threads.forEach((th) => {
        th.angle += th.speed;
        const x2 = th.x + Math.cos(th.angle) * th.len;
        const y2 = th.y + Math.sin(th.angle) * th.len + Math.sin(t + th.x) * th.amp;

        const grad = ctx.createLinearGradient(th.x, th.y, x2, y2);
        grad.addColorStop(0, th.color + "0)");
        grad.addColorStop(0.5, th.color + "0.35)");
        grad.addColorStop(1, th.color + "0)");

        ctx.beginPath();
        ctx.moveTo(th.x, th.y);
        ctx.quadraticCurveTo(
          (th.x + x2) / 2 + Math.cos(t * 1.5) * 20,
          (th.y + y2) / 2 + Math.sin(t * 1.5) * 20,
          x2,
          y2
        );
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(x2, y2, 2, 0, Math.PI * 2);
        ctx.fillStyle = th.color + "0.7)";
        ctx.fill();

        th.x += Math.cos(th.angle) * 0.15;
        th.y += Math.sin(th.angle) * 0.15 - 0.05;

        if (th.x < -150) th.x = width + 150;
        if (th.x > width + 150) th.x = -150;
        if (th.y < -150) th.y = height + 150;
        if (th.y > height + 150) th.y = -150;
      });

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    const onResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-[1]"
      aria-hidden="true"
    />
  );
}
