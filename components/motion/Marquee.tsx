"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

type Props = { children: ReactNode; speed?: number; direction?: "left" | "right"; className?: string; gap?: number };

export default function Marquee({ children, speed = 40, direction = "left", className = "", gap = 48 }: Props) {
  const sign = direction === "right" ? "" : "-";
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: `${sign}50%` }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
        style={{ gap }}
      >
        {[0, 1].map((i) => (
          <div key={i} className="flex shrink-0" style={{ gap }}>
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
