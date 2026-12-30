"use client";

import { useEffect, type ReactNode } from "react";
import { LazyMotion, domAnimation } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";

/**
 * The motion engine room — mounted once in the root layout.
 *
 * Division of labour (each library only where it is strongest):
 *  · Lenis            — buttery wheel scrolling, synced to GSAP's ticker.
 *  · GSAP core        — the one orchestrated hero entrance on load.
 *  · GSAP ScrollTrigger — below-fold reveals/parallax, imported lazily
 *    after first paint so it never blocks the hero (featherweight goal).
 *  · Framer Motion    — component springs only (menu, magnetic buttons,
 *    copy feedback) via LazyMotion + domAnimation to keep the bundle lean.
 *
 * `react-motion` is deliberately NOT imported: its peer range (React ≤16)
 * conflicts with React 19, and Framer Motion covers the same physics.
 * Ponytail/Omniroute/21st Dev/Graphify are build-time tools — see README.
 *
 * If the visitor prefers reduced motion, we ship none of this behaviour:
 * native scroll, content in its final state, no transforms.
 */
export default function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      anchors: { offset: -88 },
    });

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // One orchestrated entrance: masked hero lines + supporting elements.
    const hero = gsap.timeline({ defaults: { ease: "expo.out" } });
    hero
      .from("[data-hero-line-inner]", {
        yPercent: 115,
        duration: 1.05,
        stagger: 0.09,
        delay: 0.08,
      })
      .from(
        "[data-hero-fade]",
        {
          y: 22,
          autoAlpha: 0,
          duration: 0.85,
          stagger: 0.08,
          immediateRender: true,
        },
        "-=0.65",
      );

    let cancelled = false;
    let cleanupScroll: (() => void) | undefined;

    // ScrollTrigger is deferred — it only animates what is below the fold.
    import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const onScroll = () => ScrollTrigger.update();
      lenis.on("scroll", onScroll);

      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 28,
            autoAlpha: 0,
            duration: 0.9,
            ease: "expo.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
          gsap.from(group.children, {
            y: 24,
            autoAlpha: 0,
            duration: 0.8,
            ease: "expo.out",
            stagger: 0.08,
            scrollTrigger: { trigger: group, start: "top 86%", once: true },
          });
        });

        // Gentle parallax — capped small so it reads as depth, not gimmick.
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const amount = Number(el.dataset.parallax || 10);
          gsap.fromTo(
            el,
            { yPercent: -amount / 2 },
            {
              yPercent: amount / 2,
              ease: "none",
              scrollTrigger: {
                trigger: el.parentElement ?? el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            },
          );
        });

        ScrollTrigger.refresh();
      });

      cleanupScroll = () => {
        ctx.revert();
        lenis.off("scroll", onScroll);
      };
    });

    return () => {
      cancelled = true;
      cleanupScroll?.();
      gsap.ticker.remove(tick);
      hero.kill();
      lenis.destroy();
    };
  }, []);

  return (
    <LazyMotion features={domAnimation}>{children}</LazyMotion>
  );
}
