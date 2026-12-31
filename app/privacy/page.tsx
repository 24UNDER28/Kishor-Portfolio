import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How this website handles personal information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy policy"
      updated="[Last updated date — placeholder]"
      sections={[
        {
          heading: "Who we are",
          body: [
            "This website is operated by Kishor Shahi, Kathmandu, Nepal. [Full legal name and registered details — placeholder.]",
          ],
        },
        {
          heading: "What we collect",
          body: [
            "The contact form collects your name, email address, optional company name, your message and your consent. The form also records how long it took to complete, which is used only for spam protection.",
            "We do not use advertising trackers on this site. [Confirm against your analytics setup — placeholder.]",
          ],
        },
        {
          heading: "How we use it",
          body: [
            "We use form submissions only to reply to your enquiry. We do not sell personal information or add you to marketing lists without asking.",
          ],
        },
        {
          heading: "Retention and your rights",
          body: [
            "[Retention period and how long enquiries are kept — placeholder.]",
            "You can ask to see, correct or delete the information you have sent us by emailing [email — placeholder].",
          ],
        },
      ]}
    />
  );
}
