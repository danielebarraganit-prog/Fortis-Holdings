import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function ThankYouPage() {
  return (
    <section className="py-32 text-center">
      <Container>
        <p className="text-xs uppercase tracking-widest2 text-fortis-accent">Received</p>
        <h1 className="mt-4 font-display text-4xl text-fortis-heading">Thank you.</h1>
        <p className="mx-auto mt-6 max-w-md text-sm text-fortis-body">
          A member of the Fortis team will review your submission and follow up to schedule a conversation.
        </p>
        <div className="mt-10">
          <Button href="/">Return home</Button>
        </div>
      </Container>
    </section>
  );
}
