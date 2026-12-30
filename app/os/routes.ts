import type { OpenWindowPayload, WindowType } from "./types";

const TITLES: Record<WindowType, string> = {
  home: "Home",
  work: "Work",
  project: "Project",
  about: "About",
  services: "Services",
  journal: "Journal",
  article: "Article",
  contact: "Contact",
  design: "Design system",
  "404": "Not found",
};

function titleCase(slug: string): string {
  return slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

/** Map a URL pathname to the window it should open (null = plain desktop). */
export function routeToWindow(pathname: string): OpenWindowPayload | null {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/") return null;

  const work = clean.match(/^\/work\/([^/]+)$/);
  if (work) {
    const slug = work[1];
    return { type: "project", title: titleCase(slug), route: clean, slug };
  }
  if (clean === "/work") return { type: "work", title: TITLES.work, route: clean };

  const journal = clean.match(/^\/journal\/([^/]+)$/);
  if (journal) {
    const slug = journal[1];
    return { type: "article", title: titleCase(slug), route: clean, slug };
  }
  if (clean === "/journal")
    return { type: "journal", title: TITLES.journal, route: clean };

  const simple: Array<[string, WindowType]> = [
    ["/about", "about"],
    ["/services", "services"],
    ["/contact", "contact"],
    ["/design", "design"],
  ];
  for (const [path, type] of simple) {
    if (clean === path) return { type, title: TITLES[type], route: clean };
  }

  // Unknown route → 404 window
  return { type: "404", title: TITLES["404"], route: clean };
}

export function windowTitle(type: WindowType, slug?: string): string {
  if (type === "project" && slug) return titleCase(slug);
  if (type === "article" && slug) return titleCase(slug);
  return TITLES[type];
}
