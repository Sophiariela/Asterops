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
    panelTitle: "A website that earns the click it asked for.",
    panelDescription:
      "Structured around the decision a visitor has to make, then built to load fast and stay editable.",
    problem:
      "A site that looks fine but converts nobody, cannot be updated without a developer, or falls apart on the phone where most visitors arrive.",
    how: "We structure the page around the decision a visitor has to make, build it in Next.js, and ship it with analytics and a working enquiry path from day one.",
    features: [
      "Structure built around one primary action",
      "Editable content, without a developer in the loop",
      "Analytics and a working enquiry path from day one",
      "Fast on real phones and real connections",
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
    panelTitle: "An online store built around your business.",
    panelDescription:
      "From product discovery to checkout, create a shopping experience designed to convert.",
    problem:
      "Selling through social posts, where the catalogue scrolls away, stock is tracked from memory, and every size question arrives as a direct message.",
    how: "Catalogue and product pages answer the buying questions up front, checkout runs through a real payment provider, and a sale moves stock without anyone retyping it.",
    features: [
      "Catalogue and product pages that answer buying questions",
      "Checkout wired to a real payment provider",
      "Stock that decrements when something sells",
      "Order notifications for you and the customer",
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
    panelTitle: "The software your team works inside every day.",
    panelDescription:
      "Shaped around how the operation actually runs, so the data lives in one place instead of six tabs.",
    problem:
      "The operation runs on spreadsheets, message threads and memory, so nobody can answer what happened last month without rebuilding it by hand.",
    how: "We map the real process first, model the data underneath it, then build the screens the team needs — admin and reporting included, not sold back to you later.",
    features: [
      "CRM and booking flows modelled on your real process",
      "Dashboards that answer questions without an export",
      "Inventory and orders kept in step with sales",
      "Admin and reporting included, not sold separately",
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
    panelTitle: "The work that should not need a person.",
    panelDescription:
      "Trace a workflow end to end, automate the genuinely repeatable steps, and leave the judgement calls to someone.",
    problem:
      "The same task gets done by hand several times a day, and every handoff between tools is a person copying data from one screen into another.",
    how: "We trace the workflow end to end, automate the steps that are genuinely repeatable, and leave the judgement calls to a person — with the escalation route written into the scope.",
    features: [
      "Triggers that fire on a form, a booking or a payment",
      "WhatsApp messaging through an approved provider",
      "Systems connected over documented APIs and webhooks",
      "An escalation route written into the scope",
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
    panelTitle: "An assistant with one job and a defined limit.",
    panelDescription:
      "Answers from your own material, acts where it is allowed to, and hands over to a person at the edge of its scope.",
    problem:
      "Repetitive enquiries arrive faster than anyone can answer them, and a generic chatbot answers confidently with things that are not true.",
    how: "The agent is grounded in your own material and given one job. Where it is allowed to act, it acts; at the edge of its scope it hands over to a person with the thread attached.",
    features: [
      "Grounded in your documentation, not general guesswork",
      "A defined task: triage, answer, qualify, schedule",
      "Handover to a person, with the thread attached",
      "Model provider chosen per project, via API",
    ],
    href: "/solutions/automation-ai/ai-business-agents",
    ctaLabel: "Explore AI agent solutions",
    solutionSlugs: ["ai-business-agents"],
  },
  {
    id: "custom",
    code: "06",
    name: "Custom Software & MVPs",
    blurb: "Custom applications, digital platforms, MVP development and software modernization.",
    panelTitle: "When nothing off the shelf fits the way you work.",
    panelDescription:
      "Phased deliberately: a first release that solves the sharpest problem, then additions on the same architecture.",
    problem:
      "Nothing off the shelf fits how the business actually works — or the thing that did fit was built years ago and now blocks every change.",
    how: "We phase it: a first release that solves the sharpest problem, then additions on the same architecture, so the next phase is an addition rather than a rewrite.",
    features: [
      "A data model that matches how the business is shaped",
      "An MVP scoped to prove one thing, not to impress",
      "Legacy systems replaced a slice at a time",
      "Architecture where phase two is an addition, not a rewrite",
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
