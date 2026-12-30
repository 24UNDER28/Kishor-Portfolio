"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import type {
  OpenWindowPayload,
  OSWindowState,
  Rect,
  ThemeName,
  WindowType,
} from "./types";
import { sfx } from "./sfx";

export const TASKBAR_H = 40;

interface Viewport {
  w: number;
  h: number;
}

interface OSState {
  booted: boolean;
  theme: ThemeName;
  sound: boolean;
  viewport: Viewport;
  windows: OSWindowState[];
  focusedId: string | null;
  zTop: number;
}

type Action =
  | { type: "BOOT" }
  | { type: "SET_THEME"; theme: ThemeName }
  | { type: "SET_SOUND"; on: boolean }
  | { type: "SET_VIEWPORT"; vp: Viewport }
  | { type: "OPEN"; id: string; payload: OpenWindowPayload }
  | { type: "CLOSE"; id: string }
  | { type: "FOCUS"; id: string }
  | { type: "MINIMIZE"; id: string }
  | { type: "TOGGLE_MAX"; id: string }
  | { type: "MOVE"; id: string; x: number; y: number }
  | { type: "SHOW_DESKTOP" };

const BASE_SIZE: Record<WindowType, [number, number]> = {
  home: [540, 380],
  work: [780, 560],
  project: [740, 580],
  about: [700, 580],
  services: [700, 540],
  journal: [700, 560],
  article: [660, 580],
  contact: [580, 480],
  design: [740, 580],
  "404": [480, 320],
};

function computeRect(type: WindowType, index: number, vp: Viewport): Rect {
  const [bw, bh] = BASE_SIZE[type];
  const availH = Math.max(240, vp.h - TASKBAR_H);
  const w = Math.max(280, Math.min(bw, vp.w * 0.88));
  const h = Math.max(220, Math.min(bh, availH * 0.9));
  const offset = (index % 6) * 26;
  const x = Math.max(8, Math.round((vp.w - w) / 2) - 70 + offset);
  const y = Math.max(8, Math.round((availH - h) / 2) - 46 + offset);
  return { x, y, w, h };
}

const initialState: OSState = {
  booted: false,
  theme: "amber",
  sound: true,
  viewport: { w: 1280, h: 800 },
  windows: [],
  focusedId: null,
  zTop: 10,
};

function topWindow(windows: OSWindowState[], excludeId?: string): string | null {
  const candidates = windows.filter((w) => !w.minimized && w.id !== excludeId);
  if (candidates.length === 0) return null;
  return candidates.reduce((a, b) => (a.z >= b.z ? a : b)).id;
}

function reducer(state: OSState, action: Action): OSState {
  switch (action.type) {
    case "BOOT":
      return { ...state, booted: true };
    case "SET_THEME":
      return { ...state, theme: action.theme };
    case "SET_SOUND":
      return { ...state, sound: action.on };
    case "SET_VIEWPORT":
      return { ...state, viewport: action.vp };
    case "OPEN": {
      const { id, payload } = action;
      const existing = state.windows.find((w) => w.id === id);
      if (existing) {
        return {
          ...state,
          focusedId: id,
          zTop: state.zTop + 1,
          windows: state.windows.map((w) =>
            w.id === id
              ? { ...w, minimized: false, z: state.zTop }
              : w
          ),
        };
      }
      const rect = computeRect(payload.type, state.windows.length, state.viewport);
      const win: OSWindowState = {
        id,
        type: payload.type,
        title: payload.title,
        route: payload.route,
        slug: payload.slug,
        rect,
        z: state.zTop,
        minimized: false,
        maximized: false,
      };
      return {
        ...state,
        windows: [...state.windows, win],
        focusedId: id,
        zTop: state.zTop + 1,
      };
    }
    case "CLOSE": {
      const windows = state.windows.filter((w) => w.id !== action.id);
      const focusedId =
        state.focusedId === action.id ? topWindow(windows) : state.focusedId;
      return { ...state, windows, focusedId };
    }
    case "FOCUS":
      if (state.focusedId === action.id) return state;
      return {
        ...state,
        focusedId: action.id,
        zTop: state.zTop + 1,
        windows: state.windows.map((w) =>
          w.id === action.id ? { ...w, z: state.zTop, minimized: false } : w
        ),
      };
    case "MINIMIZE": {
      const windows = state.windows.map((w) =>
        w.id === action.id ? { ...w, minimized: true } : w
      );
      const focusedId =
        state.focusedId === action.id ? topWindow(windows) : state.focusedId;
      return { ...state, windows, focusedId };
    }
    case "TOGGLE_MAX": {
      const full: Rect = {
        x: 0,
        y: 0,
        w: state.viewport.w,
        h: Math.max(240, state.viewport.h - TASKBAR_H),
      };
      return {
        ...state,
        windows: state.windows.map((w) => {
          if (w.id !== action.id) return w;
          if (w.maximized && w.restore) {
            return { ...w, maximized: false, rect: w.restore, restore: undefined };
          }
          return { ...w, maximized: true, restore: w.rect, rect: full };
        }),
      };
    }
    case "MOVE":
      return {
        ...state,
        windows: state.windows.map((w) =>
          w.id === action.id
            ? { ...w, rect: { ...w.rect, x: action.x, y: action.y } }
            : w
        ),
      };
    case "SHOW_DESKTOP":
      return {
        ...state,
        focusedId: null,
        windows: state.windows.map((w) => ({ ...w, minimized: true })),
      };
    default:
      return state;
  }
}

interface OSActions {
  boot: () => void;
  setTheme: (t: ThemeName) => void;
  setSound: (on: boolean) => void;
  openWindow: (p: OpenWindowPayload) => void;
  closeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  toggleMaximize: (id: string) => void;
  moveWindow: (id: string, x: number, y: number) => void;
  showDesktop: () => void;
  setViewport: (w: number, h: number) => void;
}

const OSContext = createContext<(OSState & { actions: OSActions }) | null>(null);

export function OSProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    sfx.setEnabled(state.sound);
  }, [state.sound]);

  const actions = useMemo<OSActions>(
    () => ({
      boot: () => {
        sfx.powerOn();
        dispatch({ type: "BOOT" });
      },
      setTheme: (theme) => dispatch({ type: "SET_THEME", theme }),
      setSound: (on) => {
        sfx.setEnabled(on);
        if (on) sfx.click();
        dispatch({ type: "SET_SOUND", on });
      },
      openWindow: (payload) => {
        const id = payload.slug ? `${payload.type}:${payload.slug}` : payload.type;
        sfx.open();
        dispatch({ type: "OPEN", id, payload });
      },
      closeWindow: (id) => {
        sfx.close();
        dispatch({ type: "CLOSE", id });
      },
      focusWindow: (id) => dispatch({ type: "FOCUS", id }),
      minimizeWindow: (id) => {
        sfx.click();
        dispatch({ type: "MINIMIZE", id });
      },
      toggleMaximize: (id) => {
        sfx.click();
        dispatch({ type: "TOGGLE_MAX", id });
      },
      moveWindow: (id, x, y) => dispatch({ type: "MOVE", id, x, y }),
      showDesktop: () => {
        sfx.click();
        dispatch({ type: "SHOW_DESKTOP" });
      },
      setViewport: (w, h) => dispatch({ type: "SET_VIEWPORT", vp: { w, h } }),
    }),
    []
  );

  const value = useMemo(() => ({ ...state, actions }), [state, actions]);
  return <OSContext.Provider value={value}>{children}</OSContext.Provider>;
}

export function useOS() {
  const ctx = useContext(OSContext);
  if (!ctx) throw new Error("useOS must be used within OSProvider");
  return ctx;
}
