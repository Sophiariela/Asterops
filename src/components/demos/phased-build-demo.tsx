"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { useTabs } from "@/components/shared/use-tabs";

/**
 * Como o escopo é fatiado em fases.
 *
 * Esta é a única das quatro áreas que não ganha interface de brinquedo, e
 * de propósito: desenvolvimento sob medida não tem uma tela típica para
 * demonstrar. O que existe de concreto para mostrar é o faseamento — e é
 * exatamente a dúvida de quem chega aqui ("quanto custa a primeira parte").
 *
 * As três rotas correspondem às soluções cadastradas na categoria 04:
 * software sob medida, MVP e modernização.
 */

const paths = [
  {
    id: "mvp",
    name: "MVP",
    premise: "There is an idea and a deadline, and no proof yet that anyone wants it.",
    phases: [
      {
        label: "Phase 1",
        title: "The one flow that proves it",
        detail:
          "A single end-to-end journey, real data, deployed. Auth and payment only if the proof needs them.",
      },
      {
        label: "Phase 2",
        title: "What actual usage demands",
        detail:
          "Analytics show where people stop. The next build targets that, not the original wishlist.",
      },
      {
        label: "Phase 3",
        title: "Operate it",
        detail: "Admin tooling, reporting and the support arrangement, once it is worth operating.",
      },
    ],
  },
  {
    id: "platform",
    name: "Custom platform",
    premise: "Nothing off the shelf matches how the business actually works.",
    phases: [
      {
        label: "Phase 1",
        title: "The data model",
        detail:
          "How the business is shaped, written as a schema. Everything after this is cheaper because of it.",
      },
      {
        label: "Phase 2",
        title: "The screens the work happens in",
        detail:
          "The daily operational surface first — the screens used every day, not the ones used quarterly.",
      },
      {
        label: "Phase 3",
        title: "Integrations and reporting",
        detail:
          "Payments, accounting, messaging, and the reports that answer questions without an export.",
      },
    ],
  },
  {
    id: "modernization",
    name: "Modernization",
    premise: "The system that fits was built years ago and now blocks every change.",
    phases: [
      {
        label: "Phase 1",
        title: "Map it before touching it",
        detail:
          "What the legacy system does, what it integrates with, and which behaviour is load-bearing.",
      },
      {
        label: "Phase 2",
        title: "Replace a slice at a time",
        detail:
          "One capability moves across while the old system keeps running. No single switchover weekend.",
      },
      {
        label: "Phase 3",
        title: "Migrate and retire",
        detail: "Data moves with a reversible plan, then the legacy piece is decommissioned.",
      },
    ],
  },
];

export function PhasedBuildDemo() {
  const { active, tabProps, panelProps, onKeyDown } = useTabs(paths.length);
  const path = paths[active];

  return (
    <div className="flex flex-col gap-5">
      <div
        role="tablist"
        aria-label="Kinds of custom build"
        onKeyDown={onKeyDown}
        className="flex flex-wrap gap-2"
      >
        {paths.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.id}
              type="button"
              {...tabProps(index, "phased")}
              className={cn(
                "rounded-md border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                selected
                  ? "border-accent/50 bg-accent/10 text-accent-ink"
                  : "border-border text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              {item.name}
            </button>
          );
        })}
      </div>

      <div {...panelProps(active, "phased")} className="flex flex-col gap-4">
        <p className="text-sm leading-relaxed text-foreground">{path.premise}</p>

        <ol className="flex flex-col border-t border-border/60">
          {path.phases.map((phase) => (
            <li
              key={phase.label}
              className="grid gap-1 border-b border-border/60 py-3 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-5"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-ink sm:pt-0.5">
                {phase.label}
              </span>
              <span className="flex flex-col gap-1">
                <span className="text-sm font-medium text-foreground">{phase.title}</span>
                <span className="text-sm leading-relaxed text-muted-foreground">
                  {phase.detail}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
