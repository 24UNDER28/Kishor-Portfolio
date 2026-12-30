import type { Metadata } from "next";
import DesktopShell from "@/app/DesktopShell";
import { services } from "@/app/content/site";

export const metadata: Metadata = {
  title: "Services — Kishor Shahi Thakuri",
  description: "Brand identity, web design & build, and packaging.",
};

export default function ServicesPage() {
  return (
    <>
      <DesktopShell />
      <div className="sr-only">
        <h1>Services &amp; pricing</h1>
        <ul>
          {services.map((s) => (
            <li key={s.title}>
              {s.title} ({s.price}): {s.points.join(", ")}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
