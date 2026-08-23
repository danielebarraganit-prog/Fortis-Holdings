import { Testimonial, testimonials as allTestimonials } from "@/config/testimonials";
import { Container } from "@/components/ui/Container";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-label={`${rating} de 5 estrellas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < rating ? "text-fortis-accent" : "text-fortis-line"}>
          ★
        </span>
      ))}
    </div>
  );
}

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <div className="flex flex-col border border-fortis-line p-8">
      <Stars rating={t.rating} />
      <p className="mt-6 flex-1 text-sm leading-relaxed text-fortis-body">&ldquo;{t.quote}&rdquo;</p>
      <div className="mt-6 border-t border-fortis-line pt-4">
        <p className="font-display text-lg text-fortis-heading">{t.organization}</p>
        <p className="mt-1 text-xs uppercase tracking-widest2 text-fortis-muted">
          {t.descriptor} · {t.location}
        </p>
      </div>
    </div>
  );
}

export function Testimonials({
  items = allTestimonials,
  showComingSoon = true,
}: {
  items?: Testimonial[];
  showComingSoon?: boolean;
}) {
  if (items.length === 0) return null;

  return (
    <section className="border-b border-fortis-line py-24">
      <Container>
        <p className="text-xs uppercase tracking-widest2 text-fortis-accent">Client Voices</p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl text-fortis-heading md:text-4xl">
          Institutions that have worked with Fortis.
        </h2>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {items.map((t) => (
            <TestimonialCard key={t.id} t={t} />
          ))}
        </div>
        {showComingSoon && (
          <p className="mt-8 border border-dashed border-fortis-line p-6 text-sm text-fortis-muted">
            More testimonials from professional and international clients coming soon — this section grows as new
            engagements are completed. No testimonial is published here without the client&apos;s own words and
            authorization.
          </p>
        )}
      </Container>
    </section>
  );
}
