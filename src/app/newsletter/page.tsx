import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { NewsCarousel } from "@/components/sections/NewsCarousel";
import { newsItems, newsletterMonth } from "@/config/news";

export const metadata: Metadata = {
  title: "Newsletter",
  description: "Fortis Newsletter — healthcare, peptide research and precision medicine, updated monthly.",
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

export default function NewsletterPage() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <p className="text-xs uppercase tracking-widest2 text-fortis-accent">Fortis Newsletter · {newsletterMonth}</p>
        <h1 className="mt-4 max-w-2xl font-display text-4xl text-fortis-heading md:text-5xl">
          What&apos;s moving in healthcare this month.
        </h1>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-fortis-body">
          Three stories worth your five minutes — refreshed monthly. Real sources, linked, so you can go deeper.
        </p>

        <div className="mt-12">
          <NewsCarousel items={newsItems} />
        </div>

        <div className="mt-16 flex flex-wrap gap-2">
          {categories.map((c) => (
            <span key={c} className="border border-fortis-line px-3 py-1 text-xs text-fortis-muted">
              {c}
            </span>
          ))}
        </div>
        <p className="mt-8 border border-dashed border-fortis-line p-6 text-sm text-fortis-muted">
          Longer-form Fortis research and executive briefs join this page in Phase 5. Everything published here is
          sourced and linked — nothing is invented.
        </p>
      </Container>
    </section>
  );
}
