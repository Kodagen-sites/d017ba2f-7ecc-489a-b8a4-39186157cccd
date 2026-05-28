"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import ScrollCanvas from "@/components/ScrollCanvas";
import ServiceCard from "@/components/ServiceCard";
import {
  FadeUp,
  StaggerChildren,
  CardTiltLayer,
  MagneticButton,
  TextReveal,
  Marquee,
  NumberCounter,
  ScrollHint,
  HeroScrollText,
} from "@/components/motion";
import { siteConfig } from "@/lib/site-config";

export default function HomePage() {
  const [heroProgress, setHeroProgress] = useState(0);
  const handleProgress = useCallback((p: number) => setHeroProgress(p), []);

  const { scrollHero, heroChapters, services, pricing, process: steps, ctaBlock, trustBar, whyUs } = siteConfig;

  return (
    <>
      {/* ── Hero: Scrub-Cinematic ─────────────────────────────── */}
      <section data-kodagen-section="hero">
        <ScrollCanvas
          frameCount={scrollHero.frameCount}
          pattern={(scrollHero as any).framePattern ?? "/frames/frame_{n}.jpg"}
          padLength={4}
          scrollDistance={scrollHero.scrollDistance}
          loadingVariant="L3"
          loadingLabel="EchoSense"
          snapPoints={[0, 0.22, 0.44, 0.66, 0.85, 1]}
          onProgress={handleProgress}
        >
          <HeroScrollText
            progress={heroProgress}
            chapters={heroChapters as any}
            position="bottom-left"
            textColor="#ffffff"
            accentColor="#A8D9D0"
            accentTextColor="#0E3A47"
          />
          <ScrollHint />
        </ScrollCanvas>
      </section>

      {/* ── Trust Bar ────────────────────────────────────────── */}
      <section
        className="section-teal py-4 overflow-hidden"
        data-kodagen-section="trust-bar"
      >
        <Marquee gap={64} speed={35}>
          {[...trustBar, ...trustBar].map((item, i) => (
            <span key={i} className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.28em] text-dark/60">
              <span className="block h-px w-6 bg-dark/30" />
              {item}
            </span>
          ))}
        </Marquee>
      </section>

      {/* ── Why EchoSense ────────────────────────────────────── */}
      <section
        id="why"
        className="section-pad px-5 md:px-10"
        style={{ background: "#EAF7F5" }}
        data-kodagen-section="why-echosense"
      >
        <div className="mx-auto max-w-7xl">
          <FadeUp>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-primary mb-4">
              Why EchoSense
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-dark font-light leading-tight max-w-2xl">
              <TextReveal>{whyUs.heading}</TextReveal>
            </h2>
          </FadeUp>

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <StaggerChildren staggerDelay={0.12}>
              {whyUs.items.map((item) => (
                <FadeUp key={item.title}>
                  <div className="border-t border-dark/10 pt-6">
                    <h3 className="font-display text-xl md:text-2xl text-dark font-normal mb-3">
                      {item.title}
                    </h3>
                    <p className="text-dark/60 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </FadeUp>
              ))}
            </StaggerChildren>
          </div>

          {/* Stats row */}
          <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8 border-t border-dark/10 pt-12">
            {[
              { num: 12, suffix: "K+", label: "On the Waitlist" },
              { num: 36, suffix: "hr", label: "Battery Life" },
              { num: 10, suffix: "ms", label: "Latency" },
              { num: 8, suffix: "", label: "Environment Modes" },
            ].map(({ num, suffix, label }) => (
              <div key={label} className="text-center">
                <div className="font-display text-5xl md:text-6xl text-dark font-light">
                  <NumberCounter from={0} to={num} suffix={suffix} />
                </div>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-primary/70">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features Grid ────────────────────────────────────── */}
      <section
        id="features"
        className="section-pad px-5 md:px-10"
        style={{ background: "#ffffff" }}
        data-kodagen-section="features"
      >
        <div className="mx-auto max-w-7xl">
          <FadeUp>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-primary mb-4">
              Features
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-dark font-light leading-tight max-w-2xl">
              {siteConfig.servicesHeading}
            </h2>
          </FadeUp>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <StaggerChildren staggerDelay={0.1}>
              {services.map((service) => (
                <CardTiltLayer key={service.slug} intensity={0.5}>
                  <ServiceCard service={service} />
                </CardTiltLayer>
              ))}
            </StaggerChildren>
          </div>

          <FadeUp className="mt-10 text-center">
            <Link
              href="/features"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-primary hover:text-dark transition-colors"
            >
              View all features →
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* ── How It Works ─────────────────────────────────────── */}
      <section
        id="process"
        className="section-pad px-5 md:px-10 section-dark"
        data-kodagen-section="process"
      >
        <div className="mx-auto max-w-7xl">
          <FadeUp>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent/70 mb-4">
              How It Works
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-white font-light leading-tight max-w-xl">
              From Reserve to Hearing in 4 Steps
            </h2>
          </FadeUp>

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <StaggerChildren staggerDelay={0.14}>
              {steps.map((step) => (
                <FadeUp key={step.step}>
                  <div className="relative">
                    <div className="font-display text-[80px] leading-none text-white/8 select-none absolute -top-4 -left-2">
                      {step.step}
                    </div>
                    <div className="relative">
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent/60 mb-3">
                        Step {step.step}
                      </p>
                      <h3 className="font-display text-2xl text-white font-normal mb-3">
                        {step.title}
                      </h3>
                      <p className="text-white/55 text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </StaggerChildren>
          </div>
        </div>
      </section>

      {/* ── Pricing ──────────────────────────────────────────── */}
      <section
        id="pricing"
        className="section-pad px-5 md:px-10"
        style={{ background: "#EAF7F5" }}
        data-kodagen-section="pricing"
      >
        <div className="mx-auto max-w-7xl">
          <FadeUp className="text-center mb-14">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-primary mb-4">
              Pricing
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-dark font-light">
              {pricing.heading}
            </h2>
            <p className="mt-4 text-dark/55 text-base max-w-md mx-auto">
              {pricing.subheading}
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {pricing.tiers.map((tier) => (
              <FadeUp key={tier.name}>
                <div
                  className="relative rounded-2xl p-8 h-full flex flex-col"
                  style={
                    tier.highlighted
                      ? {
                          background: "#0E3A47",
                          color: "#ffffff",
                          boxShadow: "0 24px 64px -16px rgba(14,58,71,0.35)",
                        }
                      : {
                          background: "rgba(255,255,255,0.6)",
                          border: "1px solid rgba(46,127,140,0.15)",
                          backdropFilter: "blur(16px)",
                        }
                  }
                >
                  {tier.highlighted && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="rounded-full px-4 py-1 text-[10px] font-medium uppercase tracking-[0.22em] bg-accent text-dark">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div>
                    <p
                      className="font-mono text-[10px] uppercase tracking-[0.22em] mb-3"
                      style={{ color: tier.highlighted ? "#A8D9D0" : "#2E7F8C" }}
                    >
                      {tier.name}
                    </p>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="font-display text-5xl" style={{ color: tier.highlighted ? "#ffffff" : "#0E3A47" }}>
                        {tier.price}
                      </span>
                    </div>
                    <p
                      className="font-mono text-[10px] tracking-wide mb-4"
                      style={{ color: tier.highlighted ? "rgba(255,255,255,0.45)" : "rgba(14,58,71,0.45)" }}
                    >
                      {tier.priceNote}
                    </p>
                    <p
                      className="text-sm leading-relaxed mb-6"
                      style={{ color: tier.highlighted ? "rgba(255,255,255,0.65)" : "rgba(14,58,71,0.65)" }}
                    >
                      {tier.description}
                    </p>
                  </div>

                  <ul className="flex-1 flex flex-col gap-2.5 mb-8">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm" style={{ color: tier.highlighted ? "rgba(255,255,255,0.75)" : "rgba(14,58,71,0.7)" }}>
                        <span className="mt-0.5 shrink-0 h-4 w-4 rounded-full flex items-center justify-center" style={{ background: tier.highlighted ? "rgba(168,217,208,0.2)" : "rgba(46,127,140,0.1)" }}>
                          <svg className="h-2.5 w-2.5" viewBox="0 0 10 10" fill="none">
                            <path d="M2 5l2.5 2.5L8 3" stroke={tier.highlighted ? "#A8D9D0" : "#2E7F8C"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <MagneticButton>
                    <Link
                      href="/contact"
                      className="block w-full text-center rounded-full py-3.5 text-sm font-semibold transition-opacity hover:opacity-85"
                      style={
                        tier.highlighted
                          ? { background: "#A8D9D0", color: "#0E3A47" }
                          : { background: "#0E3A47", color: "#ffffff" }
                      }
                    >
                      {tier.cta}
                    </Link>
                  </MagneticButton>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Block ─────────────────────────────────────────── */}
      <section
        className="section-pad px-5 md:px-10 text-center"
        style={{
          background: "linear-gradient(135deg, #0E3A47 0%, #2E7F8C 100%)",
        }}
        data-kodagen-section="cta"
      >
        <div className="mx-auto max-w-3xl">
          <FadeUp>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent/70 mb-6">
              {ctaBlock.eyebrow}
            </p>
            <h2
              className="font-display font-light text-white tracking-tight"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", lineHeight: 1 }}
            >
              {ctaBlock.heading}
            </h2>
            <p className="mt-6 text-white/65 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
              {ctaBlock.description}
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <MagneticButton>
                <Link
                  href={ctaBlock.cta.href}
                  className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold text-dark transition-opacity hover:opacity-90"
                  style={{ background: "#A8D9D0" }}
                >
                  {ctaBlock.cta.label} →
                </Link>
              </MagneticButton>
              <Link
                href="/about"
                className="text-sm font-medium text-white/55 hover:text-white transition-colors"
              >
                Learn our story
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
