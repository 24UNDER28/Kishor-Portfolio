import StackDemo from "./components/StackDemo";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-24 px-6 py-20">
      <header className="flex flex-col gap-4">
        <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
          Portfolio
        </p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Kishor Shahi Thakuri
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
          A modern portfolio built with Next.js (App Router), TypeScript and
          Tailwind CSS — powered by GSAP, Lenis, Framer Motion, React Motion
          and Ponytail, with an AI-assisted tooling stack.
        </p>
      </header>

      <StackDemo />

      <section className="grid gap-6 sm:grid-cols-3">
        {[
          { title: "Motion", body: "GSAP timelines, Lenis smooth scroll and Framer Motion springs." },
          { title: "Components", body: "shadcn/ui + 21st.dev registry wired via components.json." },
          { title: "Tooling", body: "Omniroute, Graphify and Agent Skills available as project scripts." },
        ].map((card) => (
          <div
            key={card.title}
            className="rounded-xl border border-border bg-card p-6 text-card-foreground"
          >
            <h3 className="text-lg font-semibold">{card.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {card.body}
            </p>
          </div>
        ))}
      </section>

      <footer className="mt-auto border-t border-border pt-6 text-sm text-muted-foreground">
        © Kishor Shahi Thakuri. All rights reserved.
      </footer>
    </main>
  );
}
