import type { Metadata } from "next";
import DesktopShell from "@/app/DesktopShell";

export const metadata: Metadata = {
  title: "Design system — Kishor Shahi Thakuri",
  description: "Phosphor themes, type scale and retro controls.",
};

export default function DesignPage() {
  return (
    <>
      <DesktopShell />
      <div className="sr-only">
        <h1>Design system</h1>
        <p>
          Amber, green, blue and white phosphor themes; Press Start 2P and VT323
          type; retro window, button, input and tile components.
        </p>
      </div>
    </>
  );
}
