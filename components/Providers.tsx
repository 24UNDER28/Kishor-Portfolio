"use client";

import { useEffect, type ReactNode } from "react";
import { LazyMotion, domAnimation } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";

/**
 * The experience engine room — mounted once in the root layout.
 *
 * Animation systems, each where it is strongest:
 *  · Preloader counter + curtain (GSAP core) → cues the hero timeline
 *    and dispatches `portfolio:intro` so delayed ornaments spring in
 *    in view, never behind the opaque curtain.
 *  · Lenis — smooth scroll, single rAF shared with GSAP's ticker.
 *  · GSAP hero timeline — masked line reveals with rotation, fades,
 *    and the hero counters (counters live here, not on ScrollTrigger,
 *    so they are never fired behind the preloader).
 *  · GSAP ScrollTrigger (lazy-imported after first paint) — pinned
 *    horizontal work gallery with containerAnimation parallax, velocity-
 *    reactive marquee, word-fill scrub, stacking cards, process line +
 *    synced dots, footer crawl, scroll progress, parallax glows, mouse
 *    layers.
 *  · Framer Motion — component springs (cursor, menu, accordion,
 *    magnetic CTAs) via LazyMotion + domAnimation.
 *  · react-motion — mount-once spring ornaments in the hero
 *    (components/SpringOrbs.tsx), mounted on `portfolio:intro`.
 *
 * Initial states are set synchronously with core GSAP at hydration —
 * while Lenis is still stopped behind the preloader — so nothing can
 * flash visible and then jump hidden when the ScrollTrigger chunk
 * arrives. ScrollTrigger tweens all use `fromTo` with explicit
 * `immediateRender: false` on scrubbed tweens so they never overwrite
 * an in-progress reveal or the hero state on refresh.
 *
 * prefers-reduced-motion: none of this runs — native scroll, static page,
 * preloader/cursor hidden by CSS, gallery falls back to a vertical stack.
 */
export default function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: { offset: -80 } });
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    lenis.stop(); // released as the preloader curtain lifts

    /* ─── Synchronous initial states (before the ScrollTrigger chunk) ─── */
    // Hero: lines tucked safely below their masks, fades transparent.
    gsap.set("[data-hero-line-inner]", {
      yPercent: 125,
      rotation: 2,
      transformOrigin: "0% 100%",
    });
    gsap.set("[data-hero-fade]", { y: 28, autoAlpha: 0 });
    // Scroll reveals: hidden until their trigger fires. Project-panel
    // reveals are excluded here — they get containerAnimation triggers
    // on desktop and vertical triggers on mobile (see below).
    gsap.set(
      "[data-reveal]:not(#work [data-reveal]), #work .work-panel:first-child [data-reveal]",
      { y: 32, autoAlpha: 0 },
    );
    gsap.set("[data-reveal-group] > *", { y: 28, autoAlpha: 0 });
    gsap.set("[data-line-inner]", {
      yPercent: 125,
      rotation: 2,
      transformOrigin: "0% 100%",
    });
    gsap.set("[data-word-fill] .wfill", { opacity: 0.22 });
    gsap.set("[data-draw-line]", { scaleX: 0, transformOrigin: "0% 50%" });
    gsap.set("[data-draw-dot]", { scale: 0, transformOrigin: "50% 50%" });
    gsap.set("[data-progress]", { scaleX: 0, transformOrigin: "0% 50%" });
    gsap.set("[data-work-progress]", { scaleX: 0, transformOrigin: "0% 50%" });
    gsap.set("[data-footer-name]", { xPercent: 2 });
    gsap.set("[data-pre-bar]", { scaleX: 0, transformOrigin: "0% 50%" });

    /* ─── Hero entrance (paused until the preloader finishes) ─── */
    // Counters run here so they count exactly as the stats fade in —
    // never behind the curtain, never re-triggered by a scroll refresh.
    const heroCounters = gsap.utils.toArray<HTMLElement>("[data-count]").map((el) => {
      const target = Number(el.dataset.count || 0);
      return { el, target, obj: { v: 0 } };
    });
    const heroTl = gsap
      .timeline({ paused: true, defaults: { ease: "expo.out" } })
      .to("[data-hero-line-inner]", {
        yPercent: 0,
        rotation: 0,
        duration: 1.25,
        stagger: 0.12,
      })
      .to(
        "[data-hero-fade]",
        { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.09 },
        "-=0.8",
      )
      .to(
        heroCounters.map(({ obj }) => obj),
        {
          v: (i: number) => heroCounters[i]!.target,
          duration: 1.5,
          ease: "power3.out",
          stagger: 0.08,
          onUpdate: () => {
            heroCounters.forEach(({ el, obj }) => {
              el.textContent = String(Math.round(obj.v));
            });
          },
        },
        "-=0.6",
      );

    /* ─── Preloader: counter → inner fade → curtain lift → hero ─── */
    const counter = { v: 0 };
    const counterEl = document.querySelector<HTMLElement>("[data-pre-count]");
    const release = () => {
      lenis.start();
      window.dispatchEvent(new Event("portfolio:intro"));
    };
    const preTl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
    preTl
      .to(counter, {
        v: 100,
        duration: 1.4,
        onUpdate: () => {
          if (counterEl) counterEl.textContent = String(Math.round(counter.v)).padStart(3, "0");
        },
      })
      .to("[data-pre-bar]", { scaleX: 1, duration: 1.4 }, 0)
      .to("[data-pre-inner]", { yPercent: -20, autoAlpha: 0, duration: 0.4, ease: "power2.in" }, "+=0.12")
      .to("[data-preloader]", { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "-=0.05")
      .call(release)
      .call(() => heroTl.play(), undefined, "+=0.12")
      .set("[data-preloader]", { display: "none" });

    let cancelled = false;
    let cleanupScroll: (() => void) | undefined;
    const cleanups: Array<() => void> = [];

    /* ─── ScrollTrigger choreography (deferred chunk) ─── */
    import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.config({ ignoreMobileResize: true });
      const onScroll = () => ScrollTrigger.update();
      lenis.on("scroll", onScroll);
      const onRefreshRequest = () => ScrollTrigger.refresh();
      window.addEventListener("portfolio:refresh", onRefreshRequest);
      cleanups.push(() => window.removeEventListener("portfolio:refresh", onRefreshRequest));

      const ctx = gsap.context(() => {
        const mm = gsap.matchMedia();
        cleanups.push(() => mm.revert());

        /* Generic reveals (vertical page) */
        gsap.utils.toArray<HTMLElement>("[data-reveal]:not(#work [data-reveal])").forEach((el) => {
          gsap.to(el, {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
          gsap.to(group.children, {
            y: 0,
            autoAlpha: 1,
            duration: 0.85,
            ease: "expo.out",
            stagger: 0.07,
            scrollTrigger: { trigger: group, start: "top 86%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-line-inner]").forEach((el) => {
          gsap.to(el, {
            yPercent: 0,
            rotation: 0,
            duration: 1.15,
            ease: "expo.out",
            scrollTrigger: { trigger: el.parentElement, start: "top 88%", once: true },
          });
        });

        /* Parallax glows (decorative blobs drift gently on scroll) */
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const amt = Number(el.dataset.parallax || 10);
          gsap.fromTo(
            el,
            { yPercent: -amt / 2 },
            {
              yPercent: amt / 2,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: el.parentElement ?? el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            },
          );
        });

        /* Word-fill scrub (About statement) */
        gsap.utils.toArray<HTMLElement>("[data-word-fill]").forEach((el) => {
          gsap.fromTo(
            el.querySelectorAll(".wfill"),
            { opacity: 0.22 },
            {
              opacity: 1,
              stagger: 0.04,
              ease: "none",
              immediateRender: false,
              scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 45%", scrub: 0.4 },
            },
          );
        });

        /* Stacking principle cards: previous card settles back cleanly */
        const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
        cards.forEach((card, i) => {
          if (i === cards.length - 1) return;
          gsap.fromTo(
            card,
            { scale: 1, opacity: 1 },
            {
              scale: 0.94,
              opacity: 0.55,
              transformOrigin: "center top",
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: cards[i + 1],
                start: "top 80%",
                end: "top top+=180",
                scrub: 0.5,
              },
            },
          );
        });

        /* Process timeline: line draws in lockstep with its 4 dots */
        gsap.utils.toArray<HTMLElement>("[data-draw-line]").forEach((el) => {
          const container = el.parentElement?.parentElement ?? el.parentElement;
          const dots = container?.querySelectorAll<HTMLElement>("[data-draw-dot]");
          const tl = gsap.timeline({
            scrollTrigger: { trigger: container, start: "top 75%", end: "bottom 55%", scrub: 0.5 },
          });
          tl.fromTo(el, { scaleX: 0 }, { scaleX: 1, ease: "none", immediateRender: false }, 0);
          if (dots && dots.length) {
            tl.fromTo(
              dots,
              { scale: 0 },
              {
                scale: 1,
                ease: "back.out(2)",
                stagger: { each: 0.18, from: "start" },
                immediateRender: false,
              },
              0,
            );
          }
        });

        /* Footer name crawl */
        gsap.utils.toArray<HTMLElement>("[data-footer-name]").forEach((el) => {
          gsap.fromTo(
            el,
            { xPercent: 2 },
            {
              xPercent: -12,
              ease: "none",
              immediateRender: false,
              scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: 0.5 },
            },
          );
        });

        /* Velocity-reactive marquee (paused while off-screen) */
        const track = document.querySelector<HTMLElement>("[data-marquee-track]");
        if (track) {
          const loop = gsap.to(track, { xPercent: -50, repeat: -1, ease: "none", duration: 28 });
          const decay = () => {
            const ts = loop.timeScale();
            if (ts > 1) loop.timeScale(Math.max(1, ts * 0.992));
          };
          gsap.ticker.add(decay);
          cleanups.push(() => {
            gsap.ticker.remove(decay);
            loop.kill();
          });
          ScrollTrigger.create({
            trigger: track,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
            onUpdate: (self) => {
              if (!self.isActive) return;
              const v = Math.abs(self.getVelocity()) / 320;
              loop.timeScale(gsap.utils.clamp(1, 3.2, 1 + v));
            },
          });
        }

        /* Top scroll progress */
        gsap.fromTo(
          "[data-progress]",
          { scaleX: 0 },
          { scaleX: 1, ease: "none", immediateRender: false, scrollTrigger: { start: 0, end: "max", scrub: 0.3 } },
        );

        /* ─── Pinned horizontal work gallery (desktop only) ─── */
        mm.add("(min-width: 1024px)", () => {
          const trackEl = document.querySelector<HTMLElement>(".work-track");
          const section = document.querySelector<HTMLElement>("#work");
          if (!trackEl || !section) return;
          // Match the parallax tweens' start value before they first render,
          // so visuals never snap when a panel slides into view.
          gsap.set("[data-h-inner]", { x: -44 });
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
              { x: -44 },
              {
                x: 44,
                ease: "none",
                immediateRender: false,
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

          /* Intro panel reveals on vertical entry (before pin begins) */
          const intro = trackEl.querySelector<HTMLElement>(".work-panel");
          intro?.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
            gsap.fromTo(
              el,
              { y: 32, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.9,
                ease: "expo.out",
                immediateRender: false,
                scrollTrigger: { trigger: el, start: "top 88%", once: true },
              },
            );
          });

          /* Project panel visuals reveal as each panel slides into view */
          gsap.utils.toArray<HTMLElement>(".work-panel:not(:first-child) [data-reveal]").forEach((el) => {
            gsap.fromTo(
              el,
              { y: 36, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.9,
                ease: "expo.out",
                immediateRender: false,
                scrollTrigger: {
                  trigger: el,
                  containerAnimation: tween,
                  start: "left 92%",
                  once: true,
                },
              },
            );
          });

          /* Work progress maps directly to the pin's scroll progress */
          gsap.fromTo(
            "[data-work-progress]",
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: () => `+=${amount()}`,
                scrub: true,
              },
            },
          );
        });

        /* Work reveals on mobile: plain vertical triggers (stacked) */
        mm.add("(max-width: 1023px)", () => {
          gsap.utils.toArray<HTMLElement>("#work [data-reveal]").forEach((el) => {
            gsap.fromTo(
              el,
              { y: 32, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.9,
                ease: "expo.out",
                immediateRender: false,
                scrollTrigger: { trigger: el, start: "top 88%", once: true },
              },
            );
          });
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
            const onLeave = () => setters.forEach((s) => { s.x(0); s.y(0); });
            hero.addEventListener("mousemove", onMove);
            hero.addEventListener("mouseleave", onLeave);
            cleanups.push(() => {
              hero.removeEventListener("mousemove", onMove);
              hero.removeEventListener("mouseleave", onLeave);
            });
          }
        }

        /* Recalculate once webfonts settle, then on initial load */
        const refresh = () => ScrollTrigger.refresh();
        document.fonts?.ready.then(() => {
          if (!cancelled) refresh();
        });
        window.addEventListener("load", refresh);
        cleanups.push(() => window.removeEventListener("load", refresh));
        refresh();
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
