"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { ReactNode, MouseEvent, useRef } from "react";

type Props = {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  as?: "button" | "a";
  className?: string;
  strength?: number;
  ariaLabel?: string;
};

export default function MagneticButton({
  children,
  onClick,
  href,
  as = "button",
  className = "",
  strength = 0.25,
  ariaLabel,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 15, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 180, damping: 15, mass: 0.3 });

  const handleMove = (e: MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleLeave = () => { x.set(0); y.set(0); };
  const Component = as === "a" ? motion.a : motion.button;

  return (
    <Component
      ref={ref as any}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      href={href}
      aria-label={ariaLabel}
      style={{ x: sx, y: sy }}
      className={`inline-flex items-center justify-center ${className}`}
    >
      <motion.span className="inline-flex items-center" style={{ x: sx, y: sy }}>
        {children}
      </motion.span>
    </Component>
  );
}
