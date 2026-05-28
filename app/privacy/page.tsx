import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "EchoSense Privacy Policy — how we collect, use, and protect your data.",
  robots: { index: false },
};

const EFFECTIVE_DATE = "May 28, 2026";

export default function PrivacyPage() {
  const { company } = siteConfig;

  return (
    <div className="pt-24 section-pad px-5 md:px-10" style={{ background: "#EAF7F5" }}>
      <div className="mx-auto max-w-3xl">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary mb-3">Legal</p>
        <h1 className="font-display text-4xl md:text-5xl text-dark font-light mb-3">Privacy Policy</h1>
        <p className="font-mono text-[10px] text-dark/40 mb-12">Effective {EFFECTIVE_DATE}</p>

        <div className="prose prose-sm max-w-none text-dark/70 space-y-8 leading-relaxed">
          <section>
            <h2 className="font-display text-2xl text-dark font-normal mb-3">1. Introduction</h2>
            <p>
              {company.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) is committed to protecting your personal information and your right to privacy. This Privacy Policy describes how we collect, use, disclose, and safeguard your information when you visit our website or use our products.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-dark font-normal mb-3">2. Information We Collect</h2>
            <p>We may collect the following categories of personal information:</p>
            <ul className="list-disc pl-5 space-y-1 mt-3">
              <li>Contact information (name, email address, phone number)</li>
              <li>Device and usage data (browser type, IP address, pages visited)</li>
              <li>Hearing profile data (if you use our companion app — stored on-device only)</li>
              <li>Communications you send us (support requests, waitlist submissions)</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl text-dark font-normal mb-3">3. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc pl-5 space-y-1 mt-3">
              <li>Process your waitlist registration and send updates</li>
              <li>Respond to your inquiries</li>
              <li>Improve our website and services</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl text-dark font-normal mb-3">4. Audio Data & Privacy by Default</h2>
            <p>
              {company.name} is built on a privacy-by-default principle. <strong>Audio processed by EchoSense hardware and software never leaves your device.</strong> We do not transmit, store, or sell your audio data.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-dark font-normal mb-3">5. Sharing Your Information</h2>
            <p>
              We do not sell your personal information. We may share information with trusted service providers who assist in operating our website, subject to strict confidentiality obligations.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-dark font-normal mb-3">6. Your Rights</h2>
            <p>Depending on your location, you may have the right to access, correct, delete, or restrict processing of your personal data. Contact us at <a href={`mailto:${company.email}`} className="text-primary underline">{company.email}</a> to exercise these rights.</p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-dark font-normal mb-3">7. Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, please contact us at{" "}
              <a href={`mailto:${company.email}`} className="text-primary underline">{company.email}</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
