import { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { EcosystemDiagram } from "@/components/ecosystem/EcosystemDiagram";
import { CtaBand } from "@/components/sections/CtaBand";
import { topLevelUnits } from "@/config/units";

export const metadata: Metadata = {
  title: "The Ecosystem",
  description: "Every Fortis unit, and how they work together.",
};

export default function EcosystemPage() {
  return (
    <>
      <section className="border-b border-fortis-line py-24 md:py-32">
        <Container>
          <p className="text-xs uppercase tracking-widest2 text-fortis-accent">The Ecosystem</p>
          <h1 className="mt-4 max-w-2xl font-display text-4xl text-fortis-heading md:text-5xl">
            One ecosystem. Multiple capabilities. One transformation partner.
          </h1>
        </Container>
      </section>

      <EcosystemDiagram />

      <section className="border-b border-fortis-line py-20">
        <Container className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {topLevelUnits.map((u) => (
            <Link
              key={u.slug}
              href={`/${u.slug}`}
              className="border border-fortis-line p-8 transition-colors hover:border-fortis-accent"
            >
              <span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: `var(${u.accentVar})` }} />
              <p className="mt-4 font-display text-xl text-fortis-heading">{u.name}</p>
              <p className="mt-2 text-sm text-fortis-body">{u.descriptor}</p>
            </Link>
          ))}
        </Container>
      </section>

      <CtaBand headline="See where Fortis fits in your organization." />
    </>
  );
}
