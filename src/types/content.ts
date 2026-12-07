import type { CtaLink } from "./common";

export interface SectionIntro {
  eyebrow: string;
  title: string;
  description: string;
}

export interface ValueItem {
  title: string;
  description: string;
}

/**
 * Uma etapa do processo, na versão interativa.
 *
 * `activities` é o que acontece dentro da etapa; `deliverables` é o que sai
 * dela. Os dois são listas curtas de propósito — a etapa se explica quando
 * selecionada, não num parágrafo que ninguém lê.
 */
export interface ProcessStage {
  /** Numeração editorial, em mono: "01", "02", "03". */
  step: string;
  /** Identificador estável, usado no ARIA do seletor. */
  id: string;
  title: string;
  summary: string;
  activities: string[];
  deliverables: string[];
}

/**
 * Moldura editorial de uma das quatro frentes do estúdio.
 *
 * Liga-se ao catálogo do banco por `slug`: o nome, o código e a lista de
 * soluções vêm da `ServiceCategory`; o que está aqui é a explicação de
 * posicionamento — o que faz, que problema resolve, como funciona. Nenhum
 * número ou integração é afirmado aqui: integração verificada vem de
 * `Service.integrations`, no banco.
 */
export interface SolutionArea {
  /** Slug da `ServiceCategory` correspondente. */
  slug: string;
  /** O que esta frente faz, em uma frase. */
  does: string;
  /** Que problema de negócio ela resolve. */
  problem: string;
  /** Como o trabalho funciona na prática. */
  how: string;
  /** Rótulo do CTA contextual desta frente. */
  ctaLabel: string;
}

export interface HomeContent {
  hero: {
    eyebrow: string;
    headline: string;
    description: string;
    primaryCta: CtaLink;
    secondaryCta: CtaLink;
    /** Legenda da composição visual — nomeia os projetos reais mostrados. */
    proofCaption: string;
  };
  solutions: SectionIntro & { areas: SolutionArea[] };
  selectedWork: SectionIntro;
  process: SectionIntro & { stages: ProcessStage[] };
  whyAster: SectionIntro & { items: ValueItem[] };
  faq: SectionIntro;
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

/**
 * Case study estruturado de um projeto do portfólio.
 *
 * Regra desta estrutura: cada linha tem de ser verificável abrindo o projeto
 * no ar ou conferindo o registro no banco. Resultado de negócio, número de
 * conversão e depoimento não entram aqui porque não existe versão
 * comprovável deles — e o briefing proíbe inventar.
 *
 * Quando um projeto não tem nota aqui, a linha cai em `fullDescription` do
 * banco em vez de mostrar seção vazia.
 */
export interface ProjectCaseNote {
  /** Contexto do negócio do cliente. */
  context: string;
  /** O problema que o projeto resolve. */
  problem: string;
  /** O que a Aster desenvolveu. */
  built: string[];
  /** Funcionalidade relevante do que está no ar. */
  functionality: string[];
}
