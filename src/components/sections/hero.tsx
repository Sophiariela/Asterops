import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { SiteSettings } from "@prisma/client";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { homeContent } from "@/config/content";

/**
 * Hero da home.
 *
 * Tipográfico de propósito. A versão anterior empilhava olho, manchete,
 * apoio, dois botões, uma lista de três capacidades, uma composição de
 * navegador com screenshot, um celular sobreposto e uma legenda — oito
 * elementos disputando a primeira tela. O trabalho real agora aparece
 * grande em "Selected work", onde ele é o assunto e não o enfeite.
 *
 * Manchete, apoio e rótulo de CTA continuam vindo de `SiteSettings` quando o
 * painel os editou, com `homeContent` como padrão de fábrica.
 */
export function Hero({ settings }: { settings: SiteSettings }) {
  const { hero } = homeContent;
  const headline = settings.heroHeadline || hero.headline;
  const description = settings.heroSubheadline || hero.description;
  const primaryLabel = settings.heroPrimaryCta || hero.primaryCta.label;
  const secondaryLabel = settings.heroSecondaryCta || hero.secondaryCta.label;

  return (
    <section className="border-b border-border/60">
      <div className="mx-auto max-w-container px-6 pb-24 pt-24 sm:pb-32 sm:pt-32 lg:pb-36 lg:pt-40">
        <Reveal className="flex flex-col items-start gap-7 sm:gap-8">
          <h1 className="max-w-4xl text-[2.25rem] font-medium leading-[1.06] tracking-tight text-foreground sm:text-5xl lg:text-[4rem]">
            {headline}
          </h1>

          <p className="measure text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {description}
          </p>

          <div className="flex w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <Button asChild size="lg">
              <Link href={hero.primaryCta.href}>
                {primaryLabel}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href={hero.secondaryCta.href}>{secondaryLabel}</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
