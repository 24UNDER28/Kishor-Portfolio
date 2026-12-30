// Journal / article (CMS-style) content. PLACEHOLDER — replace later.

export interface Article {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  body: string[];
}

export const articles: Article[] = [
  {
    slug: "put-your-brief-on-one-page",
    title: "Put your brief on one page",
    date: "2026-02-10",
    excerpt:
      "If it doesn't fit on one page, it isn't a brief yet — it's a wish. Here's the one I send before every project.",
    tags: ["Process", "Briefs"],
    body: [
      "Most projects go sideways before a single pixel is drawn. The brief is vague, the scope is implied, and everyone is guessing.",
      "I ask for one page: the problem, the audience, the one thing that must work, the constraints, and what done looks like. That's it.",
      "When the brief fits on one page, the feedback gets sharper and the revisions get fewer. Try it on your next project.",
    ],
  },
  {
    slug: "getting-a-short-print-run-right",
    title: "Getting a short print run right",
    date: "2026-01-22",
    excerpt:
      "Small runs are unforgiving. A few rules that save money and headaches when the quantity is low.",
    tags: ["Print", "Production"],
    body: [
      "Short runs punish indecision. Every colour you add is a plate; every finish is a setup.",
      "Pick two inks and one paper, design to the trim, and proof at actual size. The screen lies; paper doesn't.",
      "Talk to the printer before you fall in love with a finish. They'll tell you what's cheap this month.",
    ],
  },
  {
    slug: "a-website-you-can-keep-up-yourself",
    title: "A website you can keep up yourself",
    date: "2025-12-05",
    excerpt:
      "A site you can't update is a site that goes stale. Build the editing in from day one.",
    tags: ["Web", "CMS"],
    body: [
      "The best compliment a site can get is that the client stopped emailing me for copy changes.",
      "That means a real CMS, sensible fields, and components that don't break when the text gets long.",
      "Hand over a short video and a one-page guide. Maintenance is a feature, not an afterthought.",
    ],
  },
  {
    slug: "test-it-at-the-shop-door",
    title: "Test it at the shop door",
    date: "2025-11-18",
    excerpt:
      "Design reviews happen in perfect conditions. Real life happens at the door, in the rain, on a cracked phone.",
    tags: ["Research", "Field"],
    body: [
      "A label that reads beautifully on a calibrated monitor can vanish on a shelf under fluorescent light.",
      "Print it, stick it on the shelf, stand where a customer stands, and look. Ten minutes beats an hour of debate.",
      "The same goes for sign­age, apps and sites. Test where they'll actually be used.",
    ],
  },
  {
    slug: "four-projects-a-season",
    title: "Four projects a season",
    date: "2025-10-02",
    excerpt:
      "How I cap my workload to stay good at the work instead of just busy with it.",
    tags: ["Practice", "Freelance"],
    body: [
      "I take four substantial projects a season. Not because I'm slow, but because the fifth one is always worse.",
      "A cap forces better scoping, clearer pricing, and the honesty to say no to the wrong fit.",
      "Busy is easy. Good is a schedule.",
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
