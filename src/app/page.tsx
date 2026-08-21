import { Hero } from "@/components/hero/Hero";
import { EcosystemDiagram } from "@/components/ecosystem/EcosystemDiagram";
import { GlobalPresenceStrip } from "@/components/sections/GlobalPresenceStrip";
import { CtaBand } from "@/components/sections/CtaBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <EcosystemDiagram />
      <GlobalPresenceStrip />
      <CtaBand headline="Ready to talk about what comes next?" />
    </>
  );
}
