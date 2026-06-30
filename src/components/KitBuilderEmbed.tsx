"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, RefreshCw } from "lucide-react";

declare global {
  interface Window {
    KitBuilder?: {
      init: (selector: string, options?: Record<string, unknown>) => void;
      config?: Record<string, unknown>;
    };
  }
}

const BOOTSTRAP_URL =
  "https://api.kitbuilder.co.uk/api/bootstrapper?distributorId=135541697&key=2cbaf6e4fa3f4df4a0a1427371eb81f1";

export default function KitBuilderEmbed() {
  const initialized = useRef(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const progressTimer = setInterval(() => {
      setProgress((p) => Math.min(p + Math.random() * 12, 85));
    }, 400);

    const loadKitBuilder = () => {
      if (window.KitBuilder?.init) {
        window.KitBuilder.init("#kitBuilder");
        clearInterval(progressTimer);
        setProgress(100);
        setTimeout(() => setLoading(false), 600);
        return;
      }

      const script = document.createElement("script");
      script.src = BOOTSTRAP_URL;
      script.async = true;
      script.onload = () => {
        if (window.KitBuilder?.init) {
          window.KitBuilder.init("#kitBuilder");
          clearInterval(progressTimer);
          setProgress(100);
          setTimeout(() => setLoading(false), 600);
        } else {
          clearInterval(progressTimer);
          setError(true);
          setLoading(false);
        }
      };
      script.onerror = () => {
        clearInterval(progressTimer);
        setError(true);
        setLoading(false);
      };
      document.body.appendChild(script);
    };

    loadKitBuilder();

    return () => {
      clearInterval(progressTimer);
    };
  }, []);

  const retry = () => {
    setError(false);
    setLoading(true);
    setProgress(0);
    initialized.current = false;
    if (typeof window !== "undefined") {
      window.location.reload();
    }
  };

  return (
    <div className="relative min-h-[720px] w-full bg-[#050505] rounded-[1.4rem] overflow-hidden">
      {loading && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#050505]">
          <div className="relative mb-6">
            <Loader2 className="h-14 w-14 text-[#00e5ff] animate-spin" />
            <div className="absolute inset-0 rounded-full blur-xl bg-[#00b4ff]/30" />
          </div>
          <p className="text-white text-base font-black uppercase tracking-[0.15em] mb-3">
            Loading 3D Engine
          </p>
          <p className="text-[#94a3b8] text-sm mb-6">Preparing your customizer workspace</p>
          <div className="w-64 h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#00b4ff] to-[#00e5ff] rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {error && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#050505] px-6 text-center">
          <p className="text-red-400 font-black uppercase tracking-wider mb-2">Unable to load Kit Builder</p>
          <p className="text-[#94a3b8] text-sm max-w-md mb-6">
            The customizer service is temporarily unavailable. Please refresh the page or try again shortly.
          </p>
          <button
            onClick={retry}
            className="inline-flex items-center gap-2 kh-btn-primary text-white font-black uppercase tracking-wider px-6 py-3 rounded-full transition"
          >
            <RefreshCw className="h-4 w-4" />
            Retry
          </button>
        </div>
      )}

      <div id="kitBuilder" className="min-h-[720px] w-full">
        <noscript>
          <p className="p-8 text-center text-[#94a3b8]">Kit Builder requires JavaScript to be enabled.</p>
        </noscript>
      </div>
    </div>
  );
}
