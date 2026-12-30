import type { Metadata } from "next";
import DesktopShell from "@/app/DesktopShell";
import { site } from "@/app/content/site";

export const metadata: Metadata = {
  title: "Contact — Kishor Shahi Thakuri",
  description: `Get in touch. ${site.availability}.`,
};

export default function ContactPage() {
  return (
    <>
      <DesktopShell />
      <div className="sr-only">
        <h1>Contact</h1>
        <p>
          {site.availability}. Email {site.email}.
        </p>
      </div>
    </>
  );
}
