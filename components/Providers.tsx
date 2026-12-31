"use client";

import { useEffect, type ReactNode } from "react";
import { LazyMotion, domAnimation } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";

/**
 * Reusable animation engine — the only layer kept when all pages were
 * removed. Four installed libraries, each where it is strongest:
 *
 *  · GSAP core — preloader curtain + optional hero entrance timeline.
 *    Dispatches `portfolio:intro` when the curtain lifts so ornaments
 *    mount in view and Lenis unlocks.
 *  · GSAP ScrollTrigger (lazy-loaded) — declarative data-attribute
 *    choreography ready for any new page: [data-reveal],
 *    [data-reveal-group], [data-line-inner], [data-parallax],
 *    [data-count], [data-word-fill], [data-stack-card],
 *    [data-draw-line] / [data-draw-dot], [data-footer-name],
 *    [data-marquee-track], [data-progress], [data-mouse-layer],
 *    and an optional pinned horizontal gallery (.work-track in #work).
 *  · Framer Motion — LazyMotion + domAnimation for springs in
 *    Cursor.tsx and Magnetic.tsx (and any new components).
 *  · react-motion — mount-once spring ornaments in
 *    SpringOrbs.tsx / Orbs.tsx, triggered by `portfolio:intro`.
 *
 * All selectors are guarded so an empty app produces no GSAP warnings.
 * prefers-reduced-motion disables this engine entirely.
 */
export default function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: { offset: -80 } });
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    lenis.stop(); // released as the preloader curtain lifts

    const select = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);
    const setIf = (selector: string, vars: gsap.TweenVars) => {
      const els = select(selector);
      if (els.length) gsap.set(els, vars);
      return els;
    };

    /* ─── Optional hero entrance (used when a page provides the hooks) ─── */
    const heroLines = setIf("[data-hero-line-inner]", {
      yPercent: 125,
      rotation: 2,
      transformOrigin: "0% 100%",
    });
    const heroFades = setIf("[data-hero-fade]", { y: 28, autoAlpha: 0 });
    const heroCounters = select("[data-count]").map((el) => {
      const target = Number(el.dataset.count || 0);
      gsap.set(el, { textContent: 0 });
      return { el, target, obj: { v: 0 } };
    });

    const heroTl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
    if (heroLines.length) {
      heroTl.to(heroLines, { yPercent: 0, rotation: 0, duration: 1.25, stagger: 0.12 });
    }
    if (heroFades.length) {
      heroTl.to(
        heroFades,
        { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.09 },
        heroLines.length ? "-=0.8" : 0,
      );
    }
    if (heroCounters.length) {
      heroTl.to(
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
        heroFades.length || heroLines.length ? "-=0.6" : 0,
      );
    }

    /* ─── Initial states for declarative scroll hooks ─── */
    setIf("[data-reveal]", { y: 32, autoAlpha: 0 });
    setIf("[data-reveal-group] > *", { y: 28, autoAlpha: 0 });
    setIf("[data-line-inner]", { yPercent: 125, rotation: 2, transformOrigin: "0% 100%" });
    setIf("[data-word-fill] .wfill", { opacity: 0.22 });
    setIf("[data-draw-line]", { scaleX: 0, transformOrigin: "0% 50%" });
    setIf("[data-draw-dot]", { scale: 0, transformOrigin: "50% 50%" });
    setIf("[data-progress]", { scaleX: 0, transformOrigin: "0% 50%" });
    setIf("[data-work-progress]", { scaleX: 0, transformOrigin: "0% 50%" });
    setIf("[data-footer-name]", { xPercent: 2 });
    setIf("[data-pre-bar]", { scaleX: 0, transformOrigin: "0% 50%" });

    /* ─── Preloader: counter → inner fade → curtain lift → intro ─── */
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
      .call(() => {
        if (heroTl.getChildren().length) heroTl.play();
      }, undefined, "+=0.12")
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

        /* One-shot reveals */
        select("[data-reveal]").forEach((el) => {
          gsap.to(el, {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });
        select("[data-reveal-group]").forEach((group) => {
          gsap.to(group.children, {
            y: 0,
            autoAlpha: 1,
            duration: 0.85,
            ease: "expo.out",
            stagger: 0.07,
            scrollTrigger: { trigger: group, start: "top 86%", once: true },
          });
        });
        select("[data-line-inner]").forEach((el) => {
          gsap.to(el, {
            yPercent: 0,
            rotation: 0,
            duration: 1.15,
            ease: "expo.out",
            scrollTrigger: { trigger: el.parentElement, start: "top 88%", once: true },
          });
        });

        /* Scrubbed parallax glows */
        select("[data-parallax]").forEach((el) => {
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

        /* Scroll-triggered counters (for pages other than the hero) */
        select("[data-count][data-count-scroll]").forEach((el) => {
          const target = Number(el.dataset.count || 0);
          const obj = { v: 0 };
          gsap.to(obj, {
            v: target,
            duration: 1.6,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
            onUpdate: () => {
              el.textContent = String(Math.round(obj.v));
            },
          });
        });

        /* Word-fill scrub */
        select("[data-word-fill]").forEach((el) => {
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

        /* Stacking cards */
        const cards = select("[data-stack-card]");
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

        /* Drawn line + synced dots */
        select("[data-draw-line]").forEach((el) => {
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
        select("[data-footer-name]").forEach((el) => {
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
        if (document.querySelector("[data-progress]")) {
          gsap.fromTo(
            "[data-progress]",
            { scaleX: 0 },
            { scaleX: 1, ease: "none", immediateRender: false, scrollTrigger: { start: 0, end: "max", scrub: 0.3 } },
          );
        }

        /* Optional pinned horizontal gallery (desktop only) */
        mm.add("(min-width: 1024px)", () => {
          const trackEl = document.querySelector<HTMLElement>(".work-track");
          const section = document.querySelector<HTMLElement>("#work");
          if (!trackEl || !section) return;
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

          select(".work-panel [data-h-inner]").forEach((inner) => {
            gsap.fromTo(
              inner,
              { x: -44 },
              {
                x: 44,
                ease: "none",
                immediateRender: false,
                scrollTrigger: {
                  trigger: inner.closest(".work-panel") ?? inner,
                  containerAnimation: tween,
                  start: "left right",
                  end: "right left",
                  scrub: true,
                },
              },
            );
          });

          select("[data-work-progress]").forEach((el) => {
            gsap.fromTo(
              el,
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
        });

        /* Hero mouse-parallax layers (fine pointers only) */
        if (window.matchMedia("(pointer: fine)").matches) {
          const layers = select("[data-mouse-layer]");
          if (layers.length) {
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
            window.addEventListener("mousemove", onMove, { passive: true });
            document.documentElement.addEventListener("mouseleave", onLeave);
            cleanups.push(() => {
              window.removeEventListener("mousemove", onMove);
              document.documentElement.removeEventListener("mouseleave", onLeave);
            });
          }
        }

        /* Recalculate once webfonts settle and on initial load */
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
