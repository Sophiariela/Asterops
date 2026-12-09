"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { serviceAreas } from "@/config/services";
import { MiniPreview } from "@/components/demos/mini-preview";
import { NavigationMenuLink } from "@/components/ui/navigation-menu";

/**
 * Mega menu de Services.
 *
 * Divisão assimétrica: trilho estreito à esquerda, painel largo à direita
 * que se reescreve conforme a frente em foco.
 *
 * Decisão de acessibilidade. O trilho é uma lista de LINKS, não um
 * `tablist`. O painel atualiza no hover e no foco, mas nunca é o único
 * caminho: cada link já carrega nome e descrição no seu texto acessível, e
 * tudo que o painel mostra existe na página de destino. Então clicar
 * funciona, teclado funciona, e nada aqui depende de hover — que é
 * exatamente o que o briefing exige.
 *
 * Também não há ícone por item. O indicador discreto é o número em mono
 * mais o fio de acento na frente ativa; ícone genérico em cada linha é um
 * dos padrões que o briefing manda evitar.
 */
export function MegaMenuServices() {
  const [activeId, setActiveId] = React.useState(serviceAreas[0].id);
  const area = serviceAreas.find((item) => item.id === activeId) ?? serviceAreas[0];

  return (
    <div className="grid gap-0 lg:grid-cols-[minmax(0,0.44fr)_minmax(0,0.56fr)]">
      <div className="border-b border-border/60 p-5 lg:border-b-0 lg:border-r lg:p-6">
        <span className="eyebrow">What we build</span>
        <ul className="mt-4 flex flex-col">
          {serviceAreas.map((item) => {
            const selected = item.id === area.id;
            return (
              <li key={item.id}>
                <NavigationMenuLink asChild>
                  <Link
                    href={item.href}
                    onMouseEnter={() => setActiveId(item.id)}
                    onFocus={() => setActiveId(item.id)}
                    className={cn(
                      "group flex gap-3 border-l-2 py-2.5 pl-3 pr-2 transition-colors",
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

      <div className="flex flex-col gap-5 p-5 lg:p-6">
        <div className="flex flex-col gap-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            {area.code} · {area.name}
          </span>
          <h3 className="max-w-[34ch] text-lg font-medium leading-snug tracking-tight text-foreground">
            {area.panelTitle}
          </h3>
          <p className="measure text-sm leading-relaxed text-muted-foreground">
            {area.panelDescription}
          </p>
        </div>

        {/* O problema primeiro, a capacidade depois: o visitante se
            reconhece no problema antes de se interessar pela lista. */}
        <div className="flex flex-col gap-2 border-t border-border/60 pt-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Problems it solves
          </span>
          <p className="measure text-xs leading-relaxed text-muted-foreground">{area.problem}</p>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Capabilities
          </span>
          <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
            {area.capabilities.map((capability) => (
              <li key={capability} className="flex items-baseline gap-2">
                <span className="h-1 w-1 shrink-0 rounded-full bg-accent/70" aria-hidden />
                <span className="text-xs text-muted-foreground">{capability}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* O esquema ficava no topo, espremido numa coluna estreita, e
            sobrava uma banda vazia aqui embaixo. Agora e ele que ocupa a
            banda, com largura para ser legivel. */}
        <div className="min-h-0 flex-1">
          <MiniPreview areaId={area.id} />
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border/60 pt-4">
          <NavigationMenuLink asChild>
            <Link
              href={area.href}
              className="inline-flex items-center gap-1.5 rounded text-sm font-medium text-accent-ink underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {area.ctaLabel}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </NavigationMenuLink>

          {/* Portfólio e catálogo completo continuam a um clique, mesmo sem
              item próprio no topo. */}
          <NavigationMenuLink asChild>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 rounded text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Selected work
              <ArrowUpRight className="h-3 w-3" aria-hidden />
            </Link>
          </NavigationMenuLink>
          <NavigationMenuLink asChild>
            <Link
              href="/solutions"
              className="inline-flex items-center gap-1.5 rounded text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Full catalogue
              <ArrowUpRight className="h-3 w-3" aria-hidden />
            </Link>
          </NavigationMenuLink>
        </div>
      </div>
    </div>
  );
}
