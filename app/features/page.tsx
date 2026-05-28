import type { Metadata } from "next";
import Link from "next/link";
import { FadeUp, StaggerChildren, CardTiltLayer } from "@/components/motion";
import ServiceCard from "@/components/ServiceCard";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Features",
  description: "Explore EchoSense's full suite of AI-powered hearing features — noise cancellation, adaptive soundscapes, extended battery, and more.",
};

export default function FeaturesPage() {
  const { services, servicesHeading } = siteConfig;

  return (
    <div className="pt-24">
      {/* Header */}
      <section className="section-pad px-5 md:px-10" style={{ background: "#EAF7F5" }}>
        <div className="mx-auto max-w-7xl">
          <FadeUp>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-primary mb-4">
              Features
            </p>
            <h1
              className="font-display font-light text-dark tracking-tight"
              style={{ fontSize: "clamp(2.75rem, 7vw, 5.5rem)", lineHeight: 1.05 }}
            >
              {servicesHeading}
            </h1>
            <p className="mt-6 text-dark/60 text-base md:text-lg max-w-2xl leading-relaxed">
              Every EchoSense feature exists to close the gap between the world of sound and the people who want to hear it fully.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Grid */}
      <section className="section-pad px-5 md:px-10" style={{ background: "#ffffff" }}>
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <StaggerChildren staggerDelay={0.1}>
              {services.map((service) => (
                <CardTiltLayer key={service.slug} intensity={0.5}>
                  <ServiceCard service={service} />
                </CardTiltLayer>
              ))}
            </StaggerChildren>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad px-5 md:px-10 text-center section-dark">
        <div className="mx-auto max-w-2xl">
          <FadeUp>
            <h2 className="font-display text-3xl md:text-4xl text-white font-light mb-6">
              Ready to hear every moment?
            </h2>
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
