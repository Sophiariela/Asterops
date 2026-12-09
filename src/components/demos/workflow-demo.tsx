"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { useTabs } from "@/components/shared/use-tabs";

/**
 * Gatilho, acoes, resultado — com a acao selecionavel.
 *
 * Antes a cadeia so se revelava em sequencia. O briefing pede que o
 * visitante escolha um passo e entenda o que acontece nele, entao a cadeia
 * virou um trilho de cinco passos e cada um abre a sua explicacao.
 *
 * Dois niveis de selecao: gatilho em cima, passo embaixo. Trocar de gatilho
 * volta para o passo 01, porque o passo 04 de um gatilho nao e o passo 04 do
 * outro.
 */

const flows = [
  {
    id: "booking",
    trigger: "A customer submits a booking request",
    steps: [
      {
        name: "Receive customer information",
        detail:
          "The form validates before it submits, so the record starts complete instead of needing a follow-up message to fill the gaps.",
      },
      {
        name: "Create a booking record",
        detail:
          "The slot is held against real availability, so the same time cannot be sold twice while the customer finishes paying.",
      },
      {
        name: "Send confirmation",
        detail:
          "The customer gets the details and what to bring, immediately — not whenever somebody next opens the inbox.",
      },
      {
        name: "Notify the business",
        detail:
          "Whoever is covering the day sees it without being asked, through email or a messaging channel you already use.",
      },
      {
        name: "Update the booking status",
        detail:
          "The booking moves to confirmed, the staff view updates, and a reminder is scheduled for the day before.",
      },
    ],
    result: "Fewer no-shows, and nobody rebuilding the day's schedule by hand each morning.",
  },
  {
    id: "enquiry",
    trigger: "A new enquiry arrives from the website",
    steps: [
      {
        name: "Validate and store it",
        detail: "The submission is written to your own database before anything else happens to it.",
      },
      {
        name: "Create the lead",
        detail: "A CRM record is opened at the first stage, carrying the page the enquiry came from.",
      },
      {
        name: "Acknowledge the sender",
        detail: "They get a reply confirming it arrived, so nobody wonders whether the form worked.",
      },
      {
        name: "Notify you",
        detail: "The message and its source reach you where you actually read things.",
      },
      {
        name: "Track the stage",
        detail: "The lead stays on a board with a status, instead of ageing quietly in an inbox.",
      },
    ],
    result: "Every enquiry has a record and a stage, and none of them sits unread.",
  },
  {
    id: "payment",
    trigger: "A payment is received",
    steps: [
      {
        name: "Match the payment",
        detail: "The order or booking is reconciled against the provider's own record, not a screenshot.",
      },
      {
        name: "Mark it paid",
        detail: "Status changes once, in one place, and every view reading from it changes with it.",
      },
      {
        name: "Issue the receipt",
        detail: "The customer gets confirmation automatically, with what they paid for.",
      },
      {
        name: "Adjust stock or availability",
        detail: "What was sold stops being sellable, so the catalogue stays honest.",
      },
      {
        name: "Update the numbers",
        detail: "The figure lands in the operations view, ready to be read rather than assembled.",
      },
    ],
    result: "The month reconciles without an end-of-month spreadsheet session.",
  },
];

export function WorkflowDemo() {
  const triggers = useTabs(flows.length);
  const flow = flows[triggers.active];
  const [step, setStep] = React.useState(0);

  // Trocar de gatilho reinicia a cadeia.
  React.useEffect(() => {
    setStep(0);
  }, [triggers.active]);

  const current = flow.steps[Math.min(step, flow.steps.length - 1)];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Pick a trigger
        </span>
        <div
          role="tablist"
          aria-label="Automation triggers"
          onKeyDown={triggers.onKeyDown}
          className="flex flex-col gap-2"
        >
          {flows.map((item, index) => {
            const selected = index === triggers.active;
            return (
              <button
                key={item.id}
                type="button"
                {...triggers.tabProps(index, "workflow")}
                className={cn(
                  "flex items-center gap-2.5 rounded-md border px-3 py-2.5 text-left text-sm transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                  selected
                    ? "border-accent/50 bg-accent/[0.07] text-foreground"
                    : "border-border/70 text-muted-foreground hover:border-border hover:bg-secondary/60 hover:text-foreground",
                )}
              >
                <span
                  className={cn(
                    "h-1.5 w-1.5 shrink-0 rounded-full transition-colors",
                    selected ? "bg-accent" : "bg-muted-foreground/40",
                  )}
                  aria-hidden
                />
                {item.trigger}
              </button>
            );
          })}
        </div>
      </div>

      <div
        {...triggers.panelProps(triggers.active, "workflow")}
        className="border-t border-border/60 pt-4"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Then, automatically — select a step
        </span>

        {/* Trilho dos passos. Cada um e um botao: o visitante escolhe em vez
            de assistir a uma animacao passar. */}
        <ol className="mt-3 flex flex-col">
          {flow.steps.map((item, index) => {
            const selected = index === step;
            return (
              <li key={item.name}>
                <button
                  type="button"
                  aria-expanded={selected}
                  onClick={() => setStep(index)}
                  className={cn(
                    "flex w-full items-baseline gap-3 border-l-2 py-2 pl-3 pr-2 text-left transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                    selected
                      ? "border-l-accent bg-accent/[0.06]"
                      : "border-l-border/60 hover:bg-secondary/50",
                  )}
                >
                  <span
                    className={cn(
                      "shrink-0 font-mono text-[11px] transition-colors",
                      selected ? "text-accent-ink" : "text-muted-foreground/70",
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "text-sm leading-relaxed transition-colors",
                      selected ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {item.name}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <p
          className="mt-4 border-t border-border/60 pt-3 text-sm leading-relaxed text-muted-foreground"
          aria-live="polite"
        >
          {current.detail}
        </p>

        <p className="mt-4 border-t border-border/60 pt-3 text-sm leading-relaxed text-foreground">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            Result
          </span>
          <br />
          {flow.result}
        </p>
      </div>
    </div>
  );
}
