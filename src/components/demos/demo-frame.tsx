import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Moldura comum de toda demonstração.
 *
 * Existe por dois motivos. O primeiro é honestidade: o briefing exige que
 * demonstração ilustrativa seja rotulada como tal, então o rótulo "Demo"
 * está na moldura e não na boa vontade de cada demo. O segundo é coesão —
 * seis demos com molduras diferentes viravam exatamente a "coleção de
 * dashboards falsos desconexos" que o briefing proíbe.
 *
 * O desenho reaproveita a linguagem que o site já usa: painel de borda fina
 * sobre `bg-card`, barra superior em `secondary`, rótulo em mono versalete.
 */
export function DemoFrame({
  label,
  caption,
  children,
  className,
}: {
  /** O que a demonstração mostra, em mono na barra. */
  label: string;
  /** O que é ilustrativo e o que é real. Obrigatório de propósito. */
  caption: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <figure className={cn("overflow-hidden rounded-xl border border-border bg-card", className)}>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-border/70 bg-secondary/50 px-4 py-2.5">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          {label}
        </span>
        <span className="shrink-0 rounded border border-accent/30 bg-accent/10 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent-ink">
          Demo
        </span>
      </div>

      <div className="p-4 sm:p-5">{children}</div>

      <figcaption className="border-t border-border/60 px-4 py-3 text-xs leading-relaxed text-muted-foreground sm:px-5">
        {caption}
      </figcaption>
    </figure>
  );
}
