"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, Check, Copy, Github, Instagram, Linkedin, Send, Twitter } from "lucide-react";
import { site, socials } from "@/lib/data";

const socialIcons: Record<string, typeof Github> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  "X (Twitter)": Twitter,
  Instagram,
};

function CopyEmail() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = site.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  }

  return (
    <div>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy email address ${site.email}`}
        className="group inline-flex items-center gap-4 rounded-full border border-white/20 bg-white/5 py-2 pl-6 pr-2 text-left transition-colors hover:border-white/40"
      >
        <span className="font-mono text-sm text-white sm:text-base">{site.email}</span>
        <span className="relative grid size-10 place-items-center overflow-hidden rounded-full bg-white text-ink">
          <AnimatePresence mode="wait" initial={false}>
            <m.span
              key={copied ? "check" : "copy"}
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 32 }}
              className="grid place-items-center"
            >
              {copied ? <Check size={17} aria-hidden /> : <Copy size={17} aria-hidden />}
            </m.span>
          </AnimatePresence>
        </span>
      </button>
      <span aria-live="polite" className="block h-5 pt-2 text-sm text-white/60">
        {copied ? "Email address copied to clipboard." : ""}
      </span>
    </div>
  );
}

export default function Contact() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const kind = String(data.get("kind") ?? "Project");
    const message = String(data.get("message") ?? "").trim();
    const subject = encodeURIComponent(`${kind} inquiry — ${name}`);
    const body = encodeURIComponent(
      `Hi Kishor,\n\n${message}\n\n— ${name} (${email})`,
    );
    setSent(true);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  }

  const inputCls =
    "mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-[15px] text-white placeholder:text-white/35 transition-colors focus:border-white/50 focus:outline-none [color-scheme:dark]";

  return (
    <section id="contact" className="scroll-mt-24 pb-20 lg:pb-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div
          data-reveal
          className="grid gap-12 rounded-[2rem] bg-ink p-8 text-white sm:p-12 lg:grid-cols-2 lg:gap-16 lg:p-16"
        >
          <div>
            <h2 className="type-display-2 text-white">Have a project in mind?</h2>
            <p className="mt-5 max-w-[52ch] leading-7 text-white/70">
              Tell me what you are building and when it needs to ship. I reply with honest
              timelines and a fixed scope — no obligation, no sales script.
            </p>

            <div className="mt-9">
              <p className="type-data mb-3 text-white/50">Prefer email? Copy the address</p>
              <CopyEmail />
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-1 text-sm font-medium text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                Or open your mail app
                <ArrowUpRight size={14} aria-hidden />
              </a>
            </div>

            <ul className="mt-10 flex items-center gap-3" aria-label="Social profiles">
              {socials.map((s) => {
                const Icon = socialIcons[s.label] ?? ArrowUpRight;
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      {...(s.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                      aria-label={s.label}
                      className="grid size-11 place-items-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white"
                    >
                      <Icon size={18} aria-hidden />
                    </a>
                  </li>
                );
              })}
            </ul>

            <p className="type-data mt-10 text-white/45">
              Replies within 1–2 business days · {site.location}
            </p>
          </div>

          <form onSubmit={onSubmit} className="space-y-5" aria-describedby="form-note">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="cf-name" className="text-sm font-medium text-white/80">
                  Your name
                </label>
                <input id="cf-name" name="name" required autoComplete="name" placeholder="Jane Shrestha" className={inputCls} />
              </div>
              <div>
                <label htmlFor="cf-email" className="text-sm font-medium text-white/80">
                  Email
                </label>
                <input
                  id="cf-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="jane@company.com"
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label htmlFor="cf-kind" className="text-sm font-medium text-white/80">
                What do you need?
              </label>
              <select id="cf-kind" name="kind" className={inputCls} defaultValue="Website">
                <option>Website</option>
                <option>Landing page</option>
                <option>Product UI / dashboard</option>
                <option>Something else</option>
              </select>
            </div>

            <div>
              <label htmlFor="cf-message" className="text-sm font-medium text-white/80">
                About the project
              </label>
              <textarea
                id="cf-message"
                name="message"
                required
                rows={4}
                placeholder="What are you building, who is it for, and when does it need to launch?"
                className={`${inputCls} resize-y`}
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-cobalt py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-cobalt-deep sm:w-auto sm:px-9"
            >
              Send inquiry
              <Send size={16} aria-hidden />
            </button>

            <p id="form-note" role="status" className="text-sm leading-6 text-white/55">
              {sent
                ? "Opening your mail app with everything filled in — just press send there."
                : "Submitting opens your mail app with the message pre-filled. Nothing is stored on this site."}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
