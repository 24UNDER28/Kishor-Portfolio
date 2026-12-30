/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH — edit your portfolio content here.
 *  Everything on the page (hero, work, capabilities, contact) reads from
 *  this file. Replace the placeholder projects/links with your real ones.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Kishor Shahi Thakuri",
  shortName: "Kishor",
  role: "Frontend & creative developer",
  location: "Kathmandu, Nepal",
  coordinates: "27.7172° N · 85.3240° E",
  elevation: "1,400 m",
  email: "hello@kishorthakuri.com", // TODO: replace with your real inbox
  availability: "Available for new projects",
  url: "https://kishor-portfolio.vercel.app", // TODO: your production domain
} as const;

export const nav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
] as const;

export const hero = {
  intro: "Kishor Shahi Thakuri — developer based in Kathmandu, working worldwide.",
  // Each line is masked and revealed once on load (GSAP). Keep lines short.
  lines: ["Websites that feel", "premium — and load", "in a blink."],
  sub: "I design and build fast, precise, quietly beautiful web experiences with Next.js, motion and obsessive attention to detail. No bloated templates. No generic card grids. Just craft you can feel in every scroll.",
  // Measured from the production build (see README "Performance, measured").
  // Numeric values so the hero counters can animate them.
  // Re-measure after builds (see README) and keep honest.
  stats: [
    { value: 257, suffix: " KB", label: "Initial JavaScript, gzipped" },
    { value: 0, suffix: "", label: "Stock photos or hero videos" },
    { value: 11, suffix: " KB", label: "CSS for the whole design system" },
    { value: 4, suffix: "", label: "Self-hosted font families" },
  ],
} as const;

export const marqueeItems = [
  "Performance-first websites",
  "Motion design",
  "Next.js & TypeScript",
  "Design systems",
  "Accessible by default",
  "SEO-ready builds",
] as const;

/** `visual` selects the generative SVG artwork in components/ProjectVisual.tsx */
export type ProjectVisualKind = "dashboard" | "commerce" | "trek" | "app";

export interface Project {
  title: string;
  client: string;
  year: string;
  outcome: string;
  metric: string;
  stack: string[];
  visual: ProjectVisualKind;
  href?: string; // TODO: add live/case-study URLs when ready
}

export const projects: Project[] = [
  {
    title: "Harborline Analytics",
    client: "SaaS dashboard",
    year: "2025",
    outcome:
      "A dense analytics product rebuilt as a calm, scannable workspace — live charts, instant filtering, and a design system the team still builds on.",
    metric: "LCP 0.8s · 98 Lighthouse",
    stack: ["Next.js", "TypeScript", "GSAP", "Tailwind"],
    visual: "dashboard",
  },
  {
    title: "Aurelle Studio",
    client: "E-commerce, fashion",
    year: "2025",
    outcome:
      "An editorial storefront where the product photography leads and the interface gets out of the way. Checkout rebuilt mobile-first.",
    metric: "+38% mobile conversion",
    stack: ["Next.js", "Framer Motion", "shadcn/ui"],
    visual: "commerce",
  },
  {
    title: "Himal Routes",
    client: "Trekking bookings",
    year: "2024",
    outcome:
      "Route planning and booking for treks across Nepal — interactive elevation profiles, offline-friendly pages that work on weak rural connections.",
    metric: "42 KB avg. page weight",
    stack: ["Next.js", "Lenis", "SVG", "PWA-ready"],
    visual: "trek",
  },
  {
    title: "Pulse Finance",
    client: "Fintech app",
    year: "2024",
    outcome:
      "A personal-finance app with spring-physics micro-interactions and bank-grade clarity. Every state — empty, loading, error — designed, not defaulted.",
    metric: "4.9★ store rating",
    stack: ["React", "Framer Motion", "TypeScript"],
    visual: "app",
  },
];

export const about = {
  heading: "Craft over noise.",
  statement:
    "I build websites the way films are made — storyboard first, then choreography, then code. Every scroll should feel directed: typeshapes moving with intent, images breathing at their own depth, nothing animated just because it can be.",
  paragraphs: [
    "Most portfolio templates look identical because they are. Mine are built the opposite way: a small brand system, honest copy, and motion that is choreographed once — on load — instead of sprinkled everywhere.",
    "I work with founders, studios and teams who care how their product feels. That means tight budgets for JavaScript, fonts that load instantly, layouts that hold up on a five-year-old Android in Dharan as well as on a Retina MacBook in Berlin.",
    "Based in Kathmandu (UTC+5:45), collaborating across time zones — async by default, with calls when they actually help.",
  ],
} as const;

export const principles = [
  {
    title: "Performance is a design decision",
    body: "Speed shapes everything upstream — budgets, fonts, imagery, code splitting. If it doesn't earn its bytes, it doesn't ship.",
  },
  {
    title: "Motion with purpose",
    body: "Animation explains, confirms and guides. One orchestrated entrance beats twenty scattered effects. Reduced motion is respected, always.",
  },
  {
    title: "Accessible by default",
    body: "Semantic structure, visible focus, real contrast, keyboard paths that work. Accessibility is not a plugin you bolt on at the end.",
  },
  {
    title: "Measure, then polish",
    body: "Every build ships with a budget and a check: Lighthouse, bundle size, real-device scroll. Premium means verified, not vibes.",
  },
] as const;

export const capabilities = [
  {
    group: "Frontend",
    items: ["Next.js 16 (App Router)", "React 19", "TypeScript", "Tailwind CSS v4", "shadcn/ui"],
  },
  {
    group: "Motion & interaction",
    items: ["GSAP + ScrollTrigger", "Framer Motion", "Lenis smooth scroll", "CSS transitions tuned per-use"],
  },
  {
    group: "Performance",
    items: ["Core Web Vitals budgets", "Self-hosted fonts", "Zero heavy hero media", "Code-splitting & lazy islands"],
  },
  {
    group: "Tooling & workflow",
    items: ["21st Dev components", "Graphify codebase graph", "Omniroute", "Agent Skills", "Vercel deploys"],
  },
] as const;

export const processSteps = [
  {
    title: "Listen & define",
    body: "A short conversation, the audience, the one job this site must do. We agree the goal and the constraints before touching pixels.",
  },
  {
    title: "Design the system",
    body: "Colour, type, spacing and motion tokens first — a small brand system that keeps every screen consistent by construction.",
  },
  {
    title: "Build & animate",
    body: "Server-rendered, responsive from day one. Choreography is added once the structure is proven, never as decoration afterthought.",
  },
  {
    title: "Ship & measure",
    body: "Budget checks, accessibility pass, real-device testing. Then deploy, and watch the numbers that actually matter to visitors.",
  },
] as const;

export const testimonial = {
  quote:
    "Kishor rebuilt our site and the difference was immediate — clients mention how fast and polished it feels before they even see the work. It simply feels like a different class of website.",
  name: "Client name", // TODO: real name & company
  role: "Founder, company name",
} as const;

export const socials = [
  // TODO: replace "#" placeholders with your real profile URLs.
  { label: "GitHub", href: "https://github.com/24UNDER28" },
  { label: "LinkedIn", href: "#" },
  { label: "X (Twitter)", href: "#" },
  { label: "Instagram", href: "#" },
] as const;
