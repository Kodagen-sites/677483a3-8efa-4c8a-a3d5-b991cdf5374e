/**
 * Marigold Paper Co — site configuration
 * manifest fingerprint: archetype=G(loop) style=S3-warm-artisan scene=V1/SC5
 * palette=burnt-sienna type=Fraunces+Inter header=pill-floating footer=FT1 card=CV8 cart=C1
 */

export const siteConfig = {
  industry: "ecommerce",
  archetype: "G",
  gRenderMode: "loop",
  headerVariant: "pill-floating",
  footerVariant: "FT1",
  cartVariant: "C1",
  loadingVariant: "L2",
  sceneVariant: "SC5",

  company: {
    name: "Marigold Paper Co",
    fullName: "Marigold Paper Co Ltd",
    description:
      "A Lagos stationery studio pressing wedding invitations and custom prints on cotton paper, one sheet at a time.",
    tagline: "Letterpress wedding stationery, made in Lagos",
    email: "hello@marigoldpaper.co",
    phone: "+234 809 442 1170",
    location: "Yaba, Lagos, Nigeria",
    address: "14B Herbert Macaulay Way, Yaba, Lagos",
    hours: "Studio visits Tue–Sat, 10am–5pm WAT",
    founded: "2016",
  },

  contact: {
    email: "hello@marigoldpaper.co",
    phone: "+234 809 442 1170",
    location: "Yaba, Lagos, Nigeria",
  },

  footer: {
    contactEmail: "hello@marigoldpaper.co",
    address: "14B Herbert Macaulay Way, Yaba, Lagos",
    note: "Hand-pressed in Lagos. Shipped worldwide.",
  },

  brand: {
    initial: "M",
    palette: {
      id: "burnt-sienna",
      name: "Burnt Sienna & Sand",
      bg: "#F5EDE3",
      surface: "#E5C9A8",
      accent: "#B3542D",
      contrast: "#3B2418",
    },
  },

  typography: {
    pair: "Fraunces + Inter",
    title: "Fraunces",
    body: "Inter",
  },

  seo: {
    siteUrl: "https://marigoldpaper.co",
    title: "Marigold Paper Co — Letterpress Wedding Stationery, Lagos",
    description:
      "Marigold Paper Co is a Lagos stationery studio. Letterpress wedding invitations, save the dates, day-of stationery and custom art prints on cotton paper.",
    locale: "en_NG",
    keywords: [
      "letterpress wedding invitations Lagos",
      "Nigerian wedding stationery",
      "custom art prints Lagos",
      "cotton paper invitations",
      "wax seal envelopes",
    ],
  },

  socials: {
    instagram: "https://instagram.com/marigoldpaper.co",
    pinterest: "https://pinterest.com/marigoldpaperco",
    whatsapp: "https://wa.me/2348094421170",
  } as Record<string, string>,

  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],

  hero: {
    eyebrow: "Lagos · Est. 2016",
    title: "Paper worth keeping",
    lead: "A small letterpress studio pressing wedding invitations and custom prints on thick cotton paper — deckled, debossed, sealed by hand.",
    ctaPrimary: { label: "Shop the suites", href: "/shop" },
    ctaSecondary: { label: "See the work", href: "/work" },
  },

  cta: {
    eyebrow: "Start your suite",
    title: "Tell us about the wedding",
    body: "Send us your date, your guest count and a scrap of what you love. We reply within two working days with paper options and a quote.",
    primary: { label: "Start a commission", href: "/contact" },
    secondary: { label: "Browse ready-to-order", href: "/shop" },
  },

  stats: [
    { value: 640, suffix: "+", label: "Suites pressed" },
    { value: 9, suffix: " yrs", label: "At the press" },
    { value: 100, suffix: "%", label: "Cotton paper" },
    { value: 21, suffix: " days", label: "Typical turnaround" },
  ],

  services: [
    {
      slug: "wedding-invitations",
      name: "Wedding Invitations",
      description:
        "Full letterpress suites — invitation, details card, vellum overlay, hand-torn envelope and wax seal, sized and pressed to your specification.",
      price: "from ₦18,000 per suite",
      duration: "4–6 weeks",
      includes: [
        "Two rounds of layout drafts",
        "Cotton paper and ink matching",
        "Deckle edging by hand",
        "Envelope addressing available",
      ],
    },
    {
      slug: "save-the-dates",
      name: "Save the Dates",
      description:
        "Small format cards that go out first and set the tone — single-colour press, thick stock, sand or cream ground.",
      price: "from ₦9,500 per card",
      duration: "2–3 weeks",
      includes: [
        "One layout draft",
        "Matched envelopes",
        "Optional adire-inspired pattern block",
        "Bulk pricing over 100",
      ],
    },
    {
      slug: "custom-prints",
      name: "Custom Art Prints",
      description:
        "Giclée and letterpress art prints pulled in short runs — commissioned pieces, gallery editions and gifts.",
      price: "from ₦14,000 per print",
      duration: "2–4 weeks",
      includes: [
        "Archival cotton rag stock",
        "Editions numbered by hand",
        "Framing referrals in Lagos",
        "Worldwide tube shipping",
      ],
    },
    {
      slug: "day-of-stationery",
      name: "Day-of Stationery",
      description:
        "Menus, place cards, table numbers, order of service and thank-you notes, all cut from the same paper as your invitations.",
      price: "from ₦2,400 per piece",
      duration: "3–4 weeks",
      includes: [
        "Guest name calligraphy",
        "Menu and programme layout",
        "Matching signage artwork",
        "Delivery to venue",
      ],
    },
  ],

  products: [
    {
      slug: "marigold-suite",
      name: "The Marigold Suite",
      price: "₦42,000",
      priceCents: 4200000,
      description:
        "Our house suite: invitation, details card, vellum overlay and burnt-sienna wax seal on 600gsm cotton.",
      category: "Invitation suites",
    },
    {
      slug: "harmattan-suite",
      name: "The Harmattan Suite",
      price: "₦36,500",
      priceCents: 3650000,
      description:
        "Quiet and minimal — blind deboss on sand-coloured stock, no ink, hand-torn on all four edges.",
      category: "Invitation suites",
    },
    {
      slug: "adire-save-the-date",
      name: "Adire Save the Date",
      price: "₦11,800",
      priceCents: 1180000,
      description:
        "A pattern block drawn from adire indigo resist work, re-cut in sienna and pressed on cream card.",
      category: "Save the dates",
    },
    {
      slug: "lagos-print",
      name: "Lagos Rooftops Print",
      price: "₦19,500",
      priceCents: 1950000,
      description:
        "Hand-pulled edition of 60, A2, archival cotton rag. Signed and numbered on the reverse.",
      category: "Art prints",
    },
    {
      slug: "wax-seal-set",
      name: "Wax Seal Kit",
      price: "₦16,400",
      priceCents: 1640000,
      description:
        "Brass monogram head, walnut handle, spoon and forty sienna sealing beads in a paper sleeve.",
      category: "Studio goods",
    },
    {
      slug: "place-card-set",
      name: "Place Card Set of 50",
      price: "₦13,200",
      priceCents: 1320000,
      description:
        "Blank folded place cards on 400gsm cotton, ready for calligraphy — or we can letter them for you.",
      category: "Day-of stationery",
    },
  ],

  work: [
    {
      slug: "showcase-1",
      title: "Ada & Tobi",
      meta: "Ikoyi · 180 guests",
      description:
        "A three-colour suite with a blind-debossed monogram and torn vellum band.",
    },
    {
      slug: "showcase-2",
      title: "The Sealed Set",
      meta: "Studio edition",
      description:
        "Hand-poured sienna seals on unbleached envelopes, addressed in walnut ink.",
    },
    {
      slug: "showcase-3",
      title: "Harmattan Table",
      meta: "Lekki · private dinner",
      description:
        "Menus, place cards and table numbers cut from one sheet run.",
    },
    {
      slug: "showcase-4",
      title: "Rooftops, Edition of 60",
      meta: "Art print commission",
      description:
        "A painted study of Yaba rooftops, reproduced as a signed giclée edition.",
    },
  ],

  process: [
    {
      step: "01",
      title: "Tell us the date",
      body: "You send the date, the guest count and anything you have already fallen for — a colour, a fabric, a photograph.",
    },
    {
      step: "02",
      title: "Paper and proof",
      body: "We pull paper samples, mix ink to match, and send two layout drafts for you to mark up.",
    },
    {
      step: "03",
      title: "On the press",
      body: "Each sheet goes through the platen press one at a time. Edges are torn, seals poured, overlays folded.",
    },
    {
      step: "04",
      title: "Sealed and sent",
      body: "We address, assemble and pack the suites in paper sleeves, then ship anywhere in the world.",
    },
  ],

  testimonials: [
    {
      quote:
        "Guests kept the invitation. Two years on, a friend still has ours framed in her hallway.",
      name: "Ada Nwosu",
      role: "Married in Ikoyi, 2024",
    },
    {
      quote:
        "They matched an ink to a scrap of my mother's wrapper. That is the level of care here.",
      name: "Temi Bakare",
      role: "Married in Lekki, 2023",
    },
    {
      quote:
        "I order our gallery print runs from Marigold now. Short runs, no drama, perfect registration.",
      name: "Chidi Okonjo",
      role: "Curator, Yaba",
    },
  ],

  faq: [
    {
      q: "How far ahead should we order?",
      a: "Three to four months before the wedding for a full suite. Save the dates can be turned around in two to three weeks if the date is tight.",
    },
    {
      q: "Do you ship outside Nigeria?",
      a: "Yes. Suites ship worldwide from Lagos in rigid paper sleeves, usually five to nine days in transit.",
    },
    {
      q: "Can you match a specific colour?",
      a: "We mix ink by hand, so bring a swatch, a photograph or a piece of fabric and we will get close enough that you cannot tell.",
    },
    {
      q: "What is the minimum order?",
      a: "Twenty-five suites for letterpress work. Art prints and studio goods have no minimum.",
    },
  ],

  scrollHero: {
    assetMode: "live-generate",
    renderMode: "loop",
    videoSlot: "scene-1",
  },

  motion: {
    style: "S3-warm-artisan",
    intensity: "restrained",
    grain: true,
    vignette: true,
  },
} as const;

export type SiteConfig = typeof siteConfig;
export default siteConfig;
