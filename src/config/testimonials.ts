export type Testimonial = {
  id: string;
  organization: string; // anonymized per client agreement
  descriptor: string;
  location: string;
  quote: string;
  rating: 1 | 2 | 3 | 4 | 5;
  unitSlugs: string[]; // which Fortis units this client worked with
};

export const testimonials: Testimonial[] = [
  {
    id: "e-casa",
    organization: "E-Casa",
    descriptor: "IPS de Salud Domiciliaria",
    location: "Medellín, Colombia",
    quote:
      "Agradecemos profundamente a Fortis y su consultor WellFinance Business Advisor y Strategic Business Intelligence por el apoyo y la estrategia planteada para nuestra institución; realmente estábamos sin dirección y el re-enfoque que nos dieron fue la catapulta para ser lo que hoy logramos, otra unidad de negocio, rentabilidad del 44%, sede y alianza internacional. Continuamos trabajando de la mano con sus asesorías y seguimiento. Gracias por el apoyo y su gestión.",
    rating: 4,
    unitSlugs: ["wellfinance", "strategic-business-intelligence"],
  },
  {
    id: "h-center",
    organization: "H-Center",
    descriptor: "Centro de Medicina Integrativa",
    location: "Medellín, Colombia",
    quote:
      "Estamos creciendo en este mercado de la salud gracias a la estrategia de Fortis, su Ecosistema Corporativo permite que instituciones como la nuestra que quieren dirección y están iniciando estemos tranquilos, lograr puntos de equilibrio antes de lo esperado es gratificante y genera tranquilidad. Su enfoque en Alta Dirección le da un aire y permite contactar una red de alianzas internacionales para diversificar el negocio.",
    rating: 5,
    unitSlugs: ["strategic-business-intelligence"],
  },
];

export const getTestimonialsForUnit = (unitSlug: string) =>
  testimonials.filter((t) => t.unitSlugs.includes(unitSlug));
