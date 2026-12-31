import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of use for this website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of use"
      updated="[Last updated date — placeholder]"
      sections={[
        {
          heading: "Using this website",
          body: [
            "This website is provided for information about my services. You may browse it and share links to it.",
          ],
        },
        {
          heading: "Content and placeholders",
          body: [
            "Some case studies, prices, testimonials and contact details on this site are placeholders while final material is prepared. Nothing on this site is a guarantee of results.",
          ],
        },
        {
          heading: "Services",
          body: [
            "Any engagement is governed by a separate written proposal and agreement that sets out scope, fees and responsibilities. [Commercial terms — placeholder.]",
          ],
        },
        {
          heading: "Intellectual property",
          body: [
            "Text, layout and original illustrations on this site belong to Kishor Shahi. Client names and logos, where shown, belong to their owners. [Confirm usage permissions — placeholder.]",
          ],
        },
        {
          heading: "Limitation and governing law",
          body: [
            "The information here is general and not professional advice for a specific situation. [Governing law and liability wording — placeholder, to be reviewed by a qualified adviser.]",
          ],
        },
      ]}
    />
  );
}
