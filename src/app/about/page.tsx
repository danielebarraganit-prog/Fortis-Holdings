import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/sections/CtaBand";
import { brand } from "@/config/brand";

export const metadata: Metadata = {
  title: "About Fortis",
  description: `About ${brand.name}: philosophy, model and healthcare focus.`,
};

const pillars = [
  {
    heading: "Why Fortis exists",
    body: "Healthcare organizations don't fail from a single weak function — they fail at the seams between strategy, finance, legal, leadership and technology. Fortis was built to own those seams, not just the pieces on either side.",
  },
  {
    heading: "Operating model",
    body: "Fortis operates as a holding: each unit has its own expertise and accountability, coordinated through a shared governance and delivery system so engagements move as one transformation, not six separate vendors.",
  },
  {
    heading: "Healthcare focus",
    body: "Every unit inside Fortis is built around the realities of healthcare organizations specifically — regulatory weight, clinical stakes, and the pace at which institutions can actually change.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-fortis-line py-24 md:py-32">
        <Container>
          <p className="text-xs uppercase tracking-widest2 text-fortis-accent">About Fortis</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl text-fortis-heading md:text-5xl">
            A holding built for one industry, integrated across every function it needs.
          </h1>
        </Container>
      </section>

      <section className="border-b border-fortis-line py-20">
        <Container className="grid gap-12 md:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.heading}>
              <h2 className="font-display text-xl text-fortis-heading">{p.heading}</h2>
              <p className="mt-4 text-sm leading-relaxed text-fortis-body">{p.body}</p>
            </div>
          ))}
        </Container>
      </section>

      <CtaBand headline="Talk to Fortis about your organization." />
    </>
  );
}
