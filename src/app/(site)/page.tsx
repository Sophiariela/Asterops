import type { Metadata } from "next";

import { Hero } from "@/components/sections/hero";
import { SolutionsSection } from "@/components/sections/solutions-section";
import { SelectedWork } from "@/components/sections/selected-work";
import { Process } from "@/components/sections/process";
import { WhyAster } from "@/components/sections/why-aster";
import { FaqSection } from "@/components/sections/faq-section";
import { CtaSection } from "@/components/sections/cta-section";
import { homeContent } from "@/config/content";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { getSiteSettings } from "@/lib/settings";

export const metadata: Metadata = buildMetadata({
  title: "Digital Products & Software Studio",
  description: siteConfig.description,
  path: "/",
});

/**
 * Catálogo, projeto e dúvida vêm do banco, então a página não pode ser
 * estática para sempre: sem isso, o que o painel edita só apareceria no
 * próximo build.
 */
export const revalidate = 60;

/**
 * Home: seis blocos, numa ordem só.
 *
 * hero → o que construímos (explorável) → trabalho selecionado (case que
 * abre) → processo (três etapas selecionáveis) → como trabalhamos →
 * dúvidas → fechamento.
 *
 * Eram oito. "What we build" e "Featured solutions" diziam a mesma coisa em
 * dez cartões — viraram um seletor só, onde a profundidade aparece por
 * escolha em vez de por rolagem. A profundidade completa continua em
 * /solutions, na página de cada solução e em /projects.
 */
export default async function HomePage() {
  const settings = await getSiteSettings();

  return (
    <>
      <Hero settings={settings} />
      <SolutionsSection />
      <SelectedWork />
      <Process />
      <WhyAster />
      <FaqSection />
      <CtaSection {...homeContent.finalCta} />
    </>
  );
}
