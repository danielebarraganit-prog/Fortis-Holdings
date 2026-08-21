import Image from "next/image";
import Link from "next/link";
import { brand } from "@/config/brand";
import { units } from "@/config/units";
import { locations } from "@/config/locations";
import { Container } from "@/components/ui/Container";

const legalLinks = [
  { label: "Privacy", href: "/legal/privacy" },
  { label: "Terms", href: "/legal/terms" },
  { label: "Cookies", href: "/legal/cookies" },
  { label: "Data Protection", href: "/legal/data-protection" },
];

export function Footer() {
  return (
    <footer className="border-t border-fortis-line bg-fortis-bg-raised">
      <Container className="grid grid-cols-2 gap-10 py-16 md:grid-cols-4">
        <div className="col-span-2 md:col-span-1">
          <Image src="/brand/fortis-mark.png" alt="" width={44} height={20} className="h-5 w-auto" />
          <p className="mt-3 font-display text-lg tracking-widest2 text-fortis-heading">{brand.shortName.toUpperCase()}</p>
          <p className="mt-3 text-sm text-fortis-muted">{brand.tagline}</p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest2 text-fortis-accent">Units</p>
          <ul className="mt-3 space-y-2 text-sm">
            {units
              .filter((u) => !u.parentSlug)
              .map((u) => (
                <li key={u.slug}>
                  <Link href={`/${u.slug}`} className="text-fortis-body hover:text-fortis-heading">
                    {u.name}
                  </Link>
                </li>
              ))}
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest2 text-fortis-accent">Locations</p>
          <ul className="mt-3 space-y-2 text-sm text-fortis-body">
            {locations.map((loc) => (
              <li key={loc.city}>
                {loc.city} <span className="text-fortis-muted">— {loc.region}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest2 text-fortis-accent">Legal</p>
          <ul className="mt-3 space-y-2 text-sm">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-fortis-body hover:text-fortis-heading">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Container className="flex flex-col gap-2 border-t border-fortis-line py-6 text-xs text-fortis-muted md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
        <p>Strategic presence in Miami, La Valletta and Medellín.</p>
      </Container>
    </footer>
  );
}
