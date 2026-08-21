import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/sections/CtaBand";
import { locations } from "@/config/locations";

export const metadata: Metadata = {
  title: "Global Presence",
  description: "Fortis's strategic presence across the US, Europe and LATAM.",
};

export default function GlobalPresencePage() {
  return (
    <>
      <section className="border-b border-fortis-line py-24 md:py-32">
        <Container>
          <p className="text-xs uppercase tracking-widest2 text-fortis-accent">Global Presence</p>
          <h1 className="mt-4 max-w-2xl font-display text-4xl text-fortis-heading md:text-5xl">
            Global perspective. Local intelligence.
          </h1>
        </Container>
      </section>

      <section className="border-b border-fortis-line py-20">
        <Container className="grid gap-12 sm:grid-cols-3">
          {locations.map((loc) => (
            <div key={loc.city} className="border-t border-fortis-accent pt-6">
              <p className="font-display text-2xl text-fortis-heading">{loc.city}</p>
              <p className="mt-1 text-sm text-fortis-body">{loc.region}</p>
              <p className="mt-4 text-xs uppercase tracking-widest2 text-fortis-accent">Strategic presence</p>
            </div>
          ))}
        </Container>
      </section>

      <CtaBand headline="Reach Fortis wherever you operate." />
    </>
  );
}
