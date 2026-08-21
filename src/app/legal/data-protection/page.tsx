import { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = { title: "Data Protection" };

export default function Page() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <h1 className="font-display text-4xl text-fortis-heading">Data Protection</h1>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-fortis-body">
          Placeholder — legal text for this page must be drafted and reviewed by counsel before launch (see
          brief section 34). Do not publish this route until real policy language is in place.
        </p>
      </Container>
    </section>
  );
}
