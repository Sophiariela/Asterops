"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/section-heading";
import { useTabs } from "@/components/shared/use-tabs";
import { homeContent } from "@/config/content";

/**
 * Processo em três etapas, selecionável.
 *
 * Eram cinco parágrafos empilhados — o visitante lia um e meio. Agora a
 * ordem continua sendo a informação (trilho numerado, da esquerda para a
 * direita), mas cada etapa se abre por escolha, com o que acontece dentro
 * dela separado do que sai dela.
 *
 * O trilho horizontal é deliberadamente diferente do trilho vertical do
 * seletor de soluções: duas seções interativas na mesma página não podem
 * ter a mesma forma, ou a home passa a parecer um gerador de abas.
 */
export function Process() {
  const { process } = homeContent;
  const stages = process.stages;
  const { active, tabProps, panelProps, onKeyDown } = useTabs(stages.length);
  const stage = stages[active];

  return (
    <section id="process" className="scroll-mt-24 border-b border-border/60 px-6 py-24">
      <div className="mx-auto max-w-container">
        <SectionHeading
          eyebrow={process.eyebrow}
          title={process.title}
          description={process.description}
        />

        <div
          role="tablist"
          aria-label="Stages of a project"
          onKeyDown={onKeyDown}
          className="mt-14 grid gap-2 sm:grid-cols-3 sm:gap-0"
        >
          {stages.map((item, index) => {
            const selected = index === active;
            return (
              <button
                key={item.id}
                type="button"
                {...tabProps(index, "process")}
                className={cn(
                  "flex items-baseline gap-3 rounded-md border px-4 py-4 text-left transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  // No desktop o trilho vira régua: fio no topo de cada etapa.
                  "sm:rounded-none sm:border-0 sm:border-t-2 sm:px-0 sm:pr-8 sm:pt-5",
                  selected
                    ? "border-accent/50 bg-accent/[0.07] sm:border-t-accent sm:bg-transparent"
                    : "border-border/70 hover:bg-secondary/60 sm:hover:bg-transparent",
                  // Indicador de progresso: etapa ja percorrida mantem o
                  // fio em bronze esmaecido, entao a regua le como uma
                  // barra que avanca e nao como tres abas soltas.
                  !selected && index < active && "sm:border-t-accent/40",
                  !selected && index > active && "sm:border-t-border/60",
                )}
              >
                <span
                  className={cn(
                    "shrink-0 font-mono text-[11px] tracking-[0.18em] transition-colors",
                    selected ? "text-accent-ink" : "text-muted-foreground/70",
                  )}
                >
                  {item.step}
                </span>
                <span className="flex flex-col gap-1">
                  <span
                    className={cn(
                      "text-base font-medium transition-colors",
                      selected ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {item.title}
                  </span>
                  {/* A frase-resumo só aparece no desktop: no celular ela
                      duplicaria o texto que o painel mostra logo abaixo. */}
                  <span className="hidden text-sm leading-relaxed text-muted-foreground sm:block">
                    {item.summary}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div
          {...panelProps(active, "process")}
          className="mt-10 grid gap-8 border-t border-border/60 pt-10 sm:grid-cols-2 sm:gap-12"
        >
          <div className="flex flex-col gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              What happens
            </span>
            <p className="text-base leading-relaxed text-foreground sm:hidden">{stage.summary}</p>
            <ul className="flex flex-col gap-2.5">
              {stage.activities.map((activity) => (
                <li key={activity} className="flex gap-3">
                  <span
                    className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-accent/70"
                    aria-hidden
                  />
                  <span className="text-sm leading-relaxed text-muted-foreground">{activity}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              What you get
            </span>
            <ul className="flex flex-col gap-2.5">
              {stage.deliverables.map((deliverable) => (
                <li key={deliverable} className="flex gap-3">
                  <span
                    className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-accent/70"
                    aria-hidden
                  />
                  <span className="text-sm leading-relaxed text-foreground">{deliverable}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
