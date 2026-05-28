"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { ReactNode, MouseEvent, useRef } from "react";

type Props = {
  children: ReactNode;
  accent?: string;
  radius?: number;
  opacity?: number;
  className?: string;
};

export default function GlassCursorHighlight({ children, accent = "var(--color-primary, #2E7F8C)", radius = 280, opacity = 0.3, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(50);
  const y = useMotionValue(50);
  const sx = useSpring(x, { stiffness: 140, damping: 22, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 140, damping: 22, mass: 0.4 });

  const handleMove = (e: MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set(((e.clientX - rect.left) / rect.width) * 100);
    y.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <div ref={ref} onMouseMove={handleMove} className={`relative overflow-hidden ${className}`}>
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: `radial-gradient(circle ${radius}px at ${sx.get()}% ${sy.get()}%, ${accent}, transparent 70%)`, opacity, mixBlendMode: "plus-lighter" } as React.CSSProperties}
      />
      <CssVarBinder sx={sx} sy={sy} />
      <div className="relative">{children}</div>
    </div>
  );
}

function CssVarBinder({ sx, sy }: { sx: ReturnType<typeof useSpring>; sy: ReturnType<typeof useSpring> }) {
  const ref = useRef<HTMLDivElement>(null);
  if (typeof window !== "undefined") {
    sx.on?.("change", (v: number) => {
      const prev = ref.current?.previousElementSibling as HTMLElement | null;
      if (prev) prev.style.setProperty("--gx", `${v}%`);
    });
    sy.on?.("change", (v: number) => {
      const prev = ref.current?.previousElementSibling as HTMLElement | null;
      if (prev) prev.style.setProperty("--gy", `${v}%`);
    });
  }
  return <div ref={ref} className="hidden" aria-hidden />;
}
