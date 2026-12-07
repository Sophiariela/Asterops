"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { useTabs } from "@/components/shared/use-tabs";
import { Button } from "@/components/ui/button";
import { DemoPanel } from "@/components/demos/registry";

/**
 * As quatro frentes, exploráveis.
 *
 * Substitui quatro cartões idênticos mais seis cartões de solução — dez
 * caixas dizendo a mesma coisa — por um seletor editorial e um painel que
 * se reescreve. A escolha de aba é a divulgação progressiva: a home fica
 * curta e quem quer profundidade clica.
 *
 * O trilho é uma coluna no desktop e uma faixa rolável no celular. É o
 * mesmo DOM nos dois casos, com `overflow-x-auto` no eixo que o toque
 * espera — não um componente de desktop encolhido.
 */

export interface ExplorerArea {
  slug: string;
  code: string;
  name: string;
  tagline: string;
  /** Copy editorial; cai na descrição do banco quando não existe. */
  does: string;
  problem: string;
  how: string;
  solutions: { title: string; href: string }[];
  /** Integrações cadastradas nas soluções da área — nunca inventadas aqui. */
  integrations: string[];
  ctaLabel: string;
  ctaHref: string;
  areaHref: string;
}

export function SolutionsExplorer({ areas }: { areas: ExplorerArea[] }) {
  const { active, tabProps, panelProps, onKeyDown } = useTabs(areas.length);

  if (areas.length === 0) return null;

  const area = areas[Math.min(active, areas.length - 1)];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.32fr)_minmax(0,1fr)] lg:gap-12">
      <div
        role="tablist"
        aria-label="What Aster builds"
        onKeyDown={onKeyDown}
        className={cn(
          // Celular: faixa rolável, com rolagem por toque e snap.
          "-mx-6 flex snap-x snap-mandatory gap-2 overflow-x-auto px-6 pb-1",
          // Desktop: coluna editorial, sem rolagem.
          "lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0 lg:pb-0",
        )}
      >
        {areas.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.slug}
              type="button"
              {...tabProps(index, "solutions")}
              className={cn(
                "group flex shrink-0 snap-start items-center gap-2.5 rounded-md border px-3 py-2.5 text-left transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                // No desktop vira linha de lista, com fio de acento à esquerda.
                "lg:w-full lg:shrink lg:rounded-none lg:border-0 lg:border-l-2 lg:border-t lg:border-t-border/60 lg:px-0 lg:py-5 lg:pl-4 lg:first:border-t-0",
                selected
                  ? "border-accent/50 bg-accent/[0.07] lg:border-l-accent lg:bg-transparent"
                  : "border-border/70 hover:border-border hover:bg-secondary/60 lg:border-l-transparent lg:hover:bg-transparent",
              )}
            >
              <span
                className={cn(
                  "shrink-0 font-mono text-[11px] tracking-[0.18em] transition-colors",
                  selected ? "text-accent-ink" : "text-muted-foreground/70",
                )}
              >
                {item.code}
              </span>
              <span
                className={cn(
                  "whitespace-nowrap text-sm transition-colors lg:whitespace-normal",
                  selected
                    ? "text-foreground"
                    : "text-muted-foreground group-hover:text-foreground",
                )}
              >
                {item.name}
              </span>
            </button>
          );
        })}
      </div>

      <div {...panelProps(active, "solutions")} className="flex min-w-0 flex-col gap-7">
        <div className="flex flex-col gap-3">
          <h3 className="text-2xl font-medium tracking-tight text-foreground sm:text-[1.75rem]">
            {area.name}
          </h3>
          <p className="measure text-base leading-relaxed text-foreground">{area.does}</p>
        </div>

        <dl className="grid gap-5 border-t border-border/60 pt-6 sm:grid-cols-2 sm:gap-8">
          <div className="flex flex-col gap-2">
            <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              The problem it removes
            </dt>
            <dd className="text-sm leading-relaxed text-muted-foreground">{area.problem}</dd>
          </div>
          <div className="flex flex-col gap-2">
            <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              How it works
            </dt>
            <dd className="text-sm leading-relaxed text-muted-foreground">{area.how}</dd>
          </div>
        </dl>

        <DemoPanel slug={area.slug} />

        <div className="grid gap-6 border-t border-border/60 pt-6 sm:grid-cols-2 sm:gap-8">
          {area.solutions.length > 0 ? (
            <div className="flex flex-col gap-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Solutions in this area
              </span>
              <ul className="flex flex-col gap-1.5">
                {area.solutions.map((solution) => (
                  <li key={solution.href}>
                    <Link
                      href={solution.href}
                      className="rounded text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-accent-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {solution.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {area.integrations.length > 0 ? (
            <div className="flex flex-col gap-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Integrations typically in scope
              </span>
              <ul className="flex flex-col gap-1.5">
                {area.integrations.map((integration) => (
                  <li key={integration} className="text-sm leading-relaxed text-muted-foreground">
                    {integration}
                  </li>
                ))}
              </ul>
              <p className="text-xs leading-relaxed text-muted-foreground/80">
                Scoped per project. Anything requiring third-party approval is quoted as work, not
                presented as a shipped feature.
              </p>
            </div>
          ) : null}
        </div>

        <div className="flex flex-col gap-3 border-t border-border/60 pt-6 sm:flex-row sm:items-center">
          <Button asChild>
            <Link href={area.ctaHref}>
              {area.ctaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href={area.areaHref}>Browse the full area</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
