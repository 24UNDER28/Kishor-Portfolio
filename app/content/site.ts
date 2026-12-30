// Site-wide content. PLACEHOLDER values — replace with Kishor's real content later.

export const site = {
  owner: "Kishor Shahi Thakuri",
  role: "Designer & creative developer",
  location: "Kathmandu, Nepal",
  tagline:
    "Identities, packaging and websites for brands that want to be remembered.",
  availability: "Booking from March",
  now: "Now: launch kit for Last Light, a game by Farol",
  email: "hello@example.com",
  cv: "CV — Kishor Shahi Thakuri (placeholder). Replace with a real PDF later.",
  social: [
    { label: "GitHub", href: "https://github.com/" },
    { label: "Dribbble", href: "https://dribbble.com/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
    { label: "X", href: "https://x.com/" },
  ],
};

// Desktop icons shown on the home screen.
export interface DesktopIconDef {
  id: string;
  label: string;
  route: string;
  glyph: string; // pixel glyph (emoji/char) used as the icon
}

export const desktopIcons: DesktopIconDef[] = [
  { id: "work", label: "Work", route: "/work", glyph: "🗀" },
  { id: "about", label: "About", route: "/about", glyph: "👤" },
  { id: "services", label: "Services", route: "/services", glyph: "⚙" },
  { id: "journal", label: "Journal", route: "/journal", glyph: "📰" },
  { id: "contact", label: "Contact", route: "/contact", glyph: "✉" },
  { id: "design", label: "Design", route: "/design", glyph: "🎨" },
  { id: "cv", label: "CV.txt", route: "/about", glyph: "📄" },
];

export const services = [
  {
    title: "Brand identity",
    price: "from $2.4k",
    points: ["Logo & wordmark", "Type & colour system", "Brand guidelines"],
  },
  {
    title: "Web design & build",
    price: "from $3.8k",
    points: ["Art direction", "Responsive build", "CMS & handoff"],
  },
  {
    title: "Packaging",
    price: "from $1.9k",
    points: ["Structure & dielines", "Label artwork", "Print-ready files"],
  },
];

export const timeline = [
  { year: "2024 — now", title: "Independent designer & developer", place: "Kathmandu" },
  { year: "2021 — 2024", title: "Design lead", place: "Studio Farol" },
  { year: "2018 — 2021", title: "Product designer", place: "Northwind" },
  { year: "2014 — 2018", title: "B.A. Visual Communication", place: "Kathmandu University" },
];

export const clients = [
  "Farol",
  "Northwind",
  "Kopje",
  "Vidro",
  "Cais",
  "Dobra",
  "Viga",
  "Recibo",
];

export const testimonials = [
  {
    quote:
      "Turned a vague brief into a system we still use every day. Fast, exact, no drama.",
    name: "A. Mentor",
    role: "Founder, Farol",
  },
  {
    quote:
      "The only designer who asked about print before pixels. Our packaging finally feels like us.",
    name: "L. Ortiz",
    role: "Brand lead, Kopje",
  },
  {
    quote: "Shipped a site our tiny team can actually maintain. Rare.",
    name: "S. Rana",
    role: "Product, Northwind",
  },
];

export const faq = [
  {
    q: "What's your process?",
    a: "A short brief on one page, a fixed scope, two rounds of refinement, then production files and a build.",
  },
  {
    q: "Do you work with developers?",
    a: "Yes — I build the front-end myself, or hand off annotated specs and components.",
  },
  {
    q: "How long does a project take?",
    a: "Identity 3–5 weeks, a marketing site 4–8 weeks, packaging 2–4 weeks depending on print.",
  },
  {
    q: "Are you available?",
    a: site.availability + " — send a note via the Contact window.",
  },
];
