"use client";

import { motion, useInView } from "framer-motion";
import { useRef, ReactNode } from "react";

type Props = { children: ReactNode; direction?: "left" | "right" | "up"; delay?: number; className?: string };

export default function ImageRevealMask({ children, direction = "left", delay = 0, className = "" }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const origin = direction === "right" ? "100% 50%" : direction === "up" ? "50% 100%" : "0% 50%";
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ scaleX: direction !== "up" ? 1 : undefined, scaleY: direction === "up" ? 1 : undefined, transformOrigin: origin }}
        animate={inView ? { scaleX: direction !== "up" ? 0 : undefined, scaleY: direction === "up" ? 0 : undefined } : {}}
        transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 z-10"
        style={{ background: "var(--bg-primary, #EAF7F5)" }}
      />
      {children}
    </div>
  );
}
