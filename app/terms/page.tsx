import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "EchoSense Terms & Conditions — please read before using our site or products.",
  robots: { index: false },
};

const EFFECTIVE_DATE = "May 28, 2026";

export default function TermsPage() {
  const { company } = siteConfig;

  return (
    <div className="pt-24 section-pad px-5 md:px-10" style={{ background: "#EAF7F5" }}>
      <div className="mx-auto max-w-3xl">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary mb-3">Legal</p>
        <h1 className="font-display text-4xl md:text-5xl text-dark font-light mb-3">Terms &amp; Conditions</h1>
        <p className="font-mono text-[10px] text-dark/40 mb-12">Effective {EFFECTIVE_DATE}</p>

        <div className="prose prose-sm max-w-none text-dark/70 space-y-8 leading-relaxed">
          <section>
            <h2 className="font-display text-2xl text-dark font-normal mb-3">1. Acceptance of Terms</h2>
            <p>
              By accessing or using the {company.name} website or products, you agree to be bound by these Terms &amp; Conditions. If you do not agree, please discontinue use immediately.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-dark font-normal mb-3">2. Not a Medical Device</h2>
            <p>
              <strong>{company.name} is not a medical device and is not intended to diagnose, treat, cure, or prevent any medical condition.</strong> If you have concerns about hearing loss, please consult a licensed audiologist or healthcare professional.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-dark font-normal mb-3">3. Waitlist &amp; Pre-Orders</h2>
            <p>
              Joining the waitlist does not constitute a purchase. No charge will be applied until your order ships. Waitlist pricing is not guaranteed and may be subject to change with notice.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-dark font-normal mb-3">4. Intellectual Property</h2>
            <p>
              All content on this site — including text, graphics, logos, and software — is the property of {company.name} and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works without prior written consent.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-dark font-normal mb-3">5. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, {company.name} shall not be liable for indirect, incidental, special, or consequential damages arising from your use of our site or products.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-dark font-normal mb-3">6. Governing Law</h2>
            <p>
              These Terms are governed by the laws of the State of California, United States. Any disputes shall be resolved exclusively in courts located in San Francisco County, CA.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-dark font-normal mb-3">7. Contact</h2>
            <p>
              Questions? Email us at{" "}
              <a href={`mailto:${company.email}`} className="text-primary underline">{company.email}</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
