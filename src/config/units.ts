export type Unit = {
  name: string;
  slug: string;
  parentSlug?: string; // for sub-units like Quantya/Sensoria under Health+
  descriptor: string;
  positioning: string;
  description: string;
  services: string[];
  cta: { label: string; href: string };
  accentVar: string; // CSS variable name, defined in globals.css
};

export const units: Unit[] = [
  {
    name: "Health+ Care Solutions",
    slug: "health-care",
    descriptor: "Health Solutions Platform",
    positioning: "Specialized healthcare solutions for prevention, precision and wellbeing.",
    description:
      "Health+ brings together precision medicine, longevity and sexual wellbeing under a single, clinically grounded platform — built for organizations that treat health as a system, not a set of appointments.",
    services: ["Precision Medicine", "Longevity Programs", "Sexual Wellness", "Corporate Wellbeing"],
    cta: { label: "Explore Health+", href: "/health-care" },
    accentVar: "--unit-health",
  },
  {
    name: "Quantya",
    slug: "quantya",
    parentSlug: "health-care",
    descriptor: "Precision Medicine & Longevity",
    positioning: "Data-driven health for those who plan to be here for decades.",
    description:
      "Quantya applies precision medicine and longevity science to build personalized, evidence-based health strategies — prevention and data ahead of intervention.",
    services: ["Precision Medicine", "Personalized Health", "Prevention", "Health Intelligence"],
    cta: { label: "Explore Quantya", href: "/health-care/quantya" },
    accentVar: "--unit-health",
  },
  {
    name: "Sensoria",
    slug: "sensoria",
    parentSlug: "health-care",
    descriptor: "Sexual Wellness & Sexual Health",
    positioning: "Sexual health, treated with the same clinical seriousness as any other.",
    description:
      "Sensoria delivers sexual wellbeing education, prevention and personalized clinical programs — professional, private, and free of stigma.",
    services: ["Sexual Wellbeing", "Education", "Prevention", "Personalized Programs"],
    cta: { label: "Explore Sensoria", href: "/health-care/sensoria" },
    accentVar: "--unit-health",
  },
  {
    name: "Legacy",
    slug: "legacy",
    descriptor: "Legal Advisory",
    positioning: "Strategic legal counsel for complex healthcare organizations.",
    description:
      "Legacy operates as an embedded General Counsel for healthcare organizations — regulatory, contractual and governance risk, handled before it becomes a headline.",
    services: ["Corporate Legal", "Regulatory Advisory", "Healthcare Regulation", "Compliance & Risk", "Corporate Governance", "Data Protection"],
    cta: { label: "Speak with Legacy", href: "/legacy" },
    accentVar: "--unit-legacy",
  },
  {
    name: "WellFinance",
    slug: "wellfinance",
    descriptor: "Business & Financial Advisors",
    positioning: "Financial intelligence for healthcare leaders.",
    description:
      "WellFinance acts as a fractional CFO function for healthcare organizations — financial strategy, modeling and performance management built for institutional scale.",
    services: ["CFO as a Service", "Financial Strategy", "Business Modeling", "Performance Management", "Investment Readiness"],
    cta: { label: "Talk to a Financial Advisor", href: "/wellfinance" },
    accentVar: "--unit-wellfinance",
  },
  {
    name: "eLiGe",
    slug: "elige",
    descriptor: "Leadership Institute",
    positioning: "Developing the leaders who will shape the future of healthcare.",
    description:
      "eLiGe builds executive leadership and corporate education programs for healthcare organizations — from executive coaching to in-company academies.",
    services: ["Executive Leadership Programs", "Corporate Academies", "Executive Coaching", "Transformation Leadership"],
    cta: { label: "Explore eLiGe", href: "/elige" },
    accentVar: "--unit-elige",
  },
  {
    name: "Strategic Business Intelligence",
    slug: "strategic-business-intelligence",
    descriptor: "Strategy, Intelligence, Growth & Corporate Development",
    positioning: "Strategy. Intelligence. Growth.",
    description:
      "Strategic BI turns market and competitive intelligence into corporate strategy, growth plans and new ventures — the diagnostic layer beneath every Fortis engagement.",
    services: ["Corporate Strategy", "Market Intelligence", "Business Development", "Venture Building"],
    cta: { label: "Build Your Next Move", href: "/strategic-business-intelligence" },
    accentVar: "--unit-strategicbi",
  },
  {
    name: "AURA AI",
    slug: "aura-ai",
    descriptor: "Artificial Intelligence, Technology & Innovation",
    positioning: "Enterprise Technology & AI Partner.",
    description:
      "AURA AI designs and implements enterprise AI, automation and technology architecture for healthcare organizations — strategy first, engineering second.",
    services: ["AI Strategy", "Enterprise AI", "Automation", "Data Intelligence", "Technology Architecture"],
    cta: { label: "Explore AURA AI", href: "/aura-ai" },
    accentVar: "--unit-aura",
  },
];

export const topLevelUnits = units.filter((u) => !u.parentSlug);
export const getUnit = (slug: string) => units.find((u) => u.slug === slug);
export const getSubUnits = (parentSlug: string) => units.filter((u) => u.parentSlug === parentSlug);
