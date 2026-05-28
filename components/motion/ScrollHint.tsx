"use client";

import { useEffect, useState } from "react";

type Props = {
  label?: string;
  accentColor?: string;
};

export default function ScrollHint({ label = "Scroll to explore", accentColor = "#A8D9D0" }: Props) {
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = max > 0 ? document.documentElement.scrollTop / max : 0;
      if (progress < 0.03) setOpacity(1);
      else setOpacity(Math.max(0, 1 - (progress - 0.03) * 20));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      <style>{`
        @keyframes scrollHintPulse {
          0%,100% { opacity: 0.3; transform: translateY(0); }
          50% { opacity: 1; transform: translateY(4px); }
        }
      `}</style>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 transition-opacity duration-500"
        style={{ bottom: 32, zIndex: 100, opacity }}
      >
        <div style={{ width: 1, height: 28, background: `linear-gradient(to bottom, transparent, ${accentColor}80)`, animation: "scrollHintPulse 2s ease infinite" }} />
        <div className="font-mono uppercase" style={{ fontSize: 8, letterSpacing: "0.2em", color: "rgba(255,255,255,0.4)" }}>
          {label}
        </div>
      </div>
    </>
  );
}
