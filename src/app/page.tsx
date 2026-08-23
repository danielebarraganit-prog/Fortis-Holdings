import { Hero } from "@/components/hero/Hero";
import { EcosystemDiagram } from "@/components/ecosystem/EcosystemDiagram";
import { GlobalPresenceStrip } from "@/components/sections/GlobalPresenceStrip";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaBand } from "@/components/sections/CtaBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <EcosystemDiagram />
      <Testimonials />
      <GlobalPresenceStrip />
      <CtaBand headline="Ready to talk about what comes next?" />
    </>
  );
}
