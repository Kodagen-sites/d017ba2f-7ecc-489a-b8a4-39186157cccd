"use client";

import Link from "next/link";
import { GlassCursorHighlight } from "@/components/motion";

/**
 * CV4 — Liquid Glass service card.
 * Frosted backdrop-blur card with cursor-tracked radial highlight.
 * Adapted from react-router-dom to Next.js 16.
 */

type Service = {
  readonly slug: string;
  readonly name: string;
  readonly description: string;
  readonly highlights?: readonly string[];
};

type Props = {
  service: Service;
  index?: number;
  imageSrc?: string;
};

export default function ServiceCard({ service, imageSrc }: Props) {
  return (
    <Link
      href={`/features/${service.slug}`}
      className="group relative block rounded-2xl overflow-hidden h-full transition-transform duration-500 hover:-translate-y-1"
      style={{
        background: "rgba(46,127,140,0.08)",
        backdropFilter: "blur(20px) saturate(140%)",
        WebkitBackdropFilter: "blur(20px) saturate(140%)",
        border: "1px solid rgba(46,127,140,0.18)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.2), 0 20px 60px -20px rgba(14,58,71,0.2)",
      }}
    >
      {/* Hover hairline gradient border */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          padding: 1,
          background: "conic-gradient(from 180deg at 50% 50%, rgba(46,127,140,0.6), rgba(168,217,208,0.6), rgba(46,127,140,0.6))",
          WebkitMask: "linear-gradient(#000,#000) content-box, linear-gradient(#000,#000)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />

      <GlassCursorHighlight accent="#2E7F8C" opacity={0.2} radius={300}>
        {imageSrc && (
          <div className="aspect-[4/3] relative overflow-hidden">
            <img
              src={imageSrc}
              alt={service.name}
              className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
              onError={(e) => ((e.target as HTMLImageElement).style.display = "none")}
            />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-bg/30 to-transparent" />
          </div>
        )}

        <div className="p-6 relative">
          <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-primary/70 mb-3">
            Feature
          </div>
          <h3 className="font-display text-xl md:text-2xl text-dark mb-3 font-normal leading-tight">
            {service.name}
          </h3>
          <p className="text-dark/65 text-sm leading-relaxed line-clamp-3">
            {service.description}
          </p>
          {service.highlights && service.highlights.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {service.highlights.map((h) => (
                <li key={h} className="rounded-full px-3 py-1 text-[10px] font-medium text-primary bg-primary/10 tracking-wide">
                  {h}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-5 font-mono text-xs text-primary/50 group-hover:text-primary transition-colors">
            Learn more →
          </div>
        </div>
      </GlassCursorHighlight>
    </Link>
  );
}
