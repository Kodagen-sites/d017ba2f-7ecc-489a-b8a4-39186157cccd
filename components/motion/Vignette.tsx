"use client";

import { CSSProperties } from "react";

type Props = {
  strength?: number;
  innerStop?: number;
  color?: string;
  blendMode?: CSSProperties["mixBlendMode"];
};

export default function Vignette({ strength = 0.55, innerStop = 55, color = "#0E3A47", blendMode = "normal" }: Props) {
  const hex = color.replace("#", "");
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const outerColor = `rgba(${r},${g},${b},${strength})`;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0"
      style={{ zIndex: 9997, background: `radial-gradient(ellipse at center, transparent ${innerStop}%, ${outerColor} 100%)`, mixBlendMode: blendMode }}
    />
  );
}
