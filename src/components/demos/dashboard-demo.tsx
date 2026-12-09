"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { useTabs } from "@/components/shared/use-tabs";

/**
 * Painel interno navegável.
 *
 * Quatro seções, como num sistema de operação real: visão geral, agenda,
 * clientes e receita. O dado é ilustrativo e a legenda da moldura diz isso
 * — o que a demonstração mostra é a forma do sistema (navegação, tabela,
 * estágio, série temporal), que é o que o cliente precisa entender antes de
 * pedir um.
 *
 * Sem biblioteca de gráfico: a barra é uma div com largura percentual, o
 * que evita 100 kB de JavaScript para desenhar seis retângulos.
 */

const sections = [
  { id: "overview", name: "Overview" },
  { id: "customers", name: "Customers" },
  { id: "bookings", name: "Bookings" },
  { id: "reports", name: "Reports" },
];

const stats = [
  { label: "Open bookings", value: "18", note: "next 14 days" },
  { label: "Awaiting reply", value: "4", note: "older than 24h" },
  { label: "Occupancy", value: "72%", note: "this week" },
];

const bookings = [
  { ref: "BK-1042", who: "Morning session", when: "Mon 09:00", state: "Confirmed" },
  { ref: "BK-1043", who: "Group of six", when: "Mon 14:30", state: "Deposit due" },
  { ref: "BK-1044", who: "Private lesson", when: "Tue 08:00", state: "Confirmed" },
  { ref: "BK-1045", who: "Sunset tour", when: "Wed 17:15", state: "Waitlist" },
];

const customers = [
  { name: "Returning client", stage: "Booked again", note: "3rd booking" },
  { name: "New enquiry", stage: "Awaiting reply", note: "from the website form" },
  { name: "Corporate group", stage: "Quote sent", note: "12 people, needs invoice" },
];

const reports = [
  { label: "Week 1", share: 48 },
  { label: "Week 2", share: 61 },
  { label: "Week 3", share: 55 },
  { label: "Week 4", share: 78 },
];

const stateTone: Record<string, string> = {
  Confirmed: "text-accent-ink",
  "Deposit due": "text-foreground",
  Waitlist: "text-muted-foreground",
};

export function DashboardDemo() {
  const { active, tabProps, panelProps, onKeyDown } = useTabs(sections.length);

  return (
    <div className="grid gap-5 sm:grid-cols-[minmax(0,0.5fr)_minmax(0,1.5fr)] sm:gap-6">
      <div
        role="tablist"
        aria-label="Dashboard sections"
        onKeyDown={onKeyDown}
        className="flex gap-2 overflow-x-auto pb-1 sm:flex-col sm:overflow-visible sm:pb-0"
      >
        {sections.map((section, index) => {
          const selected = index === active;
          return (
            <button
              key={section.id}
              type="button"
              {...tabProps(index, "dashboard")}
              className={cn(
                "shrink-0 rounded-md border px-3 py-2 text-left text-sm transition-colors sm:shrink",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                selected
                  ? "border-accent/50 bg-accent/[0.07] text-accent-ink"
                  : "border-border/70 text-muted-foreground hover:border-border hover:bg-secondary/60 hover:text-foreground",
              )}
            >
              {section.name}
            </button>
          );
        })}
      </div>

      <div {...panelProps(active, "dashboard")} className="min-w-0">
        {active === 0 ? (
          <div className="grid gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col gap-1 rounded-md border border-border/70 px-3 py-3"
              >
                <span className="font-mono text-xl text-foreground">{stat.value}</span>
                <span className="text-xs text-muted-foreground">{stat.label}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground/70">
                  {stat.note}
                </span>
              </div>
            ))}
          </div>
        ) : null}

        {active === 2 ? (
          <ul className="flex flex-col divide-y divide-border/60">
            {bookings.map((row) => (
              <li
                key={row.ref}
                className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2.5 first:pt-0 last:pb-0"
              >
                <span className="flex min-w-0 flex-col">
                  <span className="truncate text-sm text-foreground">{row.who}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground/70">
                    {row.ref} · {row.when}
                  </span>
                </span>
                <span className={cn("shrink-0 font-mono text-[11px]", stateTone[row.state])}>
                  {row.state}
                </span>
              </li>
            ))}
          </ul>
        ) : null}

        {active === 1 ? (
          <ul className="flex flex-col divide-y divide-border/60">
            {customers.map((row) => (
              <li
                key={row.name}
                className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2.5 first:pt-0 last:pb-0"
              >
                <span className="flex min-w-0 flex-col">
                  <span className="truncate text-sm text-foreground">{row.name}</span>
                  <span className="text-xs text-muted-foreground">{row.note}</span>
                </span>
                <span className="shrink-0 font-mono text-[11px] text-accent-ink">{row.stage}</span>
              </li>
            ))}
          </ul>
        ) : null}

        {active === 3 ? (
          <ul className="flex flex-col gap-2.5">
            {reports.map((row) => (
              <li key={row.label} className="flex items-center gap-3">
                <span className="w-14 shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                  {row.label}
                </span>
                <span className="h-2 flex-1 overflow-hidden rounded-sm bg-muted">
                  <span
                    className="block h-full rounded-sm bg-accent/60"
                    style={{ width: `${row.share}%` }}
                  />
                </span>
                <span className="w-9 shrink-0 text-right font-mono text-[11px] text-muted-foreground">
                  {row.share}
                </span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
