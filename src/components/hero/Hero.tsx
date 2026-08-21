import { brand } from "@/config/brand";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="border-b border-fortis-line py-28 md:py-40">
      <Container>
        <p className="reveal flex items-center gap-4 text-xs uppercase tracking-widest2 text-fortis-accent">
          <span className="h-px w-10 bg-fortis-accent" />
          Healthcare Transformation Holding · Miami · Malta · Medellín
        </p>
        <h1 className="reveal mt-8 max-w-4xl font-display text-4xl leading-[1.1] text-fortis-heading md:text-6xl">
          Transforming Healthcare.
          <br />
          Building <em className="font-display italic text-fortis-accent-soft">what comes next.</em>
        </h1>
        <p
          className="reveal mt-8 max-w-2xl text-base leading-relaxed text-fortis-body md:text-lg"
          style={{ animationDelay: "0.15s" }}
        >
          {brand.heroSubheadline}
        </p>
        <div className="reveal mt-10 flex flex-col gap-4 sm:flex-row" style={{ animationDelay: "0.3s" }}>
          <Button href={brand.primaryCta.href} variant="primary">
            {brand.primaryCta.label}
          </Button>
          <Button href={brand.secondaryCta.href} variant="secondary">
            {brand.secondaryCta.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
