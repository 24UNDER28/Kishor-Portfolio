declare module "react-motion" {
  import type { ComponentType, ReactNode } from "react";

  export interface SpringStyle {
    [key: string]: number | SpringConfig;
  }
  export interface SpringConfig {
    stiffness: number;
    damping: number;
    precision?: number;
    val: number;
  }
  export function spring(val: number, config?: { stiffness?: number; damping?: number; precision?: number }): SpringConfig;
  export const presets: {
    noWobble: { stiffness: number; damping: number };
    gentle: { stiffness: number; damping: number };
    wobbly: { stiffness: number; damping: number };
    stiff: { stiffness: number; damping: number };
  };
  export const Motion: ComponentType<{
    defaultStyle?: Record<string, number>;
    style?: Record<string, number | SpringConfig>;
    children?: (style: Record<string, number>) => ReactNode;
    onRest?: () => void;
  }>;
  export const StaggeredMotion: ComponentType<{
    defaultStyles?: Array<Record<string, number>>;
    styles: Array<Record<string, number | SpringConfig>>;
    children?: (styles: Array<Record<string, number>>) => ReactNode;
  }>;
  const defaultExport: {
    Motion: typeof Motion;
    spring: typeof spring;
    presets: typeof presets;
  };
  export default defaultExport;
}
