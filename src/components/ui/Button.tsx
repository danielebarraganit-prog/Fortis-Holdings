import Link from "next/link";
import { ReactNode } from "react";

type Variant = "primary" | "secondary";

const base =
  "inline-flex items-center justify-center gap-2 px-6 py-3 text-sm tracking-wide transition-colors duration-200 border";

const variants: Record<Variant, string> = {
  // Solid gold — matches the "START A CONVERSATION" reference button
  primary:
    "bg-fortis-accent text-fortis-bg border-fortis-accent hover:bg-fortis-accent-strong hover:border-fortis-accent-strong",
  // Outline on dark — matches the "EXPLORE THE ECOSYSTEM" reference button
  secondary:
    "bg-transparent text-fortis-body border-fortis-body/40 hover:border-fortis-accent hover:text-fortis-accent",
};

export function Button({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
}) {
  return (
    <Link href={href} className={`${base} ${variants[variant]}`}>
      {children}
    </Link>
  );
}
