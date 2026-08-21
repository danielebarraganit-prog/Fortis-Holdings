"use client";

import { useState } from "react";
import Link from "next/link";
import { topLevelUnits } from "@/config/units";
import { Container } from "@/components/ui/Container";

export function EcosystemDiagram() {
  const [activeSlug, setActiveSlug] = useState(topLevelUnits[0].slug);
  const active = topLevelUnits.find((u) => u.slug === activeSlug)!;

  return (
    <section className="border-b border-fortis-line py-24">
      <Container>
        <p className="text-xs uppercase tracking-widest2 text-fortis-accent">The Fortis Ecosystem</p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl text-fortis-heading md:text-4xl">
          One ecosystem. Six capabilities. One transformation partner.
        </h2>

        <div className="mt-14 grid gap-10 md:grid-cols-[1fr_1.2fr]">
          {/* Unit selector */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-2">
            {topLevelUnits.map((unit) => {
              const isActive = activeSlug === unit.slug;
              return (
                <button
                  key={unit.slug}
                  onClick={() => setActiveSlug(unit.slug)}
                  className="border p-4 text-left text-sm transition-colors"
                  style={{
                    borderColor: isActive ? `var(${unit.accentVar})` : "var(--fortis-line)",
                    backgroundColor: isActive ? `var(${unit.accentVar})` : "transparent",
                    color: isActive ? "var(--fortis-bg)" : "var(--fortis-body)",
                  }}
                  aria-pressed={isActive}
                >
                  <span className="block font-display text-base">{unit.name}</span>
                  <span className="mt-1 block text-xs opacity-80">{unit.descriptor}</span>
                </button>
              );
            })}
          </div>

          {/* Active unit detail */}
          <div className="border p-8 md:p-10" style={{ borderColor: `var(${active.accentVar})` }}>
            <span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: `var(${active.accentVar})` }} />
            <h3 className="mt-4 font-display text-2xl text-fortis-heading">{active.name}</h3>
            <p className="mt-1 text-sm uppercase tracking-widest2" style={{ color: `var(${active.accentVar})` }}>
              {active.positioning}
            </p>
            <p className="mt-5 text-base leading-relaxed text-fortis-body">{active.description}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {active.services.map((s) => (
                <li key={s} className="border border-fortis-line px-3 py-1 text-xs text-fortis-body">
                  {s}
                </li>
              ))}
            </ul>
            <Link
              href={active.cta.href}
              className="mt-8 inline-block border-b pb-0.5 text-sm text-fortis-heading hover:text-fortis-accent"
              style={{ borderColor: `var(${active.accentVar})` }}
            >
              {active.cta.label} →
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
