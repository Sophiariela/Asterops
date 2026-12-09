import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { SiteSettings } from "@prisma/client";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { homeContent } from "@/config/content";

/**
 * Hero da home.
 *
 * O visual é prova real: screenshot de projeto que está no ar (Good Vibes
 * Va’a e Fulô Crochet), em moldura de navegador e de celular. Nada de
 * ilustração decorativa de IA nem de interface inventada — o que aparece
 * aqui existe, e a moldura é clicável: leva para a página do projeto.
 *
 * Saiu a lista "What we build" que ficava abaixo dos botões. Ela repetia,
 * em três linhas sem link, exatamente as quatro frentes que a seção
 * seguinte agora deixa explorar — era a mesma informação dita duas vezes
 * na mesma tela.
 *
 * Texto e rótulo saem de `SiteSettings` quando o painel os editou, com
 * `homeContent` como padrão de fábrica.
 */
export function Hero({ settings }: { settings: SiteSettings }) {
  const { hero } = homeContent;
  const eyebrow = settings.heroEyebrow || hero.eyebrow;
  const headline = settings.heroHeadline || hero.headline;
  const description = settings.heroSubheadline || hero.description;
  const primaryLabel = settings.heroPrimaryCta || hero.primaryCta.label;
  const secondaryLabel = settings.heroSecondaryCta || hero.secondaryCta.label;

  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-[0.06] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
      </div>

      <div className="mx-auto grid max-w-container gap-16 px-6 pb-24 pt-20 sm:pt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-12 lg:pb-32">
        <div className="flex flex-col items-start gap-7">
          <Reveal>
            <span className="eyebrow">{eyebrow}</span>
          </Reveal>

          <Reveal className="w-full">
            <h1 className="max-w-[24ch] text-[2.05rem] font-medium leading-[1.1] tracking-tight text-foreground sm:text-5xl sm:leading-[1.06] lg:text-[3.3rem]">
              {headline}
            </h1>
          </Reveal>

          <Reveal>
            <p className="measure text-lg leading-relaxed text-muted-foreground">{description}</p>
          </Reveal>

          <Reveal className="flex w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row sm:items-center">
            <Button asChild size="lg">
              <Link href={hero.primaryCta.href}>
                {primaryLabel}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href={hero.secondaryCta.href}>{secondaryLabel}</Link>
            </Button>
          </Reveal>
        </div>

        <Reveal className="w-full">
          <div className="relative">
            {/* Moldura de navegador — fluxo de agendamento do Good Vibes Va’a */}
            <Link
              href="/projects/good-vibes-vaa"
              className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              aria-label="Open the Good Vibes Va’a project page"
            >
              <figure className="overflow-hidden rounded-xl border border-border bg-card shadow-[0_24px_80px_-32px_rgba(0,0,0,0.6)] transition-colors group-hover:border-accent/40">
                <div className="flex items-center gap-2 border-b border-border/70 bg-secondary/60 px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" aria-hidden />
                  <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" aria-hidden />
                  <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" aria-hidden />
                  <span className="ml-3 truncate font-mono text-[11px] text-muted-foreground">
                    goodvibesvaa.vercel.app/agendar
                  </span>
                  <ArrowUpRight
                    className="ml-auto h-3.5 w-3.5 shrink-0 text-muted-foreground/60 transition-colors group-hover:text-accent-ink"
                    aria-hidden
                  />
                </div>
                <Image
                  src="/projects/good-vibes-vaa-agendar.webp"
                  alt="Booking flow built for Good Vibes Va’a: experience carousel and a four-step reservation journey."
                  width={1600}
                  height={1000}
                  priority
                  sizes="(min-width: 1024px) 640px, 100vw"
                  className="w-full"
                />
              </figure>
            </Link>

            {/* Celular sobreposto — loja da Fulô Crochet. Decorativo aqui:
                o projeto tem a sua própria linha em "Selected work". */}
            <figure className="absolute -bottom-10 -left-6 hidden w-[150px] overflow-hidden rounded-[20px] border border-border bg-card p-1.5 shadow-[0_20px_60px_-24px_rgba(0,0,0,0.7)] sm:block lg:-left-10 lg:w-[172px]">
              <Image
                src="/projects/fulo-crochet-mobile.webp"
                alt="The Fulô Crochet storefront on a phone."
                width={560}
                height={1212}
                sizes="172px"
                className="h-auto w-full rounded-[14px]"
              />
            </figure>
          </div>

          {/* O celular sobreposto desce 40px abaixo da moldura (-bottom-10).
              Sem recuo, ele cobria o comeco da legenda a partir de `sm` — a
              linha aparecia como "— Good Vibes Va'a e Fulo Crochet", sem o
              "Shipped by Aster". O recuo a esquerda comeca depois do
              celular, nas mesmas larguras em que ele existe. */}
          <p className="mt-14 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground sm:mt-6 sm:pl-[170px] lg:pl-[190px]">
            {hero.proofCaption}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
