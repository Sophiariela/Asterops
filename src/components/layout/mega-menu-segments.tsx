"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { clientSegments } from "@/config/segments";
import { serviceAreas } from "@/config/services";
import { NavigationMenuLink } from "@/components/ui/navigation-menu";

/**
 * Mega menu de Who we serve.
 *
 * Mesma mecânica do menu de Services — trilho de links, painel que
 * acompanha hover e foco — mas composição de propósito diferente: aqui o
 * painel é um par problema/solução com régua entre eles, sem diagrama. Dois
 * mega menus com o mesmo desenho era um dos padrões que o briefing manda
 * evitar ("a mesma composição em todas as seções").
 *
 * Nenhum cliente é nomeado e nenhum case é afirmado: `example` descreve
 * aplicação prática em termos genéricos.
 */
export function MegaMenuSegments() {
  const [activeId, setActiveId] = React.useState(clientSegments[0].id);
  const segment = clientSegments.find((item) => item.id === activeId) ?? clientSegments[0];
  const related = segment.relatedAreaIds
    .map((id) => serviceAreas.find((area) => area.id === id))
    .filter((area): area is (typeof serviceAreas)[number] => Boolean(area));

  return (
    <div className="grid gap-0 lg:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)]">
      <div className="border-b border-border/60 p-5 lg:border-b-0 lg:border-r lg:p-6">
        <span className="eyebrow">Who we serve</span>
        <ul className="mt-4 flex flex-col">
          {clientSegments.map((item) => {
            const selected = item.id === segment.id;
            return (
              <li key={item.id}>
                <NavigationMenuLink asChild>
                  <Link
                    href={`/who-we-serve#${item.id}`}
                    onMouseEnter={() => setActiveId(item.id)}
                    onFocus={() => setActiveId(item.id)}
                    className={cn(
                      "flex gap-3 border-l-2 py-2.5 pl-3 pr-2 transition-colors",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      selected
                        ? "border-l-accent bg-accent/[0.05]"
                        : "border-l-transparent hover:bg-secondary/50",
                    )}
                  >
                    <span
                      className={cn(
                        "shrink-0 pt-0.5 font-mono text-[11px] tracking-[0.18em] transition-colors",
                        selected ? "text-accent-ink" : "text-muted-foreground/70",
                      )}
                    >
                      {item.code}
                    </span>
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span
                        className={cn(
                          "text-sm font-medium transition-colors",
                          selected ? "text-foreground" : "text-muted-foreground",
                        )}
                      >
                        {item.name}
                      </span>
                      <span className="text-xs leading-relaxed text-muted-foreground/80">
                        {item.blurb}
                      </span>
                    </span>
                  </Link>
                </NavigationMenuLink>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex flex-col gap-4 p-5 lg:p-6">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            The challenge
          </span>
          <p className="text-sm leading-relaxed text-foreground">{segment.challenge}</p>
        </div>

        <div className="flex flex-col gap-2 border-t border-border/60 pt-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-ink">
            What Aster builds
          </span>
          <p className="text-sm leading-relaxed text-muted-foreground">{segment.solution}</p>
        </div>

        <div className="flex flex-col gap-2 border-t border-border/60 pt-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            In practice
          </span>
          <p className="text-xs leading-relaxed text-muted-foreground/90">{segment.example}</p>
        </div>

        {related.length > 0 ? (
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5 border-t border-border/60 pt-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Related
            </span>
            {related.map((area) => (
              <NavigationMenuLink asChild key={area.id}>
                <Link
                  href={area.href}
                  className="rounded text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-accent-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {area.name}
                </Link>
              </NavigationMenuLink>
            ))}
          </div>
        ) : null}

        <div className="mt-auto border-t border-border/60 pt-4">
          <NavigationMenuLink asChild>
            <Link
              href={`/who-we-serve#${segment.id}`}
              className="inline-flex items-center gap-1.5 rounded text-sm font-medium text-accent-ink underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {segment.ctaLabel}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </NavigationMenuLink>
        </div>
      </div>
    </div>
  );
}
