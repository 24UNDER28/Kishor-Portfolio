"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Lenis from "lenis";
import { motion } from "framer-motion";

const STACK = [
  { name: "GSAP", kind: "animation" },
  { name: "Lenis", kind: "smooth scroll" },
  { name: "Framer Motion", kind: "animation" },
  { name: "React Motion", kind: "spring animation" },
  { name: "Ponytail", kind: "state" },
];

export default function StackDemo() {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Lenis smooth scrolling
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // GSAP entrance animation, scoped to this component
    const ctx = gsap.context(() => {
      gsap.from(boxRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
      });
    }, boxRef);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      ctx.revert();
    };
  }, []);

  return (
    <section className="w-full max-w-3xl">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-2xl font-semibold tracking-tight"
      >
        Animation stack is live
      </motion.h2>

      <div className="mt-6 flex flex-wrap items-center gap-6">
        <div
          ref={boxRef}
          className="h-24 w-24 rounded-xl bg-primary shadow-lg"
          aria-hidden
        />
        <ul className="flex flex-wrap gap-2">
          {STACK.map((item) => (
            <li
              key={item.name}
              className="rounded-full border border-border bg-card px-3 py-1 text-sm text-card-foreground"
            >
              <span className="font-medium">{item.name}</span>
              <span className="text-muted-foreground"> · {item.kind}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        Scroll to feel Lenis smooth scrolling. The card animates with GSAP and
        the heading with Framer Motion.
      </p>
    </section>
  );
}
