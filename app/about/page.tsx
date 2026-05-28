import type { Metadata } from "next";
import Link from "next/link";
import { FadeUp, StaggerChildren, TextReveal } from "@/components/motion";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About",
  description: "EchoSense is built by audiologists, engineers, and accessibility advocates who believe that clear hearing belongs to everyone.",
};

export default function AboutPage() {
  const { aboutHeading, aboutStory, manifesto, values, company } = siteConfig;

  return (
    <div className="pt-24">
      {/* Manifesto hero — AB1 Editorial Story */}
      <section
        className="section-pad px-5 md:px-10"
        style={{ background: "#0E3A47" }}
        data-kodagen-section="about-hero"
      >
        <div className="mx-auto max-w-5xl">
          <FadeUp>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent/60 mb-8">
              Our Story
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h1
              className="font-display font-light text-white tracking-tight"
              style={{ fontSize: "clamp(2.5rem, 7vw, 5.5rem)", lineHeight: 1.05 }}
            >
              <TextReveal className="text-white">{aboutHeading}</TextReveal>
            </h1>
          </FadeUp>
          <FadeUp delay={0.25}>
            <p className="mt-10 text-white/60 text-base md:text-xl leading-relaxed max-w-2xl italic font-display">
              &ldquo;{manifesto}&rdquo;
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Story */}
      <section
        className="section-pad px-5 md:px-10"
        style={{ background: "#EAF7F5" }}
        data-kodagen-section="about-story"
      >
        <div className="mx-auto max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <FadeUp>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary mb-5">
              Who We Are
            </p>
            <p className="text-dark/70 text-base md:text-lg leading-relaxed">
              {aboutStory}
            </p>
          </FadeUp>
          <FadeUp delay={0.15}>
            <div
              className="rounded-2xl p-8"
              style={{
                background: "rgba(46,127,140,0.06)",
                border: "1px solid rgba(46,127,140,0.15)",
              }}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary mb-6">
                Quick Facts
              </p>
              <ul className="space-y-4">
                {[
                  { label: "Founded", value: "2023" },
                  { label: "Headquarters", value: company.location },
                  { label: "Team", value: "Audiologists + Engineers + Advocates" },
                  { label: "Research", value: "5 years clinical R&D" },
                  { label: "Waitlist", value: "12,000+ people" },
                ].map(({ label, value }) => (
                  <li key={label} className="flex justify-between items-baseline border-b border-dark/8 pb-4 last:border-0 last:pb-0">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-dark/40">{label}</span>
                    <span className="text-sm text-dark font-medium text-right">{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Values */}
      <section
        className="section-pad px-5 md:px-10"
        style={{ background: "#ffffff" }}
        data-kodagen-section="about-values"
      >
        <div className="mx-auto max-w-7xl">
          <FadeUp>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-primary mb-4">
              Our Values
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-dark font-light leading-tight max-w-xl">
              What We Stand For
            </h2>
          </FadeUp>
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <StaggerChildren staggerDelay={0.12}>
              {values.map((v) => (
                <FadeUp key={v.title}>
                  <div className="border-t-2 border-primary/20 pt-6">
                    <h3 className="font-display text-xl text-dark font-normal mb-3">
                      {v.title}
                    </h3>
                    <p className="text-dark/55 text-sm leading-relaxed">
                      {v.description}
                    </p>
                  </div>
                </FadeUp>
              ))}
            </StaggerChildren>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="section-pad px-5 md:px-10 text-center section-dark"
        data-kodagen-section="about-cta"
      >
        <div className="mx-auto max-w-2xl">
          <FadeUp>
            <h2 className="font-display text-3xl md:text-4xl text-white font-light mb-6 leading-tight">
              Ready to join the movement?
            </h2>
            <p className="text-white/55 text-base mb-8 max-w-md mx-auto">
              Be among the first to experience EchoSense. Limited early access slots available.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold text-dark transition-opacity hover:opacity-90"
              style={{ background: "#A8D9D0" }}
            >
              Join the Waitlist →
            </Link>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
