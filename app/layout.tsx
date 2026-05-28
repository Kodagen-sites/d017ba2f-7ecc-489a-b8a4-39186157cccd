import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Work_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/headers/Header";
import Footer from "@/components/Footer";
import { FilmGrain, Vignette, ScrollProgress } from "@/components/motion";
import EditorBridge from "@/components/__kodagen/EditorBridge";

const instrumentSerif = Instrument_Serif({
  weight: ["400"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const workSans = Work_Sans({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-work-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "EchoSense — Hear Every Moment",
    template: "%s | EchoSense",
  },
  description:
    "EchoSense uses adaptive AI to help you hear every moment with clarity — designed for all ages, all environments, all lives.",
  keywords: ["hearing technology", "audio accessibility", "AI hearing aid", "EchoSense", "adaptive audio"],
  authors: [{ name: "EchoSense" }],
  creator: "EchoSense",
  metadataBase: new URL("https://echosense.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://echosense.app",
    siteName: "EchoSense",
    title: "EchoSense — Hear Every Moment",
    description:
      "Adaptive AI hearing technology designed for all ages. Join the waitlist for early access.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "EchoSense" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EchoSense — Hear Every Moment",
    description: "Adaptive AI hearing technology for all ages. Join the waitlist.",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0E3A47",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${workSans.variable}`}
      suppressHydrationWarning
    >
      <body className="font-body antialiased">
        <FilmGrain opacity={0.03} blendMode="overlay" />
        <Vignette color="#0E3A47" strength={0.55} />
        <ScrollProgress color="#2E7F8C" />
        <Header />
        <main>{children}</main>
        <Footer />
        <EditorBridge />
      </body>
    </html>
  );
}
