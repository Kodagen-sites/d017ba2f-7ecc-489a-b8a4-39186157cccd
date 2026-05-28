"use client";

import { motion, useScroll, useSpring } from "framer-motion";

type Props = { color?: string; height?: number };

export default function ScrollProgress({ color = "#2E7F8C", height = 2 }: Props) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 origin-left z-[9999] pointer-events-none"
      style={{ scaleX, height, background: color }}
    />
  );
}
