import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Request a strategic conversation with Fortis.",
};

export default function ContactPage() {
  return (
    <section className="py-24 md:py-32">
      <Container className="grid gap-16 md:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="text-xs uppercase tracking-widest2 text-fortis-accent">Contact</p>
          <h1 className="mt-4 font-display text-4xl text-fortis-heading">Request a Strategic Conversation</h1>
          <p className="mt-6 text-sm leading-relaxed text-fortis-body">
            Tell us about your organization and what you&apos;re facing. A member of the Fortis team will follow up
            to schedule an executive conversation — not a sales call.
          </p>
        </div>

        <ContactForm />
      </Container>
    </section>
  );
}
