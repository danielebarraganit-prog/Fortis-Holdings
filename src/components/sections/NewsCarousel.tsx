"use client";

import { useState } from "react";
import { NewsItem } from "@/config/news";

export function NewsCarousel({ items }: { items: NewsItem[] }) {
  const [index, setIndex] = useState(0);
  const item = items[index];

  return (
    <div className="border border-fortis-line">
      <div className="p-8 md:p-12">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-widest2 text-fortis-accent">{item.category}</span>
          <span className="text-xs text-fortis-muted">{item.publishedMonth}</span>
        </div>
        <h3 className="mt-4 font-display text-2xl text-fortis-heading md:text-3xl">{item.headline}</h3>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-fortis-body">{item.summary}</p>
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block border-b border-fortis-accent pb-0.5 text-sm text-fortis-accent hover:text-fortis-accent-soft"
        >
          Leer en {item.source} →
        </a>
      </div>

      <div className="flex items-center justify-between border-t border-fortis-line px-8 py-4 md:px-12">
        <div className="flex gap-2">
          {items.map((n, i) => (
            <button
              key={n.id}
              onClick={() => setIndex(i)}
              aria-label={`Ver noticia ${i + 1}`}
              aria-current={i === index}
              className="h-1.5 w-6 transition-colors"
              style={{ backgroundColor: i === index ? "var(--fortis-accent)" : "var(--fortis-line)" }}
            />
          ))}
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setIndex((index - 1 + items.length) % items.length)}
            className="text-sm text-fortis-body hover:text-fortis-accent"
            aria-label="Anterior"
          >
            ← Anterior
          </button>
          <button
            onClick={() => setIndex((index + 1) % items.length)}
            className="text-sm text-fortis-body hover:text-fortis-accent"
            aria-label="Siguiente"
          >
            Siguiente →
          </button>
        </div>
      </div>
    </div>
  );
}
