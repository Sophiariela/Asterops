import type { Metadata } from "next";

import { Hero } from "@/components/sections/hero";
import { WhatWeDo } from "@/components/sections/what-we-do";
import { SelectedWork } from "@/components/sections/selected-work";
import { Process } from "@/components/sections/process";
import { CtaSection } from "@/components/sections/cta-section";
import { homeContent } from "@/config/content";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { getSiteSettings } from "@/lib/settings";

const homeMetadata = buildMetadata({
  title: "Aster — Digital Products & Software Studio",
  description: siteConfig.description,
  path: "/",
});

export const metadata: Metadata = {
  ...homeMetadata,
  /**
   * Absoluto de propósito. O título da home já traz o nome do estúdio, e o
   * template do layout (`%s — Aster`) vinha duplicando: o `<title>` saía
   * "Aster — Digital Products & Software Studio — Aster". Canonical, OG e
   * Twitter seguem vindo de `buildMetadata`, sem alteração.
   */
  title: { absolute: "Aster — Digital Products & Software Studio" },
};

/**
 * Catálogo e projeto vêm do banco, então a página não pode ser estática para
 * sempre: sem isso, o que o painel edita só apareceria no próximo build.
 */
export const revalidate = 60;

/**
 * Home: cinco blocos.
 *
 * hero → o que fazemos → trabalho selecionado → como trabalhamos →
 * fechamento.
 *
 * Eram oito. Saíram "Featured solutions" (o catálogo já é o assunto de
 * /solutions), "Why Aster" (seis blocos de texto que a página /about cobre)
 * e o FAQ completo. A profundidade de cada assunto vive em /solutions, na
 * página de cada solução, em /projects e em /about — aqui nada se repete.
 *
 * O fechamento recebe só o CTA primário: o hero já oferece "Explore our
 * work", e repetir o mesmo par de botões no fim era a terceira vez que a
 * página pedia a mesma coisa.
 */
export default async function HomePage() {
  const settings = await getSiteSettings();
  const { finalCta } = homeContent;

  return (
    <>
      <Hero settings={settings} />
      <WhatWeDo />
      <SelectedWork />
      <Process />
      <CtaSection
        title={finalCta.title}
        description={finalCta.description}
        primaryCta={finalCta.primaryCta}
      />
    </>
  );
}
