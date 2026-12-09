import type { ServiceArea } from "@/types";

/**
 * As seis frentes, como o cliente pergunta por elas.
 *
 * Fonte única: o mega menu, o explorador da home e o rodapé leem desta
 * lista. Mudou aqui, mudou nos três — era isso ou três taxonomias
 * divergindo até alguém notar que a home prometia quatro coisas e o menu
 * seis.
 *
 * `href` sempre aponta para rota que existe hoje (categoria ou solução do
 * catálogo). `solutionSlugs` são slugs reais de `Service`: é de lá que saem
 * a lista de soluções e as integrações mostradas, em vez de texto escrito
 * à mão aqui.
 */
export const serviceAreas: ServiceArea[] = [
  {
    id: "websites",
    code: "01",
    name: "Websites & Landing Pages",
    blurb: "Business websites, landing pages and digital experiences.",
    panelTitle: "Give your business a digital presence that works.",
    panelDescription:
      "A site structured around the decision a visitor has to make — then built to load fast and stay editable.",
    problem:
      "A site that looks fine but converts nobody, cannot be updated without a developer, or falls apart on the phone where most visitors arrive.",
    how: "We structure the page around the decision a visitor has to make, build it in Next.js, and ship it with analytics and a working enquiry path from day one.",
    capabilities: [
      "Page structure",
      "Content editing",
      "Analytics",
      "Enquiry capture",
      "Mobile performance",
    ],
    href: "/solutions/web-digital-experience",
    ctaLabel: "Explore website solutions",
    solutionSlugs: ["business-website-development", "landing-page-development"],
  },
  {
    id: "ecommerce",
    code: "02",
    name: "E-commerce Development",
    blurb: "Online stores, product catalogs, checkout and payment integrations.",
    panelTitle: "Your business, ready to sell online.",
    panelDescription:
      "Create an online shopping experience designed around your products, customers and operations.",
    problem:
      "Selling through social posts, where the catalogue scrolls away, stock is tracked from memory, and every size question arrives as a direct message.",
    how: "Catalogue and product pages answer the buying questions up front, checkout runs through a real payment provider, and a sale moves stock without anyone retyping it.",
    capabilities: [
      "Product catalog",
      "Shopping cart",
      "Checkout",
      "Payment integrations",
      "Order management",
    ],
    href: "/solutions/web-digital-experience/ecommerce-development",
    ctaLabel: "Explore e-commerce solutions",
    solutionSlugs: ["ecommerce-development"],
  },
  {
    id: "business-software",
    code: "03",
    name: "Business Software",
    blurb: "CRM, booking systems, dashboards, inventory and internal management platforms.",
    panelTitle: "Bring your operations together in one system.",
    panelDescription:
      "One place for the work that is currently spread across spreadsheets, message threads and memory.",
    problem:
      "The operation runs on spreadsheets, message threads and memory, so nobody can answer what happened last month without rebuilding it by hand.",
    how: "We map the real process first, model the data underneath it, then build the screens the team needs — admin and reporting included, not sold back to you later.",
    capabilities: [
      "CRM",
      "Booking & scheduling",
      "Dashboards",
      "Inventory & orders",
      "Admin & reporting",
    ],
    href: "/solutions/business-software",
    ctaLabel: "Explore business software",
    solutionSlugs: [
      "crm-client-management",
      "booking-scheduling-systems",
      "business-operations-dashboard",
      "project-workflow-management",
      "inventory-order-management",
    ],
  },
  {
    id: "automation",
    code: "04",
    name: "Automation & Integrations",
    blurb: "Business workflows, WhatsApp automation, APIs and third-party integrations.",
    panelTitle: "Spend less time repeating tasks.",
    panelDescription:
      "Trace a workflow end to end, automate what genuinely repeats, and leave the judgement calls to a person.",
    problem:
      "The same task gets done by hand several times a day, and every handoff between tools is a person copying data from one screen into another.",
    how: "We trace the workflow end to end, automate the steps that are genuinely repeatable, and leave the judgement calls to a person — with the escalation route written into the scope.",
    capabilities: [
      "Triggers",
      "Automated actions",
      "WhatsApp messaging",
      "API integrations",
      "Human escalation",
    ],
    href: "/solutions/automation-ai",
    ctaLabel: "Explore automation solutions",
    solutionSlugs: [
      "business-workflow-automation",
      "whatsapp-business-automation",
      "api-system-integrations",
    ],
  },
  {
    id: "ai-agents",
    code: "05",
    name: "AI Agents",
    blurb: "Task-specific AI assistants, customer support automation and business workflows.",
    panelTitle: "An assistant for the questions you answer all day.",
    panelDescription:
      "Grounded in your own material, given one job, and handing over to a person at the edge of its scope.",
    problem:
      "Repetitive enquiries arrive faster than anyone can answer them, and a generic chatbot answers confidently with things that are not true.",
    how: "The agent is grounded in your own material and given one job. Where it is allowed to act, it acts; at the edge of its scope it hands over to a person with the thread attached.",
    capabilities: [
      "Scoped task",
      "Your knowledge base",
      "Conversation handling",
      "Classification",
      "Handover to a person",
    ],
    href: "/solutions/automation-ai/ai-business-agents",
    ctaLabel: "Explore AI agent solutions",
    solutionSlugs: ["ai-business-agents"],
  },
  {
    id: "custom",
    code: "06",
    name: "Custom Development",
    blurb: "Custom applications, MVPs and software modernization.",
    panelTitle: "Build the software your business actually needs.",
    panelDescription:
      "Phased deliberately: a first release that solves the sharpest problem, then additions on the same architecture.",
    problem:
      "Nothing off the shelf fits how the business actually works — or the thing that did fit was built years ago and now blocks every change.",
    how: "We phase it: a first release that solves the sharpest problem, then additions on the same architecture, so the next phase is an addition rather than a rewrite.",
    capabilities: [
      "Data modelling",
      "MVP scoping",
      "Custom platforms",
      "System modernization",
      "Phased delivery",
    ],
    href: "/solutions/custom-software-development",
    ctaLabel: "Explore custom development",
    solutionSlugs: [
      "custom-business-software",
      "mvp-development",
      "system-modernization",
      "web-application-development",
    ],
  },
];

/** Busca por id, para o painel do mega menu e o explorador da home. */
export function findServiceArea(id: string): ServiceArea | undefined {
  return serviceAreas.find((area) => area.id === id);
}
