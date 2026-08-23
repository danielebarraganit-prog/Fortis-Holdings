import Link from "next/link";
import { Unit, getSubUnits, units } from "@/config/units";
import { getTestimonialsForUnit } from "@/config/testimonials";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/sections/CtaBand";
import { Testimonials } from "@/components/sections/Testimonials";

export function UnitPageTemplate({ unit }: { unit: Unit }) {
  const subUnits = getSubUnits(unit.slug);
  const unitTestimonials = getTestimonialsForUnit(unit.slug);
  const crossSell = units.filter((u) => u.slug !== unit.slug && !u.parentSlug && u.parentSlug !== unit.slug).slice(0, 3);

  return (
    <>
      <section className="border-b border-fortis-line py-24 md:py-32" style={{ borderTopColor: `var(${unit.accentVar})`, borderTopWidth: 3 }}>
        <Container>
          <p className="text-xs uppercase tracking-widest2" style={{ color: `var(${unit.accentVar})` }}>
            {unit.descriptor}
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl text-fortis-heading md:text-5xl">{unit.positioning}</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-fortis-body md:text-lg">{unit.description}</p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href={unit.cta.href === `/${unit.slug}` ? "/contact" : unit.cta.href}>{unit.cta.label}</Button>
            <Button href="/contact" variant="secondary">
              Request a Private Consultation
            </Button>
          </div>
        </Container>
      </section>

      <section className="border-b border-fortis-line py-20">
        <Container>
          <p className="text-xs uppercase tracking-widest2 text-fortis-accent">Capabilities</p>
          <div className="mt-8 grid gap-px border border-fortis-line bg-fortis-line sm:grid-cols-2 lg:grid-cols-4">
            {unit.services.map((service) => (
              <div key={service} className="bg-fortis-bg p-6">
                <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ backgroundColor: `var(${unit.accentVar})` }} />
                <p className="mt-4 text-sm text-fortis-body">{service}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {subUnits.length > 0 && (
        <section className="border-b border-fortis-line py-20">
          <Container>
            <p className="text-xs uppercase tracking-widest2 text-fortis-accent">Under {unit.name}</p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {subUnits.map((sub) => (
                <Link
                  key={sub.slug}
                  href={`/${unit.slug}/${sub.slug}`}
                  className="border border-fortis-line p-8 transition-colors hover:border-fortis-accent"
                >
                  <p className="font-display text-xl text-fortis-heading">{sub.name}</p>
                  <p className="mt-2 text-sm text-fortis-body">{sub.descriptor}</p>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      {crossSell.length > 0 && (
        <section className="border-b border-fortis-line py-20">
          <Container>
            <p className="text-xs uppercase tracking-widest2 text-fortis-accent">Related capabilities</p>
            <p className="mt-3 max-w-xl text-sm text-fortis-body">
              Most challenges in this area aren&apos;t isolated. Fortis units work together when it matters.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {crossSell.map((u) => (
                <Link
                  key={u.slug}
                  href={`/${u.slug}`}
                  className="border border-fortis-line px-4 py-2 text-sm text-fortis-body hover:border-fortis-accent hover:text-fortis-accent"
                >
                  {u.name} →
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      {unitTestimonials.length > 0 && <Testimonials items={unitTestimonials} showComingSoon={false} />}

      <CtaBand headline={unit.cta.label} />
    </>
  );
}
