export type ThemeName = "amber" | "green" | "blue" | "white";

export type WindowType =
  | "home"
  | "work"
  | "project"
  | "about"
  | "services"
  | "journal"
  | "article"
  | "contact"
  | "design"
  | "404";

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface OSWindowState {
  /** instance id, e.g. "home" or "project:last-light" */
  id: string;
  type: WindowType;
  title: string;
  route: string;
  slug?: string;
  rect: Rect;
  z: number;
  minimized: boolean;
  maximized: boolean;
  restore?: Rect;
}

export interface OpenWindowPayload {
  type: WindowType;
  title: string;
  route: string;
  slug?: string;
}
