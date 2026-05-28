/**
 * Generation manifest — EchoSense (2026-05-28)
 *   archetype: G              g_render_mode: scrub-cinematic
 *   style: S10 (Dreamy)      scene_variant: V3 (ocean cyan drift)
 *   motion_variant: M2        voice_family: V4 (Humane/Wellness)
 *   color_variant: ocean-mint swatches: #EAF7F5 #A8D9D0 #2E7F8C #0E3A47
 *   typography: instrument-worksans
 *   card_variant: CV4         hero_overlay: HO4       hero_text: H3
 *   hero_entrance: E2         header_variant: glass-plasma
 *   footer_variant: FT5       about_variant: AB1       contact_variant: CT3
 *   cta_variant: CTA4         stats_variant: null      testimonials_variant: null
 *   industry: hearing-tech / accessibility startup    industry_object: sound wave ripple
 */

export const siteConfig = {
  company: {
    name: "EchoSense",
    tagline: "Hear Every Moment",
    description:
      "AI-powered hearing enhancement designed for every age, every environment, and every moment of your life.",
    email: "hello@echosense.io",
    phone: "+1 (800) 324-6737",
    location: "San Francisco, CA",
  },

  brand: {
    primary: "#2E7F8C",
    accent: "#A8D9D0",
    bg: "#EAF7F5",
    dark: "#0E3A47",
  },

  typography: {
    display: "Instrument Serif",
    body: "Work Sans",
    mono: "JetBrains Mono",
  },

  seo: {
    siteUrl: "https://echosense.io",
    locale: "en_US",
    htmlLang: "en",
    defaultTitle: "EchoSense — Hear Every Moment",
    defaultDescription:
      "AI-powered hearing enhancement for every age and environment. EchoSense delivers crystal-clear sound clarity with 36-hour battery life. Join the waitlist.",
    defaultOgImage: "https://echosense.io/og-default.png",
    twitterHandle: "@echosenseio",
    noindexPaths: ["/admin", "/api", "/auth"],
    googleSiteVerification: "",
    structuredData: {
      businessType: "Organization",
      address: {
        streetAddress: "535 Mission St",
        addressLocality: "San Francisco",
        addressRegion: "CA",
        postalCode: "94105",
        addressCountry: "US",
      },
      hours: [],
      priceRange: "$$",
      geo: null,
      rating: null,
      starRating: null,
      amenities: [],
      cuisine: [],
    },
  },

  socials: {
    instagram: "https://instagram.com/echosenseio",
    twitter: "https://twitter.com/echosenseio",
    linkedin: "https://linkedin.com/company/echosense",
    youtube: "",
    tiktok: "",
    facebook: "",
    whatsapp: "",
  },

  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],

  // -- Hero --------------------------------------------------------
  hero: {
    h1: [
      { text: "Hear Every", accent: false },
      { text: "Moment", accent: true },
    ],
    eyebrow: "Now accepting early access",
    subheading:
      "AI-powered hearing enhancement engineered for clarity, designed for everyone.",
    cta: { label: "Join the Waitlist", href: "/contact" },
    ctaSecondary: { label: "Learn More", href: "#features" },
  },

  // -- Hero chapters for scrub-cinematic ---------------------------
  heroChapters: [
    {
      at: 0,
      eyebrow: "EchoSense — Early Access",
      headlineLines: ["Hear Every", "Moment"],
      subline: "AI-powered hearing enhancement for every age and every environment.",
      cta: { label: "Join the Waitlist", href: "/contact" },
    },
    {
      at: 0.22,
      eyebrow: "Technology",
      headlineLines: ["AI Noise", "Cancellation"],
      subline:
        "Isolate voices from background noise with unprecedented neural precision.",
      cta: null,
    },
    {
      at: 0.44,
      eyebrow: "Accessibility",
      headlineLines: ["Built For", "Every Age"],
      subline:
        "Intuitive controls designed for eight to eighty — no learning curve, just clarity.",
      cta: null,
    },
    {
      at: 0.66,
      eyebrow: "Endurance",
      headlineLines: ["36 Hours.", "Always On."],
      subline:
        "Extended battery with wireless charging keeps you hearing through the longest days.",
      cta: null,
    },
    {
      at: 0.85,
      eyebrow: "Early Access",
      headlineLines: ["Reserve Your", "Spot"],
      subline: "Join 12,000+ people waiting to hear better.",
      cta: { label: "Get Early Access", href: "/contact" },
    },
  ],

  // -- Features/Services -------------------------------------------
  servicesHeading: "Everything You Need to Hear Clearly",

  services: [
    {
      name: "AI Noise Cancellation",
      slug: "ai-noise-cancellation",
      description:
        "Intelligent neural algorithms isolate voices you want to hear, filtering background noise in restaurants, transport, and crowded environments with unprecedented precision.",
      highlights: ["Real-time processing", "8 environment modes", "Voice-first focus"],
    },
    {
      name: "Adaptive Soundscapes",
      slug: "adaptive-soundscapes",
      description:
        "Instantly transitions between environments — from hushed bedrooms to bustling streets — without manual adjustments. EchoSense learns your preferences over time.",
      highlights: ["Auto-detection", "Custom profiles", "Smooth transitions"],
    },
    {
      name: "Companion App",
      slug: "companion-app",
      description:
        "Fine-tune your hearing profile, track usage patterns, update firmware, and run a 5-minute hearing assessment, all from your smartphone.",
      highlights: ["iOS & Android", "Hearing assessment", "Firmware OTA"],
    },
    {
      name: "36-Hour Battery",
      slug: "extended-battery",
      description:
        "Up to 36 hours of continuous listening on a single charge. Wireless charging case adds 3 full charges. Never let a low battery interrupt an important moment.",
      highlights: ["36-hr battery", "Wireless charging", "Quick charge (15 min → 3 hr)"],
    },
    {
      name: "Accessibility First",
      slug: "accessibility-first",
      description:
        "Co-designed with occupational therapists and audiologists. One-button controls, large tactile indicators, and voice-guided setup make EchoSense effortless for every generation.",
      highlights: ["OT co-designed", "One-touch control", "Voice-guided setup"],
    },
    {
      name: "Medical-Grade Audio",
      slug: "medical-grade-audio",
      description:
        "Certified audio processing with sub-10ms latency and 24-bit high-resolution sound reproduction. Clinical-grade clarity without the clinical price tag or stigma.",
      highlights: ["Sub-10ms latency", "24-bit audio", "Clinically validated"],
    },
  ] as const,

  // -- Pricing tiers -----------------------------------------------
  pricing: {
    heading: "Simple, Honest Pricing",
    subheading: "Reserve at waitlist pricing before launch.",
    tiers: [
      {
        name: "Essential",
        price: "$299",
        priceNote: "One-time · Waitlist price",
        description: "Everything you need for clear, comfortable hearing every day.",
        features: [
          "Core AI noise cancellation",
          "4 environment modes",
          "Companion app (iOS & Android)",
          "36-hour battery",
          "Wireless charging case",
          "1-year warranty",
          "Standard audiologist support",
        ],
        cta: "Reserve Essential",
        highlighted: false,
      },
      {
        name: "Pro",
        price: "$449",
        priceNote: "One-time · Waitlist price",
        description: "The full EchoSense experience for those who want the absolute best.",
        features: [
          "Advanced AI suite (unlimited modes)",
          "Real-time voice isolation",
          "Personalized hearing profile AI",
          "Priority audiologist support",
          "Advanced analytics & insights",
          "Lifetime software updates",
          "2-year warranty",
        ],
        cta: "Reserve Pro",
        highlighted: true,
      },
    ],
  },

  // -- Why us ------------------------------------------------------
  whyUs: {
    heading: "Why EchoSense",
    items: [
      {
        title: "Beyond Hearing Aids",
        description:
          "No stigma, no fuss. EchoSense looks like everyday earbuds while delivering clinical-grade hearing enhancement.",
      },
      {
        title: "AI That Adapts",
        description:
          "Our neural network continuously learns your listening preferences, getting smarter with every use.",
      },
      {
        title: "Designed with Experts",
        description:
          "Built alongside audiologists and accessibility advocates to meet real human needs.",
      },
      {
        title: "Made for Life",
        description:
          "From morning commutes to dinner conversations, EchoSense adapts to every moment of your day.",
      },
    ],
  },

  // -- Process -----------------------------------------------------
  process: [
    {
      step: 1,
      title: "Reserve",
      description: "Join the waitlist at a locked-in launch price. No charge until shipping.",
    },
    {
      step: 2,
      title: "Configure",
      description: "Complete a 5-minute hearing profile assessment in the companion app.",
    },
    {
      step: 3,
      title: "Calibrate",
      description: "AI personalizes your sound profile to your unique hearing signature.",
    },
    {
      step: 4,
      title: "Hear Clearly",
      description: "Experience every moment — conversations, music, nature — with crystal clarity.",
    },
  ],

  // -- About -------------------------------------------------------
  aboutHeading: "Hearing is a Right, Not a Luxury",
  aboutStory:
    "EchoSense was founded by a team of audiologists, engineers, and accessibility advocates who believe that clear hearing belongs to everyone. Using advanced AI processing developed over five years of clinical research, we're building the hearing device that finally gets it right — no stigma, no complexity, no inaccessible price tag.",
  manifesto:
    "Every conversation matters. Every laugh deserves to be heard. Every morning birdsong is worth experiencing fully. EchoSense exists because we believe hearing is fundamental to human connection — and that technology should amplify life, not complicate it.",
  values: [
    {
      title: "Accessibility First",
      description: "We build for everyone, starting with those who need it most.",
    },
    {
      title: "Clinical Precision",
      description: "Every algorithm is validated by licensed audiologists.",
    },
    {
      title: "Human-Centered Design",
      description: "Technology disappears; hearing remains.",
    },
    {
      title: "Privacy by Default",
      description: "Your audio never leaves your device.",
    },
  ],

  // -- CTA block ---------------------------------------------------
  ctaBlock: {
    heading: "Be First to Hear",
    description:
      "Join 12,000+ people on the waitlist for the hearing device that finally gets it right.",
    cta: { label: "Reserve Your Spot", href: "/contact" },
    eyebrow: "Limited early access slots",
  },

  // -- Contact -----------------------------------------------------
  contact: {
    heading: "Get in Touch",
    subheading:
      "Reserve your EchoSense or ask us anything. We reply within one business day.",
    email: "hello@echosense.io",
    phone: "+1 (800) 324-6737",
    location: "San Francisco, CA",
  },

  // -- Mixed media (Archetype G) -----------------------------------
  mixedMedia: {
    skipSecondaryVideo: true,
    accentEyebrow: "The Science",
    accentLine: "Sound engineered at the neural level.",
  },

  // -- Scroll hero config ------------------------------------------
  scrollHero: {
    archetype: "G" as const,
    styleId: "S10",
    assetMode: "live-generate" as const,
    imageUrl: "",
    frameCount: 192,
    framePattern: "https://zykgxmubadvmlxpkqrzd.supabase.co/storage/v1/object/public/site-assets/d017ba2f-7ecc-489a-b8a4-39186157cccd/frames/scene-1/frame-{NNNN}.jpg",
    scrollDistance: 6,
  },

  // -- Header/footer -----------------------------------------------
  headerVariant: "glass-plasma" as const,

  footer: {
    variant: "FT5",
    ctaHeadline: "Be First to Hear",
    ctaSubtext: "Join the waitlist and lock in your launch price today.",
    ctaLabel: "Join the Waitlist",
    ctaHref: "/contact",
    contactEmail: "hello@echosense.io",
    address: "San Francisco, CA",
    brandStatement:
      "AI-powered hearing enhancement for every age and every moment.",
    footnotes: ["EchoSense is not a medical device. Consult an audiologist for hearing loss diagnosis."],
    columns: [
      {
        heading: "Product",
        links: [
          { label: "Features", href: "/features" },
          { label: "Pricing", href: "/#pricing" },
          { label: "How It Works", href: "/#process" },
        ],
      },
      {
        heading: "Company",
        links: [
          { label: "About", href: "/about" },
          { label: "Contact", href: "/contact" },
        ],
      },
      {
        heading: "Legal",
        links: [
          { label: "Privacy Policy", href: "/privacy" },
          { label: "Terms & Conditions", href: "/terms" },
        ],
      },
    ],
  },

  // -- Motion globals ----------------------------------------------
  motion: {
    scrollProgress: true,
    cursorFollower: false,
    intensity: "medium" as const,
  },

  // -- Rooms (N/A for this product) --------------------------------
  rooms: [] as const,
  locations: [] as const,
  gallery: [] as const,
  work: [] as const,
  stats: [] as const,
  features: [] as const,
  narrative: [] as const,
  trustBar: [
    "AI-Powered",
    "Clinically Validated",
    "36-Hr Battery",
    "All-Ages Design",
    "Privacy-First",
  ] as const,
} as const;

export type SiteConfig = typeof siteConfig;
