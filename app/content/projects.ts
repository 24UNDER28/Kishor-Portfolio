// Project (CMS-style) content. PLACEHOLDER — replace with real case studies later.

export interface GalleryItem {
  kind: "image" | "video";
  label: string;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  year: string;
  category: string;
  role: string;
  summary: string;
  tags: string[];
  /** placeholder palette used to draw a CSS "thumbnail" until real art exists */
  palette: [string, string];
  gallery: GalleryItem[];
}

export const projects: Project[] = [
  {
    slug: "last-light",
    title: "Last Light",
    client: "Farol",
    year: "2026",
    category: "Game launch kit",
    role: "Identity, key art, web",
    summary:
      "A launch kit for an indie game: logo, key art, storefront assets and a one-page site that boots like the game itself.",
    tags: ["Identity", "Key art", "Web"],
    palette: ["#ffb000", "#3a2400"],
    gallery: [
      { kind: "image", label: "Key art" },
      { kind: "video", label: "Trailer cut" },
      { kind: "image", label: "Storefront" },
    ],
  },
  {
    slug: "bolo",
    title: "Bolo",
    client: "Bolo Co.",
    year: "2025",
    category: "Brand identity",
    role: "Logo, type, guidelines",
    summary:
      "A wordmark and type system for a bakery group, built to survive everything from a paper bag to a phone screen.",
    tags: ["Logo", "Type", "Guidelines"],
    palette: ["#ff8a3d", "#2a1200"],
    gallery: [
      { kind: "image", label: "Wordmark" },
      { kind: "image", label: "Packaging" },
    ],
  },
  {
    slug: "rumo",
    title: "Rumo",
    client: "Rumo",
    year: "2025",
    category: "Web design & build",
    role: "Design, front-end",
    summary:
      "A product marketing site with a CMS the client can run without me. Fast, legible, quietly animated.",
    tags: ["Web", "CMS", "Motion"],
    palette: ["#7dd3fc", "#062033"],
    gallery: [
      { kind: "image", label: "Home" },
      { kind: "video", label: "Scroll demo" },
    ],
  },
  {
    slug: "recibo",
    title: "Recibo",
    client: "Recibo",
    year: "2024",
    category: "Product design",
    role: "UX, UI",
    summary:
      "Receipt-scanning app: onboarding, scan flow and a dashboard that makes spending feel less scary.",
    tags: ["UX", "UI", "Mobile"],
    palette: ["#86efac", "#06210f"],
    gallery: [
      { kind: "image", label: "Scan flow" },
      { kind: "image", label: "Dashboard" },
    ],
  },
  {
    slug: "kopje",
    title: "Kopje",
    client: "Kopje Coffee",
    year: "2024",
    category: "Packaging",
    role: "Label system, print",
    summary:
      "A coffee label system across six origins, designed for a short print run and a small team.",
    tags: ["Packaging", "Print"],
    palette: ["#d6a15c", "#241305"],
    gallery: [
      { kind: "image", label: "Labels" },
      { kind: "image", label: "Shelf" },
    ],
  },
  {
    slug: "vidro",
    title: "Vidro",
    client: "Vidro",
    year: "2024",
    category: "Art direction",
    role: "Direction, web",
    summary:
      "Art direction and a portfolio site for a glass studio. Light, refraction, and a lot of restraint.",
    tags: ["Art direction", "Web"],
    palette: ["#c4b5fd", "#1b1033"],
    gallery: [
      { kind: "image", label: "Series" },
      { kind: "video", label: "Process" },
    ],
  },
  {
    slug: "cais",
    title: "Cais",
    client: "Cais",
    year: "2023",
    category: "Brand identity",
    role: "Identity, signage",
    summary:
      "Identity and wayfinding for a waterfront market. Built to be read from a moving bike.",
    tags: ["Identity", "Signage"],
    palette: ["#fca5a5", "#2a0a0a"],
    gallery: [
      { kind: "image", label: "Signage" },
      { kind: "image", label: "Map" },
    ],
  },
  {
    slug: "corte",
    title: "Corte",
    client: "Corte",
    year: "2023",
    category: "Editorial",
    role: "Design, typesetting",
    summary:
      "A quarterly print journal. Grid, type scale and a cover system that changes every issue.",
    tags: ["Editorial", "Print"],
    palette: ["#fde047", "#2a2400"],
    gallery: [
      { kind: "image", label: "Covers" },
      { kind: "image", label: "Spread" },
    ],
  },
  {
    slug: "viga",
    title: "Viga",
    client: "Viga",
    year: "2023",
    category: "Web design & build",
    role: "Design, front-end",
    summary:
      "A studio site with a single continuous scroll and a projects index that stays out of the way.",
    tags: ["Web", "Motion"],
    palette: ["#67e8f9", "#04222a"],
    gallery: [
      { kind: "image", label: "Home" },
      { kind: "video", label: "Prototype" },
    ],
  },
  {
    slug: "dobra",
    title: "Dobra",
    client: "Dobra",
    year: "2022",
    category: "Product design",
    role: "UX, UI",
    summary:
      "A scheduling tool for small clinics. Fewer clicks, clearer days, no training required.",
    tags: ["UX", "UI", "SaaS"],
    palette: ["#a7f3d0", "#052018"],
    gallery: [
      { kind: "image", label: "Calendar" },
      { kind: "image", label: "Booking" },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
