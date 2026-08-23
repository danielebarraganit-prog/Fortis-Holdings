export type NewsItem = {
  id: string;
  category: string;
  headline: string;
  summary: string;
  source: string;
  url: string;
  publishedMonth: string; // e.g. "January 2026" — shown so readers know it's current
};

// UPDATE MONTHLY: replace these 3 items with fresh, real, sourced news.
// Never invent a headline, summary, or source — this section's credibility
// depends on every item being a real, linkable article.
export const newsletterMonth = "August 2026";

export const newsItems: NewsItem[] = [
  {
    id: "colombia-public-health",
    category: "Colombia",
    headline: "Colombia refuerza la prevención de enfermedades crónicas",
    summary:
      "Autoridades de salud en Colombia iniciaron 2026 con un llamado a fortalecer hábitos saludables, citando evidencia internacional reciente sobre cómo la actividad física regular y una alimentación balanceada reducen el riesgo cardiovascular y metabólico.",
    source: "Noticias Vital",
    url: "https://noticiasvital.com/2026/01/06/refuerza-colombia-la-salud-publica-en-2026-con-alertas-cientificas-y-recomendaciones-clave-para-prevenir-enfermedades-cronicas/",
    publishedMonth: "January 2026",
  },
  {
    id: "peptides-longevity-research",
    category: "Peptide Research",
    headline: "Los péptidos ganan terreno en la investigación sobre longevidad",
    summary:
      "Un estudio del Instituto Indio de Tecnología de Hyderabad, publicado en la revista Database (Oxford University Press) y basado en la plataforma AagingBase, identificó péptidos con potencial para actuar sobre rutas biológicas del envejecimiento celular y metabólico.",
    source: "Infobae",
    url: "https://www.infobae.com/salud/2025/09/25/que-son-los-peptidos-y-como-estan-revolucionando-la-medicina-de-la-longevidad/",
    publishedMonth: "September 2025",
  },
  {
    id: "longevity-leaders-2026",
    category: "Precision Medicine & Longevity",
    headline: "TIME reconoce a los referentes globales de la longevidad 2026",
    summary:
      "La revista TIME publicó su lista Longevity Leaders 2026 con doce científicos y médicos que impulsan la investigación sobre envejecimiento saludable — desde reprogramación celular hasta medicina preventiva — reflejando el crecimiento acelerado de este campo.",
    source: "Infobae",
    url: "https://www.infobae.com/salud/ciencia/2026/08/20/time-eligio-a-los-12-referentes-de-la-longevidad-en-su-edicion-2026/",
    publishedMonth: "August 2026",
  },
];
