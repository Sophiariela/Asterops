import type { ClientSegment } from "@/types";

/**
 * Quem a Aster atende.
 *
 * Cada segmento descreve um problema operacional real e o que o estúdio
 * desenvolveria para ele. `example` é aplicação prática descrita em termos
 * genéricos — nenhum cliente é nomeado, nenhum resultado é afirmado e
 * nenhum case é inventado, porque não existe versão verificável disso.
 *
 * `relatedAreaIds` liga o segmento às frentes de `services.ts`, para o
 * painel mostrar serviço de verdade em vez de repetir a própria descrição.
 */
export const clientSegments: ClientSegment[] = [
  {
    id: "local-service",
    code: "01",
    name: "Local & Service Businesses",
    blurb: "Local operators and service providers who need presence, scheduling and automation.",
    challenge:
      "Managing appointments, customer inquiries and daily operations across several disconnected tools.",
    solution:
      "An integrated digital experience with online booking, automated communication and business management in one place.",
    example:
      "A studio takes bookings on its own site, the slot is held so it cannot be double-sold, a confirmation and a reminder go out on their own, and the week's schedule is one screen instead of a message thread.",
    relatedAreaIds: ["websites", "business-software", "automation"],
    ctaLabel: "Explore solutions for service businesses",
  },
  {
    id: "retail-ecommerce",
    code: "02",
    name: "Retail & E-commerce",
    blurb: "Brands and shops that need to sell online and run the operation behind it.",
    challenge:
      "Selling through social posts, where the catalogue scrolls away and stock is tracked from memory.",
    solution:
      "A storefront with a real catalogue and checkout, connected to stock and order management so selling and fulfilling stay in step.",
    example:
      "A product sells, the payment is confirmed against the provider's record, stock drops by one, a receipt goes out, and the figure appears in the operations view without a spreadsheet.",
    relatedAreaIds: ["ecommerce", "business-software", "automation"],
    ctaLabel: "Explore solutions for retail",
  },
  {
    id: "hospitality-wellness",
    code: "03",
    name: "Hospitality & Wellness",
    blurb: "Hotels, clubs, experiences and gyms that run on reservations and capacity.",
    challenge:
      "Availability is finite and perishable, and reservations arrive through channels that do not know about each other.",
    solution:
      "A reservation system that holds real capacity, takes deposits where needed, and gives staff one view of the day.",
    example:
      "A guided experience is bookable online against genuine availability, a deposit is collected at the point of booking, and the staff view shows who is coming and who is covering it.",
    relatedAreaIds: ["business-software", "websites", "automation"],
    ctaLabel: "Explore solutions for hospitality",
  },
  {
    id: "startups-founders",
    code: "04",
    name: "Startups & Founders",
    blurb: "Founders who need an MVP, a platform or a first product in front of real users.",
    challenge:
      "There is an idea and a deadline, and no evidence yet about which part of it people will actually use.",
    solution:
      "An MVP scoped to prove one flow end to end, deployed with real data and analytics, then extended by what usage shows.",
    example:
      "One journey ships with authentication only where the proof needs it; the next build targets where people actually stopped, rather than the original wishlist.",
    relatedAreaIds: ["custom", "websites", "ai-agents"],
    ctaLabel: "Explore solutions for founders",
  },
  {
    id: "growing-businesses",
    code: "05",
    name: "Growing Businesses",
    blurb: "Companies modernizing processes, connecting tools and automating operations.",
    challenge:
      "The systems that fit a smaller operation now block every change, and people move data between them by hand.",
    solution:
      "Integration and automation across what already exists, with legacy pieces replaced a slice at a time instead of in one switchover.",
    example:
      "A capability moves onto new architecture while the old system keeps serving, data migrates under a reversible plan, and the handoffs that were manual become triggers.",
    relatedAreaIds: ["automation", "custom", "business-software"],
    ctaLabel: "Explore solutions for growing businesses",
  },
  {
    id: "professional-services",
    code: "06",
    name: "Professional Services",
    blurb: "Firms billing for expertise, where the admin around the work eats the margin.",
    challenge:
      "Client intake, scheduling, documents and billing live in separate tools, and the handovers between them are done by a person who could be doing billable work.",
    solution:
      "A client portal and internal system that carries an engagement from enquiry to invoice, with the repetitive steps automated and the records in one place.",
    example:
      "An enquiry becomes a client record, the kickoff is scheduled against real availability, documents attach to the engagement, and the time spent re-keying data goes back into the work.",
    relatedAreaIds: ["business-software", "automation", "custom"],
    ctaLabel: "Explore solutions for professional services",
  },
];

export function findSegment(id: string): ClientSegment | undefined {
  return clientSegments.find((segment) => segment.id === id);
}
