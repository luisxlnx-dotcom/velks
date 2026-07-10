export type Platform = {
  slug: string;
  name: string;
  icon: string;
  tagline: string;
  description: string;
  color: string;
  services: string[];
  stats: { label: string; value: string }[];
};

export const platforms: Platform[] = [
  {
    slug: "instagram",
    name: "Instagram",
    icon: "Camera",
    tagline: "Blue-check guidance & profile recovery",
    description:
      "From locked-out accounts to eligibility review for verification, we help you navigate Instagram's appeal flows with a documented, step-by-step case.",
    color: "#E1306C",
    services: ["Account recovery", "Verification eligibility review", "Growth strategy", "Content flag disputes"],
    stats: [
      { label: "Cases closed", value: "4,120+" },
      { label: "Avg. response", value: "1.8 hrs" },
    ],
  },
  {
    slug: "whatsapp",
    name: "WhatsApp",
    icon: "MessageCircle",
    tagline: "Business number & account restoration",
    description:
      "We assist with WhatsApp Business verification prep, banned-number appeals, and securing your account against unauthorized SIM swaps.",
    color: "#25D366",
    services: ["Number restoration", "Business verification prep", "Two-step security setup", "Ban appeal drafting"],
    stats: [
      { label: "Cases closed", value: "2,340+" },
      { label: "Avg. response", value: "2.1 hrs" },
    ],
  },
  {
    slug: "telegram",
    name: "Telegram",
    icon: "Send",
    tagline: "Channel ownership & spam-flag appeals",
    description:
      "Regain control of channels, resolve spam-limit restrictions, and prepare documentation for username and premium verification.",
    color: "#26A5E4",
    services: ["Channel recovery", "Spam-limit appeals", "Username dispute support", "Bot & API audit"],
    stats: [
      { label: "Cases closed", value: "1,610+" },
      { label: "Avg. response", value: "1.4 hrs" },
    ],
  },
  {
    slug: "facebook",
    name: "Facebook",
    icon: "Users",
    tagline: "Page recovery & identity confirmation",
    description:
      "We guide Page admins and Profile owners through identity confirmation, disabled-account appeals, and Business Manager access recovery.",
    color: "#1877F2",
    services: ["Page & Profile recovery", "Identity confirmation prep", "Business Manager access", "Ad-account disputes"],
    stats: [
      { label: "Cases closed", value: "3,780+" },
      { label: "Avg. response", value: "2.6 hrs" },
    ],
  },
  {
    slug: "tiktok",
    name: "TikTok",
    icon: "Music2",
    tagline: "Creator fund & ban-appeal support",
    description:
      "Support for suspended creator accounts, Creator Fund eligibility questions, and structured growth plans for emerging profiles.",
    color: "#25F4EE",
    services: ["Ban appeal drafting", "Creator Fund guidance", "Growth strategy", "Analytics audit"],
    stats: [
      { label: "Cases closed", value: "2,950+" },
      { label: "Avg. response", value: "1.9 hrs" },
    ],
  },
  {
    slug: "youtube",
    name: "YouTube",
    icon: "PlayCircle",
    tagline: "Channel strikes & monetization review",
    description:
      "We help channel owners respond to strikes, prepare monetization re-application evidence, and recover compromised channels.",
    color: "#FF0000",
    services: ["Strike response drafting", "Monetization re-review", "Channel recovery", "Copyright dispute support"],
    stats: [
      { label: "Cases closed", value: "1,890+" },
      { label: "Avg. response", value: "3.2 hrs" },
    ],
  },
  {
    slug: "x",
    name: "X",
    icon: "Hash",
    tagline: "Suspension appeals & badge guidance",
    description:
      "Structured appeal letters for suspended handles, eligibility checks for verified badges, and account security hardening.",
    color: "#8B93A7",
    services: ["Suspension appeal drafting", "Badge eligibility review", "Handle recovery", "Security hardening"],
    stats: [
      { label: "Cases closed", value: "2,210+" },
      { label: "Avg. response", value: "2.0 hrs" },
    ],
  },
  {
    slug: "discord",
    name: "Discord",
    icon: "Gamepad2",
    tagline: "Server ownership & moderation appeals",
    description:
      "Recover disabled accounts, transfer server ownership safely, and prepare partner-program or verification applications.",
    color: "#5865F2",
    services: ["Server ownership transfer", "Account restoration", "Partner-program prep", "Moderation appeal support"],
    stats: [
      { label: "Cases closed", value: "1,340+" },
      { label: "Avg. response", value: "1.6 hrs" },
    ],
  },
];

export type ServiceCategory = {
  title: string;
  icon: string;
  description: string;
  points: string[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    title: "Verification Guidance",
    icon: "BadgeCheck",
    description:
      "We review your profile against each platform's public eligibility criteria and help you assemble a clean, complete application.",
    points: ["Eligibility pre-check", "Document checklist", "Application review", "Resubmission strategy"],
  },
  {
    title: "Account Recovery",
    icon: "KeyRound",
    description:
      "Locked out, hacked, or disabled? We help you work through the platform's official recovery flow with the right evidence, in the right order.",
    points: ["Access restoration plan", "Identity-proof prep", "Appeal drafting", "Case status tracking"],
  },
  {
    title: "Security Hardening",
    icon: "ShieldCheck",
    description:
      "Reduce the chance of a repeat incident with a security pass across passwords, recovery contacts, sessions, and connected apps.",
    points: ["Two-factor setup", "Session & device audit", "Recovery contact review", "Phishing-risk check"],
  },
  {
    title: "Growth Strategy",
    icon: "TrendingUp",
    description:
      "Editorial calendars, audience analysis, and posting-cadence plans built around what each platform's algorithm actually rewards.",
    points: ["Audience analysis", "Content calendar", "Analytics review", "Monthly strategy call"],
  },
];

export type PricingPlan = {
  name: string;
  price: string;
  cadence: string;
  description: string;
  features: string[];
  highlighted?: boolean;
};

export const pricingPlans: PricingPlan[] = [
  {
    name: "Starter",
    price: "$29",
    cadence: "/mo",
    description: "For individuals who need a single case handled well.",
    features: [
      "1 active case",
      "Email support (24h response)",
      "Verification checklist",
      "Security quick-audit",
    ],
  },
  {
    name: "Professional",
    price: "$89",
    cadence: "/mo",
    description: "For creators and small businesses managing multiple accounts.",
    features: [
      "5 active cases",
      "Priority chat support (2h response)",
      "Full verification prep",
      "Recovery & hardening bundle",
      "Monthly growth strategy call",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    cadence: "",
    description: "For agencies and teams operating across many brands.",
    features: [
      "Unlimited cases",
      "Dedicated specialist",
      "Team case console & roles",
      "Quarterly security review",
      "SLA-backed response times",
    ],
  },
];

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  platform: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Priya Nair",
    role: "Independent Creator",
    quote:
      "My account was locked for eleven days. The case console showed exactly what stage the appeal was at — no guessing, no cold emails into the void.",
    platform: "Instagram",
  },
  {
    name: "Marcus Webb",
    role: "Founder, Northline Studio",
    quote:
      "We recovered Business Manager access to three ad accounts in under a week. The document checklist alone saved us days of trial and error.",
    platform: "Facebook",
  },
  {
    name: "Sofia Marín",
    role: "Community Manager",
    quote:
      "Our Discord server ownership transferred cleanly with zero downtime for the community. The specialist walked us through every step live.",
    platform: "Discord",
  },
  {
    name: "Daniel Osei",
    role: "Channel Owner",
    quote:
      "Got a clear, honest read on our monetization re-application before we submitted — worth it just for the eligibility review.",
    platform: "YouTube",
  },
];

export type FaqItem = { question: string; answer: string };

export const faqs: FaqItem[] = [
  {
    question: "Do you guarantee account verification?",
    answer:
      "No legitimate service can guarantee a platform's decision. What we guarantee is a complete, well-documented application prepared against the platform's current public criteria, plus guidance on resubmission if it's declined.",
  },
  {
    question: "Do you ask for my password?",
    answer:
      "Never. All guidance happens through your own logged-in session, using the platform's official tools. We do not request credentials, and we recommend you never share them with anyone.",
  },
  {
    question: "How fast is account recovery?",
    answer:
      "It depends entirely on the platform's own review queue. Our role is to make sure your appeal is complete and correctly filed the first time, which typically shortens the back-and-forth.",
  },
  {
    question: "What platforms do you support?",
    answer:
      "Instagram, WhatsApp, Telegram, Facebook, TikTok, YouTube, X, and Discord today, with new platforms added as demand grows.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes. Plans are month-to-month with no lock-in. Cancel from your account settings and you'll keep access through the end of the billing period.",
  },
  {
    question: "Is my case data private?",
    answer:
      "Your case files are visible only to you and the specialist assigned to your account. We outline exactly what we access and for how long in our Privacy Policy.",
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "verification-checklist-2026",
    title: "The 2026 Verification Readiness Checklist",
    excerpt:
      "What platforms actually check before approving a badge request — and how to prepare each document before you apply.",
    category: "Verification",
    readTime: "6 min read",
    date: "Jun 18, 2026",
  },
  {
    slug: "recovering-a-hacked-account",
    title: "The First Hour After Your Account Is Hacked",
    excerpt:
      "A calm, ordered sequence of steps to take before you contact anyone — including what evidence to save immediately.",
    category: "Recovery",
    readTime: "8 min read",
    date: "Jun 04, 2026",
  },
  {
    slug: "two-factor-without-the-headache",
    title: "Two-Factor Authentication Without the Headache",
    excerpt:
      "How to set up recovery codes and backup methods so a lost phone never turns into a lost account.",
    category: "Security",
    readTime: "5 min read",
    date: "May 22, 2026",
  },
  {
    slug: "posting-cadence-that-actually-works",
    title: "Posting Cadence: What the Data Actually Supports",
    excerpt:
      "We looked at engagement patterns across client accounts to find out how much posting frequency really matters.",
    category: "Growth",
    readTime: "7 min read",
    date: "May 09, 2026",
  },
];
