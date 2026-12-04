import type { CtaLink } from "./common";

/**
 * Introdução de seção.
 *
 * `description` é opcional de propósito: na home a redução de 2026-12 tirou o
 * parágrafo de apoio de quase toda seção — título e olho bastam, e o texto
 * longo vive na página interna do assunto.
 */
export interface SectionIntro {
  eyebrow: string;
  title: string;
  description?: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ValueItem {
  title: string;
  description: string;
}

/**
 * Copy da home — cinco blocos.
 *
 * hero → o que fazemos → trabalho selecionado → como trabalhamos → fechamento.
 * Catálogo completo em /solutions, projeto em /projects, dúvida na página da
 * solução. A home não repete nenhum dos três.
 */
export interface HomeContent {
  hero: {
    headline: string;
    description: string;
    primaryCta: CtaLink;
    secondaryCta: CtaLink;
  };
  whatWeDo: SectionIntro;
  selectedWork: SectionIntro;
  process: SectionIntro & { steps: ProcessStep[] };
  finalCta: {
    title: string;
    description: string;
    primaryCta: CtaLink;
    secondaryCta: CtaLink;
  };
}

export interface AboutContent {
  hero: { eyebrow: string; headline: string; description: string };
  mission: { eyebrow: string; title: string; description: string };
  capabilities: ValueItem[];
  principles: ValueItem[];
  closingCta: {
    title: string;
    description: string;
    primaryCta: CtaLink;
    secondaryCta: CtaLink;
  };
}

export interface ContactContent {
  hero: { eyebrow: string; headline: string; description: string };
  info: { label: string; value: string }[];
}

/** Modelos comerciais, explicados para o cliente na página da solução. */
export interface CommercialModelCopy {
  label: string;
  description: string;
}
