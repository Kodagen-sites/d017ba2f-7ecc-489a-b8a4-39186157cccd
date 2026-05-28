"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { FadeUp } from "@/components/motion";
import { siteConfig } from "@/lib/site-config";

export default function ContactPage() {
  const { contact, company } = siteConfig;
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formData, setFormData] = useState({ name: "", email: "", tier: "Essential", message: "" });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    await new Promise((r) => setTimeout(r, 1000));
    setStatus("success");
  }

  return (
    <div className="pt-24">
      {/* Header — CT3 Type-Only No-Map */}
      <section
        className="section-pad px-5 md:px-10"
        style={{ background: "#0E3A47" }}
        data-kodagen-section="contact-header"
      >
        <div className="mx-auto max-w-5xl">
          <FadeUp>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent/60 mb-4">
              Early Access
            </p>
            <h1
              className="font-display font-light text-white tracking-tight"
              style={{ fontSize: "clamp(2.75rem, 7vw, 5rem)", lineHeight: 1.05 }}
            >
              {contact.heading}
            </h1>
            <p className="mt-5 text-white/55 text-base md:text-lg max-w-xl leading-relaxed">
              {contact.subheading}
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Form */}
      <section
        className="section-pad px-5 md:px-10"
        style={{ background: "#EAF7F5" }}
        data-kodagen-section="contact-form"
      >
        <div className="mx-auto max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact info */}
          <FadeUp>
            <div className="space-y-10">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary mb-5">
                  Contact
                </p>
                <ul className="space-y-4">
                  {[
                    { label: "Email", value: contact.email },
                    { label: "Phone", value: contact.phone },
                    { label: "Location", value: contact.location },
                  ].map(({ label, value }) => (
                    <li key={label} className="flex flex-col gap-0.5">
                      <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-dark/35">
                        {label}
                      </span>
                      <span className="text-dark/80 text-sm">{value}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="rounded-2xl p-6"
                style={{
                  background: "rgba(46,127,140,0.06)",
                  border: "1px solid rgba(46,127,140,0.15)",
                }}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary mb-3">
                  Waitlist Status
                </p>
                <p className="font-display text-3xl text-dark font-light mb-2">12,000+</p>
                <p className="text-dark/50 text-xs">People ahead of you on the list. Join now to secure your early-access price.</p>
              </div>
            </div>
          </FadeUp>

          {/* Form */}
          <FadeUp delay={0.15}>
            {status === "success" ? (
              <div className="flex flex-col items-start justify-center h-full py-12">
                <div className="h-12 w-12 rounded-full flex items-center justify-center mb-6" style={{ background: "rgba(46,127,140,0.12)" }}>
                  <svg className="h-6 w-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h2 className="font-display text-3xl text-dark font-light mb-3">You&rsquo;re on the list.</h2>
                <p className="text-dark/55 text-sm leading-relaxed max-w-sm">
                  We&rsquo;ll send your confirmation to <strong className="text-dark">{formData.email}</strong>. Watch for your early-access invite — it&rsquo;s worth the wait.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block font-mono text-[9px] uppercase tracking-[0.22em] text-dark/40 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                    className="w-full rounded-xl px-4 py-3 text-sm text-dark bg-white border border-dark/10 focus:outline-none focus:border-primary transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[9px] uppercase tracking-[0.22em] text-dark/40 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                    className="w-full rounded-xl px-4 py-3 text-sm text-dark bg-white border border-dark/10 focus:outline-none focus:border-primary transition-colors"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[9px] uppercase tracking-[0.22em] text-dark/40 mb-1.5">
                    Interested In
                  </label>
                  <select
                    value={formData.tier}
                    onChange={(e) => setFormData((p) => ({ ...p, tier: e.target.value }))}
                    className="w-full rounded-xl px-4 py-3 text-sm text-dark bg-white border border-dark/10 focus:outline-none focus:border-primary transition-colors"
                  >
                    <option value="Essential">Essential — $299</option>
                    <option value="Pro">Pro — $449</option>
                    <option value="Not sure">Not sure yet</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[9px] uppercase tracking-[0.22em] text-dark/40 mb-1.5">
                    Message (optional)
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                    className="w-full rounded-xl px-4 py-3 text-sm text-dark bg-white border border-dark/10 focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="Tell us about your hearing needs or ask us anything..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full rounded-full py-3.5 text-sm font-semibold transition-opacity hover:opacity-85 disabled:opacity-50"
                  style={{ background: "#0E3A47", color: "#ffffff" }}
                >
                  {status === "submitting" ? "Reserving your spot…" : "Reserve My Spot →"}
                </button>

                <p className="text-center text-[10px] text-dark/35 leading-relaxed">
                  No charge until shipping. Cancel anytime. We&rsquo;ll never share your data.
                </p>
              </form>
            )}
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
