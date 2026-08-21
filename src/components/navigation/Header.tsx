"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { brand } from "@/config/brand";
import { primaryNav } from "@/config/navigation";
import { Container } from "@/components/ui/Container";

export function Header() {
  const [open, setOpen] = useState(false);
  const [ecosystemOpen, setEcosystemOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-fortis-line bg-fortis-bg/95 backdrop-blur">
      <Container className="flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/brand/fortis-mark.png" alt="" width={36} height={16} className="h-4 w-auto" priority />
          <span className="font-display text-lg tracking-widest2 text-fortis-heading">
            {brand.shortName.toUpperCase()}
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {primaryNav.map((item) =>
            item.children ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setEcosystemOpen(true)}
                onMouseLeave={() => setEcosystemOpen(false)}
              >
                <button
                  className="text-sm text-fortis-body hover:text-fortis-accent"
                  aria-expanded={ecosystemOpen}
                  aria-haspopup="true"
                >
                  {item.label}
                </button>
                {ecosystemOpen && (
                  <div className="absolute left-0 top-full w-64 border border-fortis-line bg-fortis-bg-raised py-2 shadow-xl">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2 text-sm text-fortis-body hover:bg-fortis-bg hover:text-fortis-accent"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link key={item.href} href={item.href} className="text-sm text-fortis-body hover:text-fortis-accent">
                {item.label}
              </Link>
            )
          )}
          <Link
            href={brand.globalCta.href}
            className="border border-fortis-accent px-5 py-2 text-sm text-fortis-accent hover:bg-fortis-accent hover:text-fortis-bg"
          >
            {brand.globalCta.label}
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
        >
          <span className="block h-px w-6 bg-fortis-heading" />
          <span className="mt-1.5 block h-px w-6 bg-fortis-heading" />
        </button>
      </Container>

      {/* Mobile nav */}
      {open && (
        <nav className="border-t border-fortis-line bg-fortis-bg md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {primaryNav.map((item) => (
              <div key={item.href}>
                <Link
                  href={item.href}
                  className="block py-2 text-sm text-fortis-body"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="ml-4 flex flex-col gap-1 border-l border-fortis-line pl-4">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="py-1 text-sm text-fortis-muted"
                        onClick={() => setOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </Container>
        </nav>
      )}
    </header>
  );
}
