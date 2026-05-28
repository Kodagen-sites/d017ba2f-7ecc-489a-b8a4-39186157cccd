import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { FadeUp } from "@/components/motion";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return siteConfig.services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = siteConfig.services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.name,
    description: service.description,
  };
}

export default async function FeatureDetailPage({ params }: Params) {
  const { slug } = await params;
  const service = siteConfig.services.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="section-pad px-5 md:px-10" style={{ background: "linear-gradient(160deg, #0E3A47 0%, #2E7F8C 60%, #A8D9D0 100%)" }}>
        <div className="mx-auto max-w-4xl">
          <FadeUp>
            <Link
              href="/features"
              className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-accent/70 hover:text-accent transition-colors mb-8"
            >
              ← All Features
            </Link>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent/60 mb-4">
              Feature
            </p>
            <h1
              className="font-display font-light text-white tracking-tight"
              style={{ fontSize: "clamp(2.5rem, 7vw, 5rem)", lineHeight: 1.05 }}
            >
              {service.name}
            </h1>
          </FadeUp>
        </div>
      </section>

      {/* Content */}
      <section className="section-pad px-5 md:px-10" style={{ background: "#EAF7F5" }}>
        <div className="mx-auto max-w-4xl">
          <FadeUp>
            <p className="text-dark/70 text-lg md:text-xl leading-relaxed max-w-2xl mb-10">
              {service.description}
            </p>

            {service.highlights && service.highlights.length > 0 && (
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary mb-5">
                  Highlights
                </p>
                <ul className="flex flex-wrap gap-3">
                  {service.highlights.map((h) => (
                    <li
                      key={h}
                      className="rounded-full px-5 py-2 text-sm font-medium text-primary bg-primary/10 tracking-wide"
                    >
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-14 pt-10 border-t border-dark/10 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                style={{ background: "#0E3A47" }}
              >
                Join the Waitlist →
              </Link>
              <Link
                href="/features"
                className="font-mono text-xs uppercase tracking-[0.22em] text-primary/60 hover:text-primary transition-colors"
              >
                ← All Features
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
