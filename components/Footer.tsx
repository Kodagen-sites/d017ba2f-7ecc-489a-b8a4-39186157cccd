import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { SocialLinks } from "@/components/social-icons";

/**
 * FT5 — CTA Parting Shot footer.
 * Large full-bleed CTA block at top, then brand info + links below.
 */
export default function Footer() {
  const { footer, company, socials, legal } = siteConfig;

  return (
    <footer>
      {/* CTA Parting Shot block */}
      <div className="section-dark section-pad px-5 md:px-10 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-accent/70 mb-6">
          {footer.ctaSubtext}
        </p>
        <h2
          className="font-display font-light tracking-tight text-white"
          style={{ fontSize: "clamp(2.5rem,6vw,5rem)", lineHeight: 1 }}
        >
          {footer.ctaHeadline}
        </h2>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={footer.ctaHref}
            className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold text-dark transition-opacity hover:opacity-90"
            style={{ background: "#A8D9D0" }}
          >
            {footer.ctaLabel} →
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium text-white/60 hover:text-white transition-colors"
          >
            Learn about EchoSense
          </Link>
        </div>
      </div>

      {/* Bottom links bar */}
      <div className="section-dark border-t border-white/10 px-5 md:px-10 py-10">
        <div className="mx-auto max-w-7xl grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="font-display text-xl text-white">
              {company.name}
            </Link>
            <p className="mt-3 text-sm text-white/50 leading-relaxed max-w-xs">
              {footer.brandStatement}
            </p>
            <div className="mt-5">
              <SocialLinks socials={socials} iconClassName="h-4 w-4" className="[&_a]:text-white/50 [&_a:hover]:text-white" />
            </div>
          </div>

          {/* Link columns */}
          {footer.columns.map((col) => (
            <div key={col.heading}>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40 mb-4">
                {col.heading}
              </p>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-white/60 hover:text-white transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mx-auto max-w-7xl mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {legal.map((l) => (
              <Link key={l.href} href={l.href} className="text-xs text-white/40 hover:text-white/70 transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Footnotes */}
        {footer.footnotes.map((note, i) => (
          <p key={i} className="mx-auto max-w-7xl mt-4 text-[10px] text-white/25 leading-relaxed">
            {note}
          </p>
        ))}
      </div>
    </footer>
  );
}
