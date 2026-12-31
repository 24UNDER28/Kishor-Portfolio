"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, Check, Copy, Github, Instagram, Linkedin, Send, Twitter } from "lucide-react";
import { site, socials } from "@/lib/data";
import Magnetic from "./Magnetic";

const socialIcons: Record<string, typeof Github> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  "X (Twitter)": Twitter,
  Instagram,
};

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<number | null>(null);

  useEffect(() => () => {
    if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
  }, []);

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
    if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopied(false), 2200);
  }
  return (
    <div>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy email address ${site.email}`}
        className="group inline-flex items-center gap-4 rounded-full border border-white/20 bg-white/5 py-2 pl-6 pr-2 transition-colors hover:border-amber"
      >
        <span className="font-mono text-sm text-paper sm:text-base">{site.email}</span>
        <span className="relative grid size-10 place-items-center overflow-hidden rounded-full bg-paper text-night">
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
      <span aria-live="polite" className="block h-5 pt-2 text-sm text-muted-foreground">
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
    const body = encodeURIComponent(`Hi Kishor,\n\n${message}\n\n— ${name} (${email})`);
    setSent(true);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  }

  const inputCls =
    "mt-2 w-full border-b border-white/20 bg-transparent px-1 py-3.5 text-lg text-paper placeholder:text-paper/30 transition-colors focus:border-amber focus:outline-none [color-scheme:dark]";

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden border-t border-white/10 py-24 lg:py-36" aria-label="Contact">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 size-[36rem] -translate-x-1/2 rounded-full bg-cobalt/15 blur-[140px]" />

      <div className="relative mx-auto w-full max-w-[100rem] px-5 sm:px-8 lg:px-12">
        <p data-reveal className="type-data text-amber">05 — CONTACT</p>

        <h2 className="type-display-1 mt-8 text-paper">
          <span className="mask-line"><span data-line-inner>Let&rsquo;s build</span></span>
          <span className="mask-line">
            <span data-line-inner>
              <em className="type-serif-italic text-cobalt-bright">something</em>{" "}
              <span className="text-outline">loud.</span>
            </span>
          </span>
        </h2>

        <div className="mt-16 grid gap-16 lg:grid-cols-2">
          <div>
            <p data-reveal className="max-w-[52ch] leading-7 text-muted-foreground">
              Tell me what you&rsquo;re building and when it needs to ship. You&rsquo;ll get
              honest timelines and a fixed scope — no obligation, no sales script.
            </p>

            <div data-reveal className="mt-10">
              <p className="type-data mb-3 text-muted-foreground">COPY THE ADDRESS</p>
              <CopyEmail />
              <a
                href={`mailto:${site.email}`}
                className="group inline-flex items-center gap-1 text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-paper hover:underline"
              >
                Or open your mail app
                <ArrowUpRight size={14} aria-hidden className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <ul data-reveal className="mt-10 flex items-center gap-3" aria-label="Social profiles">
              {socials.map((s) => {
                const Icon = socialIcons[s.label] ?? ArrowUpRight;
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      {...(s.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                      aria-label={s.label}
                      className="grid size-12 place-items-center rounded-full border border-white/20 text-paper/80 transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white"
                    >
                      <Icon size={19} aria-hidden />
                    </a>
                  </li>
                );
              })}
            </ul>

            <p data-reveal className="type-data mt-10 text-muted-foreground">
              REPLIES WITHIN 1–2 BUSINESS DAYS · {site.location.toUpperCase()}
            </p>
          </div>

          <form data-reveal onSubmit={onSubmit} className="space-y-7" aria-describedby="form-note">
            <div className="grid gap-7 sm:grid-cols-2">
              <div>
                <label htmlFor="cf-name" className="type-data text-muted-foreground">YOUR NAME</label>
                <input id="cf-name" name="name" required autoComplete="name" placeholder="Jane Shrestha" className={inputCls} />
              </div>
              <div>
                <label htmlFor="cf-email" className="type-data text-muted-foreground">EMAIL</label>
                <input id="cf-email" name="email" type="email" required autoComplete="email" placeholder="jane@company.com" className={inputCls} />
              </div>
            </div>

            <div>
              <label htmlFor="cf-kind" className="type-data text-muted-foreground">WHAT DO YOU NEED?</label>
              <select id="cf-kind" name="kind" className={inputCls} defaultValue="Website">
                <option>Website</option>
                <option>Landing page</option>
                <option>Product UI / dashboard</option>
                <option>Something else</option>
              </select>
            </div>

            <div>
              <label htmlFor="cf-message" className="type-data text-muted-foreground">ABOUT THE PROJECT</label>
              <textarea
                id="cf-message"
                name="message"
                required
                rows={3}
                placeholder="What are you building, who is it for, and when does it launch?"
                className={`${inputCls} resize-y`}
              />
            </div>

            <div className="flex items-center gap-6">
              <Magnetic>
                <button
                  type="submit"
                  data-cursor="SEND"
                  className="inline-flex items-center gap-2 rounded-full bg-amber px-9 py-4 text-sm font-bold text-night transition-colors duration-300 hover:bg-paper"
                >
                  Send inquiry
                  <Send size={16} aria-hidden />
                </button>
              </Magnetic>
              <p id="form-note" role="status" className="max-w-[34ch] text-sm leading-6 text-muted-foreground">
                {sent
                  ? "Opening your mail app with everything filled in — just press send there."
                  : "Submitting opens your mail app, pre-filled. Nothing is stored on this site."}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
