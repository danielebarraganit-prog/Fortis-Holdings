import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "Fortis Transformation System",
  description: "How Fortis structures a healthcare transformation engagement.",
};

const stages = [
  "Discover",
  "Diagnose",
  "Design",
  "Transform",
  "Implement",
  "Measure",
  "Scale",
];

export default function TransformationPage() {
  return (
    <>
      <section className="border-b border-fortis-line py-24 md:py-32">
        <Container>
          <p className="text-xs uppercase tracking-widest2 text-fortis-accent">Fortis Transformation System™</p>
          <h1 className="mt-4 max-w-2xl font-display text-4xl text-fortis-heading md:text-5xl">
            Transformation, as an integrated system — not a stack of hours.
          </h1>
        </Container>
      </section>

      <section className="border-b border-fortis-line py-20">
        <Container>
          <ol className="grid gap-px border border-fortis-line bg-fortis-line sm:grid-cols-2 lg:grid-cols-4">
            {stages.map((stage, i) => (
              <li key={stage} className="bg-fortis-bg-raised p-6">
                <span className="text-xs text-fortis-body">0{i + 1}</span>
                <p className="mt-2 font-display text-lg text-fortis-heading">{stage}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-2xl text-sm text-fortis-body">
            Objectives, deliverables and specialists for each stage are defined per engagement — this page will
            expand with detail as the Fortis methodology documentation is finalized (Phase 5).
          </p>
        </Container>
      </section>

      <CtaBand headline="Start a transformation conversation." />
    </>
  );
}
