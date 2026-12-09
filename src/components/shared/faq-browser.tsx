"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { FaqAccordion } from "@/components/shared/faq-accordion";
import { useTabs } from "@/components/shared/use-tabs";
import type { FaqCategory, FaqItem } from "@/types";

/**
 * Navegacao por categoria na pagina de duvidas.
 *
 * Antes a pagina empilhava todas as categorias e o visitante rolava. O
 * briefing pede que escolher uma categoria troque as perguntas exibidas,
 * entao o trilho virou `tablist` de verdade e o accordion mostra so a
 * categoria ativa.
 *
 * Recebe apenas categoria que tem pergunta publicada — a decisao de nao
 * renderizar secao vazia fica no servidor, que e quem sabe o que o banco
 * devolveu.
 */
export function FaqBrowser({
  groups,
}: {
  groups: { category: FaqCategory; items: FaqItem[] }[];
}) {
  const { active, tabProps, panelProps, onKeyDown } = useTabs(groups.length);

  if (groups.length === 0) return null;

  const group = groups[Math.min(active, groups.length - 1)];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.32fr)_minmax(0,1fr)] lg:gap-16">
      <div
        role="tablist"
        aria-label="Question categories"
        onKeyDown={onKeyDown}
        className={cn(
          "-mx-6 flex snap-x snap-mandatory gap-2 overflow-x-auto px-6 pb-1",
          "lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0 lg:pb-0",
        )}
      >
        {groups.map(({ category, items }, index) => {
          const selected = index === active;
          return (
            <button
              key={category.id}
              type="button"
              {...tabProps(index, "faq")}
              className={cn(
                "flex shrink-0 snap-start items-center gap-2 rounded-md border px-3 py-2.5 text-left transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                "lg:w-full lg:shrink lg:items-baseline lg:justify-between lg:rounded-none lg:border-0 lg:border-l-2 lg:border-t lg:border-t-border/60 lg:px-0 lg:py-4 lg:pl-4 lg:first:border-t-0",
                selected
                  ? "border-accent/50 bg-accent/[0.07] lg:border-l-accent lg:bg-transparent"
                  : "border-border/70 hover:border-border hover:bg-secondary/60 lg:border-l-transparent lg:hover:bg-transparent",
              )}
            >
              <span
                className={cn(
                  "whitespace-nowrap text-sm transition-colors lg:whitespace-normal",
                  selected ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {category.name}
              </span>
              <span
                className={cn(
                  "shrink-0 font-mono text-[10px] transition-colors",
                  selected ? "text-accent-ink" : "text-muted-foreground/60",
                )}
              >
                {items.length}
              </span>
            </button>
          );
        })}
      </div>

      <div {...panelProps(active, "faq")} className="min-w-0">
        <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
          {group.category.description}
        </p>
        {/* `key` remonta o accordion ao trocar de categoria, para nao herdar
            qual item estava aberto na categoria anterior. */}
        <FaqAccordion key={group.category.id} items={group.items} />
      </div>
    </div>
  );
}
