"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/lib/site-config";
import { NAV_LINKS } from "./nav-links";
import { useIsMobile, useScrollState } from "./hooks";

/**
 * Glass Plasma Capsule header — animated plasma border + backdrop blur.
 * Adapted from react-router-dom to Next.js 16 App Router.
 */
export default function HeaderGlassPlasma() {
  const scrolled = useScrollState(20);
  const isMobile = useIsMobile();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-4 md:top-5 inset-x-4 md:inset-x-0 z-40 flex justify-center pointer-events-none"
      >
        <div className="relative pointer-events-auto">
          {/* Animated plasma gradient border */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-[1.5px] rounded-full opacity-80"
            style={{
              background: `conic-gradient(from 0deg, #2E7F8C, #A8D9D0, #2E7F8C, #EAF7F5, #2E7F8C)`,
              filter: "blur(4px)",
            }}
          />
          {/* Glow halo */}
          <div
            className="absolute -inset-3 rounded-full opacity-30 pointer-events-none"
            style={{ background: `radial-gradient(ellipse at center, #2E7F8C 0%, transparent 60%)`, filter: "blur(20px)" }}
          />

          {/* Pill content */}
          <div
            className={`relative flex items-center gap-1 md:gap-2 rounded-full backdrop-blur-3xl transition-all duration-500 ${
              scrolled ? "bg-white/80 border border-white/40 shadow-sm" : "bg-white/60 border border-white/30"
            }`}
            style={{ padding: "6px 8px" }}
          >
            <Link
              href="/"
              className="px-3 md:px-4 py-2 font-display font-semibold tracking-tight text-sm md:text-base text-dark"
            >
              {siteConfig.company.name}
            </Link>

            {!isMobile && (
              <nav className="flex items-center gap-1 mx-2">
                {NAV_LINKS.slice(1).map((link) => {
                  const active = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`relative px-3 py-1.5 rounded-full text-xs font-body font-medium uppercase tracking-[0.1em] transition-colors ${
                        active ? "text-dark" : "text-dark/60 hover:text-dark"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="plasma-active"
                          className="absolute inset-0 rounded-full"
                          style={{ background: "rgba(46,127,140,0.12)", border: "1px solid rgba(46,127,140,0.2)" }}
                          transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        />
                      )}
                      <span className="relative">{link.label}</span>
                    </Link>
                  );
                })}
              </nav>
            )}

            {!isMobile ? (
              <Link
                href="/contact"
                className="relative px-5 py-2 rounded-full text-xs font-body font-semibold text-white transition-opacity hover:opacity-90"
                style={{ background: "linear-gradient(90deg, #2E7F8C, #0E3A47)" }}
              >
                Join Waitlist
              </Link>
            ) : (
              <button
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                className="w-9 h-9 rounded-full flex items-center justify-center text-dark hover:bg-black/5"
              >
                <Menu size={18} />
              </button>
            )}
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && <MobileOverlay onClose={() => setMenuOpen(false)} />}
      </AnimatePresence>
    </>
  );
}

function MobileOverlay({ onClose }: { onClose: () => void }) {
  const pathname = usePathname();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-bg md:hidden"
    >
      <div className="flex items-center justify-between p-6">
        <span className="font-display font-semibold text-dark text-lg">
          {siteConfig.company.name}
        </span>
        <button onClick={onClose} className="text-dark" aria-label="Close menu">
          <X size={22} />
        </button>
      </div>
      <ul className="flex flex-col gap-6 p-6">
        {NAV_LINKS.map((link, i) => (
          <motion.li
            key={link.href}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 + i * 0.05 }}
          >
            <Link
              href={link.href}
              onClick={onClose}
              className={`font-display text-3xl transition-colors ${
                pathname === link.href ? "text-primary" : "text-dark hover:text-primary"
              }`}
            >
              {link.label}
            </Link>
          </motion.li>
        ))}
        <motion.li initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Link
            href="/contact"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white"
            style={{ background: "linear-gradient(90deg, #2E7F8C, #0E3A47)" }}
          >
            Join Waitlist
          </Link>
        </motion.li>
      </ul>
    </motion.div>
  );
}
