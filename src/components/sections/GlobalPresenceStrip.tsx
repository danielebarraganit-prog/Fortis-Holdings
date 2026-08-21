import { locations } from "@/config/locations";
import { Container } from "@/components/ui/Container";

export function GlobalPresenceStrip() {
  return (
    <section className="border-b border-fortis-line py-20">
      <Container>
        <p className="text-xs uppercase tracking-widest2 text-fortis-accent">Global Presence</p>
        <h2 className="mt-4 max-w-xl font-display text-2xl text-fortis-heading md:text-3xl">
          Global perspective. Local intelligence.
        </h2>
        <div className="mt-10 grid gap-8 border-t border-fortis-line pt-10 sm:grid-cols-3">
          {locations.map((loc) => (
            <div key={loc.city}>
              <p className="font-display text-xl text-fortis-heading">{loc.city}</p>
              <p className="mt-1 text-sm text-fortis-body">{loc.region}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
