"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type LoadingVariant = "L1" | "L2" | "L3" | "L4";

type Props = {
  frameCount: number;
  pattern?: string;
  padLength?: number;
  scrollDistance?: number;
  snapPoints?: number[];
  loadingLabel?: string;
  loadingVariant?: LoadingVariant;
  children?: React.ReactNode;
  onProgress?: (progress: number) => void;
};

export default function ScrollCanvas({
  frameCount,
  pattern = "/frames/frame_{n}.jpg",
  padLength = 4,
  scrollDistance = 6,
  snapPoints,
  loadingLabel = "Loading",
  loadingVariant = "L3",
  children,
  onProgress,
}: Props) {
  const containerRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameStateRef = useRef({ current: 0 });
  const [loaded, setLoaded] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (frameCount <= 0) return;
    const images: HTMLImageElement[] = new Array(frameCount);
    let loadedCount = 0;
    let cancelled = false;

    const buildUrl = (i: number) => {
      const n = String(i + 1).padStart(padLength, "0");
      return pattern.replace(/\{n+\}/i, n);
    };

    const loadOne = (i: number) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = img.onerror = () => {
          if (cancelled) return;
          images[i] = img;
          loadedCount++;
          setLoaded(loadedCount);
          resolve();
        };
        img.src = buildUrl(i);
      });

    (async () => {
      const firstBatch = Math.min(30, frameCount);
      await Promise.all(Array.from({ length: firstBatch }, (_, i) => loadOne(i)));
      if (cancelled) return;
      imagesRef.current = images;
      setReady(true);
      const queue = Array.from({ length: frameCount - firstBatch }, (_, i) => i + firstBatch);
      const workers = Array.from({ length: 8 }, async () => {
        while (queue.length && !cancelled) {
          const idx = queue.shift()!;
          await loadOne(idx);
        }
      });
      await Promise.all(workers);
    })();

    return () => { cancelled = true; };
  }, [frameCount, pattern, padLength]);

  useEffect(() => {
    if (!ready || frameCount <= 0) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    const pinEl = pinRef.current;
    if (!canvas || !container || !pinEl) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const { innerWidth: w, innerHeight: h } = window;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(frameStateRef.current.current);
    };

    const draw = (index: number) => {
      const img = imagesRef.current[index];
      if (!img || !img.width) return;
      const cw = window.innerWidth, ch = window.innerHeight;
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const dw = img.naturalWidth * scale, dh = img.naturalHeight * scale;
      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
    };

    resize();
    window.addEventListener("resize", resize);

    const state = frameStateRef.current;
    const isMobile = window.innerWidth < 768;

    const gctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: `+=${scrollDistance * 100}%`,
        pin: pinEl,
        pinSpacing: true,
        scrub: 0.5,
        snap: isMobile || !snapPoints ? undefined : {
          snapTo: snapPoints,
          duration: { min: 0.2, max: 0.6 },
          delay: 0.1,
          ease: "power2.inOut",
        },
        onUpdate: (self) => {
          const target = Math.min(frameCount - 1, Math.floor(self.progress * (frameCount - 1)));
          if (target !== state.current) { state.current = target; draw(target); }
          onProgress?.(self.progress);
        },
      });
    }, container);

    return () => {
      window.removeEventListener("resize", resize);
      gctx.revert();
    };
  }, [ready, frameCount, scrollDistance, snapPoints, onProgress]);

  // Fallback for no frames (during development before asset gen)
  if (frameCount <= 0) {
    return (
      <section className="relative w-full">
        <div
          className="relative h-screen w-full overflow-hidden flex items-end"
          style={{ background: "linear-gradient(160deg, #0E3A47 0%, #2E7F8C 50%, #A8D9D0 100%)" }}
        >
          <div className="pointer-events-none relative z-10 h-full w-full">{children}</div>
        </div>
      </section>
    );
  }

  return (
    <section ref={containerRef} className="relative w-full">
      <div ref={pinRef} className="relative h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          style={{ background: "var(--bg-color, #0E3A47)" }}
        />
        {!ready && (
          <LoadingOverlay variant={loadingVariant} label={loadingLabel} loaded={loaded} frameCount={frameCount} pattern={pattern} padLength={padLength} />
        )}
        <div className="pointer-events-none relative z-10 h-full">{children}</div>
      </div>
    </section>
  );
}

function LoadingOverlay({ variant, label, loaded, frameCount, pattern, padLength }: { variant: LoadingVariant; label: string; loaded: number; frameCount: number; pattern: string; padLength: number }) {
  const pct = Math.round((loaded / Math.max(1, frameCount)) * 100);
  const wrap = "fixed inset-0 z-50 flex items-center justify-center";
  const shell: React.CSSProperties = { height: "100dvh", background: "var(--bg-color, #0E3A47)", color: "var(--fg-color, #fff)" };

  if (variant === "L2") {
    return (
      <div className={wrap} style={shell}>
        <div className="flex flex-col items-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.34em] opacity-50">{label}</span>
          <span className="mt-2 font-display text-[clamp(80px,17vw,210px)] font-light leading-none tabular-nums">{pct}<span className="align-top text-[0.28em] opacity-45">%</span></span>
        </div>
      </div>
    );
  }

  if (variant === "L3") {
    return (
      <div className={wrap} style={shell}>
        <div className="relative whitespace-nowrap font-display text-[clamp(30px,6.5vw,84px)] font-light uppercase tracking-[0.14em]">
          <span style={{ opacity: 0.16 }}>{label}</span>
          <span aria-hidden className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${pct}%` }}>{label}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={wrap} style={shell}>
      <div className="flex flex-col items-center gap-4">
        <span className="font-mono text-xs uppercase tracking-[0.32em] opacity-60">{label}</span>
        <span className="block h-px w-48 overflow-hidden" style={{ background: "rgba(255,255,255,0.16)" }}>
          <span className="block h-full transition-[width] duration-150" style={{ width: `${pct}%`, background: "currentColor" }} />
        </span>
        <span className="font-mono text-[10px] tabular-nums opacity-40">{loaded} / {frameCount}</span>
      </div>
    </div>
  );
}
