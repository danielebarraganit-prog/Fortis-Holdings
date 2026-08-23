import { topLevelUnits } from "./units";

export const primaryNav = [
  {
    label: "The Ecosystem",
    href: "/ecosystem",
    children: topLevelUnits.map((u) => ({ label: u.name, href: `/${u.slug}` })),
  },
  { label: "Transformation", href: "/transformation" },
  { label: "Newsletter", href: "/newsletter" },
  { label: "About", href: "/about" },
  { label: "Global", href: "/global-presence" },
  { label: "Contact", href: "/contact" },
];
