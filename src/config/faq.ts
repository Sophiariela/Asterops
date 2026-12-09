import type { FaqCategory } from "@/types";

/**
 * Categorias da página de dúvidas.
 *
 * O `id` é exatamente o valor gravado em `FaqEntry.category`, então o painel
 * escolhe de uma lista fechada e a página agrupa sem adivinhar.
 *
 * A página renderiza só categoria que tem pergunta publicada. "Development
 * process" nasce vazia de propósito: o processo já está explicado, em três
 * etapas navegáveis, na home — escrever uma resposta de FAQ repetindo aquilo
 * seria conteúdo de enchimento, e inventar política comercial que ainda não
 * existe é o que o briefing proíbe.
 */
export const faqCategories: FaqCategory[] = [
  {
    id: "SERVICES",
    name: "Services",
    description: "What the studio builds, and what it does not.",
  },
  {
    id: "PROCESS",
    name: "Development process",
    description: "How a project runs from first call to handover.",
  },
  {
    id: "PRICING",
    name: "Pricing & proposals",
    description: "How work is quoted, and what a number depends on.",
  },
  {
    id: "TIMELINES",
    name: "Project timelines",
    description: "How long things take, and what moves the date.",
  },
  {
    id: "SUPPORT",
    name: "Maintenance & support",
    description: "What happens after the project is live.",
  },
  {
    id: "INTEGRATIONS",
    name: "Integrations",
    description: "Connecting to payment providers, messaging and existing systems.",
  },
];

/** Valor padrão de entrada ainda não categorizada. */
export const FAQ_FALLBACK_CATEGORY = "SERVICES";

export const faqCategoryIds = faqCategories.map((category) => category.id);

export function findFaqCategory(id: string): FaqCategory | undefined {
  return faqCategories.find((category) => category.id === id);
}
