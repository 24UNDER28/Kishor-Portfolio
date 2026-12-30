"use client";

import type { ReactNode } from "react";
import DesktopIcon from "./DesktopIcon";
import { desktopIcons } from "@/app/content/site";

export default function Desktop({
  onOpenIcon,
  children,
}: {
  onOpenIcon: (route: string) => void;
  children?: ReactNode;
}) {
  return (
    <div className="os-desktop">
      <div className="os-icons">
        {desktopIcons.map((ic) => (
          <DesktopIcon
            key={ic.id}
            glyph={ic.glyph}
            label={ic.label}
            onOpen={() => onOpenIcon(ic.route)}
          />
        ))}
      </div>
      {children}
    </div>
  );
}
