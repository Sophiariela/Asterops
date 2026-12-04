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
   * template do layout (`%s — Aster`) duplicava. Canonical, OG e Twitter
   * seguem vindo de `buildMetadata`.
   */
  title: { absolute: "Aster — Digital Products & Software Studio" },
};

/**
 * Catálogo e projeto vêm do banco, então a página não pode ser estática para
 * sempre: sem isso, o que o painel edita só apareceria no próximo build.
 */
export const revalidate = 60;

/**
 * Home — macro Marquee Hero.
 *
 * A dobra é a manchete; abaixo dela a página muda de natureza a cada seção,
 * que é o ponto do macro e a resposta ao "tudo vira grade de cartões":
 *
 *   hero          dobra tipográfica, marca cortada pela borda
 *   what we do    índice horizontal, quatro linhas, fio entre elas
 *   selected work três composições diferentes, imagem grande
 *   how we work   faixa invertida, numerais em display
 *   cta           declaração em largura total, sem caixa
 *
 * Nenhuma seção repete a grade, o enquadramento nem o respiro da anterior, e
 * nenhuma tem olho de seção — o título de cada uma basta.
 *
 * O fechamento recebe só o CTA primário: o hero já tem um, o cabeçalho tem
 * outro fixo, e um terceiro par de botões seria a quarta vez que a página
 * pede a mesma coisa.
 */
export default async function HomePage() {
  const settings = await getSiteSettings();
  const { finalCta } = homeContent;

  return (
    <>
      <Hero settings={settings} />
      <hr className="rule-thick" />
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
