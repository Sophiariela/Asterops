import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { CtaSection } from "@/components/sections/cta-section";
import { Button } from "@/components/ui/button";
import { clientSegments } from "@/config/segments";
import { serviceAreas } from "@/config/services";
import { homeContent } from "@/config/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Who we serve",
  description:
    "The kinds of business Aster builds for: local and service businesses, retail and e-commerce, hospitality and wellness, startups and founders, and growing companies modernizing their operations.",
  path: "/who-we-serve",
});

/**
 * Quem a Aster atende.
 *
 * Composição deliberadamente diferente das outras páginas: linha editorial
 * por segmento, numerada, alternando o lado do par problema/solução. Sem
 * grade de cartões — é o padrão que o briefing manda evitar, e aqui a
 * informação é um argumento em sequência, não uma lista de opções
 * comparáveis.
 *
 * Cada segmento tem âncora própria (`id`), que é onde o mega menu aterra.
 */
export default function WhoWeServePage() {
  return (
    <>
      <section className="border-b border-border/60 px-6 pb-20 pt-24 sm:pt-32">
        <div className="mx-auto flex max-w-container flex-col gap-5">
          <Reveal>
            <span className="eyebrow">Who we serve</span>
          </Reveal>
          <Reveal>
            <h1 className="max-w-[26ch] text-4xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-5xl">
              Different operations, the same kind of problem.
            </h1>
          </Reveal>
          <Reveal>
            <p className="measure text-lg leading-relaxed text-muted-foreground">
              Work that should be one system is spread across several tools, and somebody keeps it
              together by hand. These are the five situations we build for most often.
            </p>
          </Reveal>

          {/* Índice interno: o visitante escolhe o seu caso em vez de rolar
              os cinco. Âncora de verdade, não aba decorativa. */}
          <Reveal className="mt-4">
            <nav aria-label="Segments" className="flex flex-wrap gap-x-6 gap-y-2">
              {clientSegments.map((segment, index) => (
                <a
                  key={segment.id}
                  href={`#${segment.id}`}
                  className="group rounded text-sm text-muted-foreground transition-colors hover:text-accent-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>{" "}
                  {segment.name}
                </a>
              ))}
            </nav>
          </Reveal>
        </div>
      </section>

      {clientSegments.map((segment, index) => {
        const related = segment.relatedAreaIds
          .map((id) => serviceAreas.find((area) => area.id === id))
          .filter((area): area is (typeof serviceAreas)[number] => Boolean(area));
        const flip = index % 2 === 1;

        return (
          <section
            key={segment.id}
            id={segment.id}
            className="scroll-mt-24 border-b border-border/60 px-6 py-20"
          >
            <div className="mx-auto max-w-container">
              <Reveal>
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-sm tracking-[0.18em] text-accent-ink">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                    {segment.name}
                  </h2>
                </div>
              </Reveal>

              <Reveal>
                <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-16">
                  <div className={flip ? "lg:order-2" : undefined}>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      The challenge
                    </span>
                    <p className="mt-3 text-lg leading-relaxed text-foreground">
                      {segment.challenge}
                    </p>
                  </div>
                  <div
                    className={
                      flip
                        ? "lg:order-1 lg:border-r lg:border-border/60 lg:pr-16"
                        : "lg:border-l lg:border-border/60 lg:pl-16"
                    }
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-ink">
                      What Aster builds
                    </span>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                      {segment.solution}
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <div className="mt-10 border-t border-border/60 pt-8">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    In practice
                  </span>
                  <p className="measure mt-3 text-sm leading-relaxed text-muted-foreground">
                    {segment.example}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground/70">
                    A description of how the solution behaves, not a client case study.
                  </p>
                </div>
              </Reveal>

              <Reveal>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <Button asChild>
                    <Link href="/contact">
                      {segment.ctaLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </Button>
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      Related
                    </span>
                    {related.map((area) => (
                      <Link
                        key={area.id}
                        href={area.href}
                        className="rounded text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-accent-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {area.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        );
      })}

      <CtaSection {...homeContent.finalCta} />
    </>
  );
}
