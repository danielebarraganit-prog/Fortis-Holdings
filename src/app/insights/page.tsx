import { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Insights",
  description: "Fortis perspectives on healthcare strategy, finance, legal, leadership, AI and innovation.",
};

const categories = [
  "Healthcare",
  "Strategy",
  "Finance",
  "Legal",
  "Leadership",
  "AI",
  "Technology",
  "Longevity",
  "Sexual Wellness",
];

export default function InsightsPage() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <p className="text-xs uppercase tracking-widest2 text-fortis-accent">Fortis Insights</p>
        <h1 className="mt-4 max-w-2xl font-display text-4xl text-fortis-heading md:text-5xl">
          Perspective from across the ecosystem.
        </h1>
        <div className="mt-10 flex flex-wrap gap-2">
          {categories.map((c) => (
            <span key={c} className="border border-fortis-line px-3 py-1 text-xs text-fortis-body">
              {c}
            </span>
          ))}
        </div>
        <p className="mt-12 border border-dashed border-fortis-line p-8 text-sm text-fortis-body">
          First articles publish in Phase 5. No placeholder content is invented here — this section goes live once
          real Fortis research and executive briefs are ready.
        </p>
      </Container>
    </section>
  );
}
