import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a call or send an enquiry about growth marketing support.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="page-hero">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow mb-4">Contact</p>
          <h1 className="display-1">Let’s talk about growth.</h1>
          <p className="lead mt-6">
            Share a little context and I will reply with the most useful next step: an audit, a sprint or a
            short call.
          </p>
          <dl className="mt-10 flex flex-col gap-6 text-sm">
            <div>
              <dt className="eyebrow">Email</dt>
              <dd className="mt-2 text-foreground [overflow-wrap:anywhere]">{site.email}</dd>
            </div>
            <div>
              <dt className="eyebrow">Response time</dt>
              <dd className="mt-2 text-muted">Within two working days. [Confirm — placeholder]</dd>
            </div>
            <div>
              <dt className="eyebrow">Location</dt>
              <dd className="mt-2 text-muted">Kathmandu, Nepal — remote-first</dd>
            </div>
          </dl>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
