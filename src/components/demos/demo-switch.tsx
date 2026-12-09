"use client";

import { cn } from "@/lib/utils";

/**
 * Seletor curto dentro de uma demonstracao.
 *
 * Voltou porque o agente passou a ter quatro cenarios. Botao de verdade,
 * com `aria-pressed`, e o estado selecionado nao depende so de cor: a opcao
 * ativa ganha fundo e borda de acento alem do texto.
 */
export function DemoSwitchInline({
  options,
  active,
  onSelect,
  label,
  className,
}: {
  options: { id: string; label: string }[];
  active: number;
  onSelect: (index: number) => void;
  /** Rotulo acessivel do grupo. */
  label: string;
  className?: string;
}) {
  return (
    <div role="group" aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {options.map((option, index) => {
        const selected = index === active;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onSelect(index)}
            className={cn(
              "rounded-md border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
              selected
                ? "border-accent/50 bg-accent/10 text-accent-ink"
                : "border-border text-muted-foreground hover:bg-secondary hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
