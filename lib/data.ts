/**
 * Single source of truth for all portfolio content.
 *
 * CONTENT INTEGRITY
 * No real clients, testimonials, case-study results, rates or contact details
 * were supplied. Every item that depends on those is a clearly marked
 * placeholder (`placeholder: true` / "[... — placeholder]"). Replace the
 * bracketed text with verified information before publishing.
 */

export const site = {
  name: "Kishor Shahi",
  shortName: "Kishor",
  role: "Growth Marketing Specialist",
  /** PLACEHOLDER: replace with your real production domain. */
  url: "https://kishorshahi.example",
  /** PLACEHOLDER: replace with your real inbox and configure delivery (see app/actions/contact.ts). */
  email: "[Email — placeholder]",
  /** PLACEHOLDER: replace with your real scheduling link. */
  bookingUrl: "/contact",
  tagline: "Turn scattered marketing into a growth system you can measure.",
  description:
    "Kishor Shahi is a growth marketing specialist helping ambitious teams choose the right channels, close the gaps between them, and make decisions from clear reporting.",
} as const;

export const nav = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Notes", href: "/notes" },
  { label: "Contact", href: "/contact" },
] as const;

export const hero = {
  eyebrow: "Growth marketing specialist",
  statement: "Turn scattered marketing into a growth system you can measure.",
  sub: "I help ambitious teams find the channels worth scaling, fix the leaks between them, and build reporting that makes the next decision obvious.",
  primaryCta: { label: "Book a call", href: "/contact" },
  secondaryCta: { label: "See selected work", href: "/work" },
  image: "/images/hero-growth.webp",
  imageAlt:
    "Abstract paper still life of layered arches and folded planes in deep forest green, sage and sand on warm cream",
  caption: "Clear strategy, steady experiments, honest numbers.",
} as const;

export interface Project {
  id: string;
  title: string;
  category: string;
  outcome: string;
  scope: string[];
  image: string;
  imageAlt: string;
  placeholder: boolean;
}

/** PLACEHOLDER: four slots for verified case studies. No client or metric is invented. */
export const projects: Project[] = [
  {
    id: "organic-growth",
    title: "[Project title — placeholder]",
    category: "Organic growth",
    outcome: "[Outcome — add the verified change and how it was measured]",
    scope: ["Search strategy", "Content system", "Reporting"],
    image: "/images/work-search.webp",
    imageAlt: "Abstract layered paper ribbons in forest green, sage and sand on cream",
    placeholder: true,
  },
  {
    id: "paid-acquisition",
    title: "[Project title — placeholder]",
    category: "Paid acquisition",
    outcome: "[Outcome — add the verified change and how it was measured]",
    scope: ["Channel setup", "Creative testing", "Attribution"],
    image: "/images/work-paid.webp",
    imageAlt: "Abstract overlapping paper discs and fine concentric lines in forest green and cream",
    placeholder: true,
  },
  {
    id: "lifecycle-retention",
    title: "[Project title — placeholder]",
    category: "Lifecycle & retention",
    outcome: "[Outcome — add the verified change and how it was measured]",
    scope: ["Journey mapping", "Email flows", "Cohort review"],
    image: "/images/work-lifecycle.webp",
    imageAlt: "Abstract continuous loop of folded paper bands in forest green and warm cream",
    placeholder: true,
  },
  {
    id: "conversion-optimization",
    title: "[Project title — placeholder]",
    category: "Conversion optimization",
    outcome: "[Outcome — add the verified change and how it was measured]",
    scope: ["Funnel audit", "Experiment plan", "Measurement"],
    image: "/images/work-cro.webp",
    imageAlt: "Abstract modular paper tiles and stepped blocks in forest green and cream",
    placeholder: true,
  },
];

export interface Service {
  id: string;
  name: string;
  description: string;
  price: string;
  unit?: string;
  includes: string[];
  placeholder: boolean;
}

/** PLACEHOLDER: replace bracketed prices with your real rates. */
export const services: Service[] = [
  {
    id: "growth-audit",
    name: "Growth Audit",
    description:
      "A focused review of your funnel, tracking and channels, with a prioritised list of what to fix first.",
    price: "[Starting price — placeholder]",
    includes: ["Channel & funnel review", "Measurement check", "Prioritised action plan"],
    placeholder: true,
  },
  {
    id: "growth-sprint",
    name: "Growth Sprint",
    description:
      "A fixed-scope engagement to build and test one growth channel end to end, from setup to reporting.",
    price: "[Starting price — placeholder]",
    includes: ["One channel, end to end", "Experiment calendar", "Weekly review & readout"],
    placeholder: true,
  },
  {
    id: "growth-partner",
    name: "Fractional Growth Partner",
    description:
      "Ongoing strategy, experiments and plain-English reporting as an extension of your team.",
    price: "[Starting price — placeholder]",
    unit: "/ month",
    includes: ["Strategy & prioritisation", "Ongoing testing", "Monthly performance review"],
    placeholder: true,
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  placeholder: boolean;
}

/** PLACEHOLDER: no testimonials are invented. Add verified quotes with permission. */
export const testimonials: Testimonial[] = [
  {
    id: "quote-1",
    quote: "[Verified client quote — placeholder. Add a real quote with permission before publishing.]",
    name: "[Client name — placeholder]",
    role: "[Role & company — placeholder]",
    placeholder: true,
  },
  {
    id: "quote-2",
    quote: "[Verified client quote — placeholder. Add a real quote with permission before publishing.]",
    name: "[Client name — placeholder]",
    role: "[Role & company — placeholder]",
    placeholder: true,
  },
  {
    id: "quote-3",
    quote: "[Verified client quote — placeholder. Add a real quote with permission before publishing.]",
    name: "[Client name — placeholder]",
    role: "[Role & company — placeholder]",
    placeholder: true,
  },
];

export interface Note {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  body: { heading?: string; paragraphs: string[]; bullets?: string[] }[];
}

/** Original educational articles — no client data or invented results. */
export const notes: Note[] = [
  {
    slug: "what-to-measure-before-you-scale",
    title: "What to measure before you scale a channel",
    category: "Measurement",
    readTime: "4 min read",
    date: "[Publish date — placeholder]",
    excerpt:
      "More spend only amplifies what you already understand. Here is the small set of questions to answer before increasing a budget.",
    image: "/images/note-measurement.webp",
    imageAlt: "Abstract layered cream paper sheets with a folded forest green corner and fine arcs",
    body: [
      {
        paragraphs: [
          "Scaling a channel is easy. Knowing what will happen when you do is harder. Before you raise a budget, separate the numbers that describe activity from the numbers that describe progress toward a business goal.",
          "Clicks, impressions and open rates tell you whether a message is landing. Revenue, qualified enquiries, retention and contribution margin tell you whether the channel is worth more money. You need both, but only the second group justifies scaling.",
        ],
      },
      {
        heading: "Four questions before you spend more",
        paragraphs: [
          "If you cannot answer these plainly, you are buying noise rather than growth:",
        ],
        bullets: [
          "What is the single outcome this channel is responsible for, and where is it recorded?",
          "What is the baseline, over how many weeks, and what changed during that window?",
          "How long does it take for a lead to turn into a customer here?",
          "Which other channel or event could be claiming credit for the same result?",
        ],
      },
      {
        heading: "Make the next decision obvious",
        paragraphs: [
          "Write down the threshold that would make you scale, hold or stop before the test begins. A simple one-page record — hypothesis, baseline, spend, window, decision rule — prevents hindsight from rewriting the story later.",
        ],
      },
    ],
  },
  {
    slug: "choose-your-first-two-growth-channels",
    title: "How to choose your first two growth channels",
    category: "Strategy",
    readTime: "5 min read",
    date: "[Publish date — placeholder]",
    excerpt:
      "You do not need every channel. You need a deliberate first pair that matches how your buyers actually find and evaluate you.",
    image: "/images/note-channels.webp",
    imageAlt: "Abstract balanced composition of smooth pebble shapes and fine radiating lines in green and sand",
    body: [
      {
        paragraphs: [
          "Most early growth plans fail by trying to be everywhere at once. A small team spread across five channels rarely learns enough in any of them to make a confident decision.",
          "Start by describing one specific buyer: what problem sends them looking, where they go to compare options, and who they trust along the way. The channels that match those moments are your shortlist.",
        ],
      },
      {
        heading: "Pair one demand channel with one capture channel",
        paragraphs: [
          "A useful starting pair is one channel that creates or intercepts demand and one that turns that attention into a conversation or a purchase. That might mean search plus a high-clarity landing page, or partnerships plus a considered email follow-up.",
          "The exact pair depends on your market. What matters is that both are measurable and that one feeds the other rather than competing for the same attention.",
        ],
      },
      {
        heading: "Give each channel enough room to learn",
        paragraphs: [
          "Commit to a defined test window and a small number of changes. Changing the audience, the offer and the landing page in the same week makes it impossible to know what actually moved.",
        ],
      },
    ],
  },
  {
    slug: "a-sixty-minute-growth-audit",
    title: "A simple 60-minute growth audit",
    category: "Audit",
    readTime: "4 min read",
    date: "[Publish date — placeholder]",
    excerpt:
      "A practical checklist to find the biggest leaks in your funnel before you commission a single new campaign.",
    image: "/images/note-audit.webp",
    imageAlt: "Abstract layered arch cutouts and overlapping matte paper frames in forest green and cream",
    body: [
      {
        paragraphs: [
          "You do not need a month-long engagement to spot obvious problems. One focused hour, spent in the right order, usually surfaces more than a dashboard full of unread reports.",
        ],
      },
      {
        heading: "The 60-minute sequence",
        paragraphs: [],
        bullets: [
          "Minutes 0–10: walk the journey yourself as a first-time visitor, on a phone, and write down every moment of doubt.",
          "Minutes 10–25: check that analytics events fire and that the conversion you care about is defined consistently.",
          "Minutes 25–40: look at the last 90 days by channel and separate traffic volume from qualified outcomes.",
          "Minutes 40–55: read ten recent enquiries or lost deals and note the questions that keep repeating.",
          "Minutes 55–60: write down the single highest-friction point and one test that would relieve it.",
        ],
      },
      {
        heading: "Turn the audit into a decision",
        paragraphs: [
          "An audit is only useful if it ends in a prioritised next step. Pick one change, define how you will know whether it helped, and give it a fair window before moving on to the next item.",
        ],
      },
    ],
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  placeholder: boolean;
}

export const faqs: FaqItem[] = [
  {
    id: "first-engagement",
    question: "What does a first engagement look like?",
    answer:
      "We start with a short conversation about your goals and constraints, then agree a written scope before any work begins. You get a baseline, a clear plan, and a date for the first review.",
    placeholder: false,
  },
  {
    id: "cost",
    question: "How much does it cost?",
    answer: "[Placeholder: add your real starting prices, payment terms and what each tier includes.]",
    placeholder: true,
  },
  {
    id: "timeline",
    question: "How soon will we see results?",
    answer:
      "That depends on your baseline, the channel and your sales cycle. I set a measurement window and review checkpoints with you before we start, so you always know what is being tested and when we will evaluate it.",
    placeholder: false,
  },
  {
    id: "remote",
    question: "Do you work with remote teams?",
    answer:
      "Yes. Discovery, workshops, weekly updates and reporting can all run over video and shared documents, with async written summaries when that suits your team better.",
    placeholder: false,
  },
  {
    id: "access",
    question: "What access do you need?",
    answer:
      "Read access to analytics, advertising and CRM accounts, plus the website or CMS where changes will be made. One decision-maker who can approve changes quickly keeps experiments moving.",
    placeholder: false,
  },
  {
    id: "existing-team",
    question: "Can you work alongside our existing team or agency?",
    answer:
      "Yes. I can focus on measurement and strategy, support an in-house team, or coordinate with specialist contractors. We agree responsibilities up front so nothing falls between us.",
    placeholder: false,
  },
];

export const closingCta = {
  eyebrow: "Next step",
  heading: "Ready to make your growth decisions with clarity?",
  body: "Tell me what you are working on and where it feels stuck. We will work out whether a first audit, a focused sprint, or ongoing support makes the most sense.",
  button: { label: "Book a call", href: "/contact" },
} as const;

export const socials = [
  // PLACEHOLDER: replace "#" with your real profile URLs before publishing.
  { label: "LinkedIn", href: "#" },
  { label: "X", href: "#" },
  { label: "GitHub", href: "#" },
] as const;
