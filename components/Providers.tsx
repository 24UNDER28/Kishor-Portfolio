"use client";

import { useEffect, type ReactNode } from "react";
import { LazyMotion, domAnimation } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";

/**
 * The experience engine room — mounted once in the root layout.
 *
 * Animation systems, each where it is strongest:
 *  · Preloader counter + curtain (GSAP core) → cues the hero timeline.
 *  · Lenis — smooth scroll, single rAF shared with GSAP's ticker.
 *  · GSAP hero timeline — masked line reveals with rotation.
 *  · GSAP ScrollTrigger (lazy-imported after first paint) — pinned
 *    horizontal work gallery with containerAnimation parallax, velocity-
 *    reactive marquee, word-fill scrub, stacking cards, counters,
 *    drifting display type, parallax layers, scroll progress.
 *  · Framer Motion — component springs (cursor, menu, accordion,
 *    magnetic CTAs) via LazyMotion + domAnimation.
 *  · react-motion — mount-once spring ornaments in the hero
 *    (components/SpringOrbs.tsx; its prop-update lifecycle was removed
 *    in React 19, so continuous springs live in Framer Motion).
 *
 * prefers-reduced-motion: none of this runs — native scroll, static page,
 * preloader/cursor hidden by CSS, gallery falls back to a vertical stack.
 */
export default function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, anchors: { offset: -80 } });
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    lenis.stop(); // released when the preloader curtain lifts

    /* ─── Hero entrance (paused until the preloader finishes) ─── */
    const heroTl = gsap
      .timeline({ paused: true, defaults: { ease: "expo.out" } })
      .from("[data-hero-line-inner]", {
        yPercent: 118,
        rotation: 4,
        transformOrigin: "0% 100%",
        duration: 1.15,
        stagger: 0.11,
      })
      .from(
        "[data-hero-fade]",
        { y: 30, autoAlpha: 0, duration: 0.9, stagger: 0.09, immediateRender: true },
        "-=0.7",
      );

    /* ─── Preloader: counter → curtain → hero ─── */
    const counter = { v: 0 };
    const counterEl = document.querySelector<HTMLElement>("[data-pre-count]");
    const preTl = gsap.timeline({
      defaults: { ease: "power2.inOut" },
      onComplete: () => lenis.start(),
    });
    preTl
      .to(counter, {
        v: 100,
        duration: 1.05,
        onUpdate: () => {
          if (counterEl) counterEl.textContent = String(Math.round(counter.v)).padStart(3, "0");
        },
      })
      .to("[data-pre-bar]", { scaleX: 1, duration: 1.05, ease: "power2.inOut" }, 0)
      .to("[data-pre-inner]", { yPercent: -25, autoAlpha: 0, duration: 0.35, ease: "power2.in" }, "+=0.1")
      .call(() => heroTl.play(), undefined, "-=0.05")
      .to("[data-preloader]", { yPercent: -100, duration: 0.85, ease: "expo.inOut" }, "<")
      .set("[data-preloader]", { display: "none" });

    let cancelled = false;
    let cleanupScroll: (() => void) | undefined;
    const cleanups: Array<() => void> = [];

    /* ─── ScrollTrigger choreography (deferred chunk) ─── */
    import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const onScroll = () => ScrollTrigger.update();
      lenis.on("scroll", onScroll);

      const ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        /* Generic reveals */
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 44,
            autoAlpha: 0,
            duration: 1,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
          gsap.from(group.children, {
            y: 36,
            autoAlpha: 0,
            duration: 0.9,
            ease: "expo.out",
            stagger: 0.09,
            scrollTrigger: { trigger: group, start: "top 86%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-line-inner]").forEach((el) => {
          gsap.from(el, {
            yPercent: 118,
            rotation: 3,
            transformOrigin: "0% 100%",
            duration: 1.1,
            ease: "expo.out",
            scrollTrigger: { trigger: el.parentElement, start: "top 88%", once: true },
          });
        });

        /* Display-type drift */
        gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
          const amt = Number(el.dataset.drift || -6);
          gsap.fromTo(
            el,
            { xPercent: -amt / 2 },
            {
              xPercent: amt / 2,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        /* Parallax layers */
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const amt = Number(el.dataset.parallax || 10);
          gsap.fromTo(
            el,
            { yPercent: -amt / 2 },
            {
              yPercent: amt / 2,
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

        /* Animated counters */
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const target = Number(el.dataset.count || 0);
          const obj = { v: 0 };
          gsap.to(obj, {
            v: target,
            duration: 1.6,
            ease: "power3.out",
            onUpdate: () => {
              el.textContent = String(Math.round(obj.v));
            },
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          });
        });

        /* Word-fill scrub (About statement) */
        gsap.utils.toArray<HTMLElement>("[data-word-fill]").forEach((el) => {
          gsap.fromTo(
            el.querySelectorAll(".wfill"),
            { opacity: 0.13 },
            {
              opacity: 1,
              stagger: 0.06,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 42%", scrub: true },
            },
          );
        });

        /* Stacking principle cards: previous card scales away */
        const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
        cards.forEach((card, i) => {
          if (i === cards.length - 1) return;
          gsap.to(card, {
            scale: 0.93,
            opacity: 0.65,
            transformOrigin: "center top",
            ease: "none",
            scrollTrigger: {
              trigger: cards[i + 1],
              start: "top bottom",
              end: "top top+=160",
              scrub: true,
            },
          });
        });

        /* Process timeline draw */
        gsap.utils.toArray<HTMLElement>("[data-draw-line]").forEach((el) => {
          gsap.fromTo(
            el,
            { scaleX: 0 },
            {
              scaleX: 1,
              transformOrigin: "0% 50%",
              ease: "none",
              scrollTrigger: { trigger: el.parentElement, start: "top 72%", end: "bottom 55%", scrub: true },
            },
          );
        });

        /* Footer name crawl */
        gsap.utils.toArray<HTMLElement>("[data-footer-name]").forEach((el) => {
          gsap.fromTo(
            el,
            { xPercent: 2 },
            {
              xPercent: -8,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        /* Velocity-reactive marquee */
        const track = document.querySelector<HTMLElement>("[data-marquee-track]");
        if (track) {
          const loop = gsap.to(track, { xPercent: -50, repeat: -1, ease: "none", duration: 24 });
          const decay = () => {
            const ts = loop.timeScale();
            if (ts > 1) loop.timeScale(Math.max(1, ts * 0.982));
          };
          gsap.ticker.add(decay);
          cleanups.push(() => {
            gsap.ticker.remove(decay);
            loop.kill();
          });
          ScrollTrigger.create({
            onUpdate: (self) => {
              const v = Math.abs(self.getVelocity()) / 260;
              loop.timeScale(gsap.utils.clamp(1, 5, 1 + v));
            },
          });
        }

        /* Top scroll progress */
        gsap.fromTo(
          "[data-progress]",
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "0% 50%",
            ease: "none",
            scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
          },
        );

        /* ─── Pinned horizontal work gallery (desktop only) ─── */
        mm.add("(min-width: 1024px)", () => {
          const trackEl = document.querySelector<HTMLElement>(".work-track");
          const section = document.querySelector<HTMLElement>("#work");
          if (!trackEl || !section) return;
          const amount = () => Math.max(0, trackEl.scrollWidth - window.innerWidth);

          const tween = gsap.to(trackEl, {
            x: () => -amount(),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${amount()}`,
              scrub: 1,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          /* Inner visuals drift against the scroll (containerAnimation) */
          gsap.utils.toArray<HTMLElement>(".work-panel").forEach((panel) => {
            const inner = panel.querySelector<HTMLElement>("[data-h-inner]");
            if (!inner) return;
            gsap.fromTo(
              inner,
              { x: -46 },
              {
                x: 46,
                ease: "none",
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: tween,
                  start: "left right",
                  end: "right left",
                  scrub: true,
                },
              },
            );
          });

          gsap.fromTo(
            "[data-work-progress]",
            { scaleX: 0 },
            {
              scaleX: 1,
              transformOrigin: "0% 50%",
              ease: "none",
              scrollTrigger: {
                trigger: section,
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        });

        /* Hero mouse-parallax layers (fine pointers only) */
        if (window.matchMedia("(pointer: fine)").matches) {
          const hero = document.querySelector<HTMLElement>("#top");
          const layers = gsap.utils.toArray<HTMLElement>("[data-mouse-layer]");
          if (hero && layers.length) {
            const setters = layers.map((el) => ({
              depth: Number(el.dataset.mouseLayer || 16),
              x: gsap.quickTo(el, "x", { duration: 0.7, ease: "power3.out" }),
              y: gsap.quickTo(el, "y", { duration: 0.7, ease: "power3.out" }),
            }));
            const onMove = (e: MouseEvent) => {
              const nx = e.clientX / window.innerWidth - 0.5;
              const ny = e.clientY / window.innerHeight - 0.5;
              setters.forEach((s) => {
                s.x(nx * s.depth);
                s.y(ny * s.depth);
              });
            };
            hero.addEventListener("mousemove", onMove);
            cleanups.push(() => hero.removeEventListener("mousemove", onMove));
          }
        }

        ScrollTrigger.refresh();
        const onLoad = () => ScrollTrigger.refresh();
        window.addEventListener("load", onLoad);
        cleanups.push(() => window.removeEventListener("load", onLoad));
      });

      cleanupScroll = () => {
        ctx.revert();
        lenis.off("scroll", onScroll);
      };
    });

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
      cleanupScroll?.();
      preTl.kill();
      heroTl.kill();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return <LazyMotion features={domAnimation}>{children}</LazyMotion>;
}
