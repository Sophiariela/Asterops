"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

/**
 * Conversa roteirizada de um agente com trabalho definido.
 *
 * Avança por clique, uma mensagem por vez, e termina onde um agente honesto
 * tem de terminar: escalando para uma pessoa quando a pergunta sai do que
 * ele recebeu. A anotação ao lado da resposta diz qual ação o agente
 * executou (consultou agenda, reservou, escalou) — é isso que o cliente
 * precisa entender, não a ilusão de que o robô resolve tudo.
 */

type Turn = {
  from: "visitor" | "agent" | "system";
  text: string;
  /** Ação executada pelo agente naquele turno. */
  action?: string;
};

const script: Turn[] = [
  {
    from: "visitor",
    text: "Hi — do you have space for four people on Saturday morning?",
  },
  {
    from: "agent",
    text: "We do. Saturday at 09:00 has four places left. Want me to hold them for fifteen minutes while you decide?",
    action: "Checked live availability",
  },
  {
    from: "visitor",
    text: "Yes please. Is it suitable for complete beginners?",
  },
  {
    from: "agent",
    text: "It is — the 09:00 session is beginner-led and equipment is included. I have held four places for you until 10:42.",
    action: "Held four places, 15-minute expiry",
  },
  {
    from: "visitor",
    text: "Can we pay half now and half on the day?",
  },
  {
    from: "agent",
    text: "That one is outside what I can confirm. I am passing this to the team now, and someone will reply here shortly.",
    action: "Escalated to a person",
  },
  {
    from: "system",
    text: "Handed to a human with the full thread attached. The agent does not invent a payment policy it was never given.",
  },
];

export function AgentDemo() {
  const [shown, setShown] = React.useState(2);
  const done = shown >= script.length;

  return (
    <div className="flex flex-col gap-4">
      <ol className="flex flex-col gap-3" aria-live="polite">
        {script.slice(0, shown).map((turn, index) => {
          if (turn.from === "system") {
            return (
              <li
                key={index}
                className="rounded-md border border-border/70 bg-secondary/40 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground"
              >
                {turn.text}
              </li>
            );
          }

          const isAgent = turn.from === "agent";
          return (
            <li
              key={index}
              className={cn("flex flex-col gap-1", isAgent ? "items-start" : "items-end")}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground/70">
                {isAgent ? "Agent" : "Visitor"}
              </span>
              <p
                className={cn(
                  "max-w-[85%] rounded-lg border px-3 py-2 text-sm leading-relaxed",
                  isAgent
                    ? "border-accent/30 bg-accent/[0.07] text-foreground"
                    : "border-border/70 bg-secondary/50 text-muted-foreground",
                )}
              >
                {turn.text}
              </p>
              {turn.action ? (
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent-ink">
                  ↳ {turn.action}
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>

      <div className="flex items-center gap-3 border-t border-border/60 pt-4">
        {done ? (
          <Button variant="outline" size="sm" onClick={() => setShown(2)}>
            Replay
          </Button>
        ) : (
          <Button size="sm" onClick={() => setShown((n) => Math.min(n + 1, script.length))}>
            Next message
          </Button>
        )}
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
          {Math.min(shown, script.length)} / {script.length}
        </span>
      </div>
    </div>
  );
}
