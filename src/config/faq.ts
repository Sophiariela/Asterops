import type { FaqCategory } from "@/types";

/**
 * Categorias da pagina de duvidas.
 *
 * O `id` e exatamente o valor gravado em `FaqEntry.category`, entao o painel
 * escolhe de uma lista fechada e a pagina agrupa sem adivinhar.
 *
 * A pagina mostra so categoria que tem pergunta publicada: categoria vazia
 * nao vira secao, e muito menos vira resposta inventada para preencher.
 */
export const faqCategories: FaqCategory[] = [
  {
    id: "GENERAL",
    name: "General Questions",
    description: "What the studio is, and how to start.",
  },
  {
    id: "WEB_ECOMMERCE",
    name: "Websites & E-commerce",
    description: "Sites, storefronts, and what selling online actually involves.",
  },
  {
    id: "CUSTOM_SOFTWARE",
    name: "Custom Software",
    description: "Bespoke systems, MVPs, and modernising what you already run.",
  },
  {
    id: "AUTOMATION_AI",
    name: "Automation & AI",
    description: "Workflows, integrations, and agents with a defined job.",
  },
  {
    id: "PRICING_PROJECTS",
    name: "Pricing & Projects",
    description: "How work is quoted, scoped and sequenced.",
  },
  {
    id: "MAINTENANCE_SUPPORT",
    name: "Maintenance & Support",
    description: "What happens once it is live.",
  },
];

/** Valor padrao de entrada ainda nao categorizada. */
export const FAQ_FALLBACK_CATEGORY = "GENERAL";

export const faqCategoryIds = faqCategories.map((category) => category.id);

export function findFaqCategory(id: string): FaqCategory | undefined {
  return faqCategories.find((category) => category.id === id);
}
