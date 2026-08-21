import { brand } from "@/config/brand";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function CtaBand({
  headline = "Ready to talk about what comes next?",
}: {
  headline?: string;
}) {
  return (
    <section className="bg-fortis-bg-raised py-24">
      <Container className="flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
        <h2 className="max-w-xl font-display text-3xl text-fortis-heading md:text-4xl">{headline}</h2>
        <Button href={brand.globalCta.href} variant="primary">
          {brand.globalCta.label}
        </Button>
      </Container>
    </section>
  );
}
