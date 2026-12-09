"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { DemoSwitchInline } from "@/components/demos/demo-switch";

/**
 * Conversa roteirizada de um agente com trabalho definido.
 *
 * Quatro cenarios, escolhidos pelo visitante. Avanca por clique, uma
 * mensagem por vez, e cada cenario termina onde um agente honesto tem de
 * terminar: escalando para uma pessoa quando a pergunta sai do que ele
 * recebeu, ou devolvendo um resultado concreto.
 *
 * A anotacao ao lado da resposta diz qual acao o agente executou (consultou
 * agenda, reservou, classificou, escalou). E isso que o cliente precisa
 * entender — nao a ilusao de que o robo resolve tudo.
 */

type Turn = {
  from: "visitor" | "agent" | "system";
  text: string;
  /** Acao executada pelo agente naquele turno. */
  action?: string;
};

type Scenario = { id: string; name: string; summary: string; script: Turn[] };

const scenarios: Scenario[] = [
  {
    id: "questions",
    name: "Answering questions",
    summary: "Answers from your own material, and says so when the answer is not in it.",
    script: [
      { from: "visitor", text: "Do you run sessions if it rains?" },
      {
        from: "agent",
        text: "Light rain is fine and sessions run as normal. If there is lightning or a storm warning, we move you to the next available slot at no cost.",
        action: "Answered from your published policy",
      },
      { from: "visitor", text: "And what if I want a refund instead?" },
      {
        from: "agent",
        text: "I do not have a refund policy on file, so I am not going to guess at one. I am passing this to the team now.",
        action: "Declined to invent · escalated",
      },
      {
        from: "system",
        text: "The agent answers from material you gave it. Outside that, it hands over rather than improvising.",
      },
    ],
  },
  {
    id: "booking",
    name: "Collecting a booking",
    summary: "Gathers what a booking needs, checks availability, holds the slot.",
    script: [
      { from: "visitor", text: "Hi — do you have space for four people on Saturday morning?" },
      {
        from: "agent",
        text: "We do. Saturday at 09:00 has four places left. Want me to hold them for fifteen minutes while you decide?",
        action: "Checked live availability",
      },
      { from: "visitor", text: "Yes please. Is it suitable for complete beginners?" },
      {
        from: "agent",
        text: "It is — the 09:00 session is beginner-led and equipment is included. I have held four places for you until 10:42.",
        action: "Held four places, 15-minute expiry",
      },
      { from: "visitor", text: "Can we pay half now and half on the day?" },
      {
        from: "agent",
        text: "That one is outside what I can confirm. I am passing this to the team now, and someone will reply here shortly.",
        action: "Escalated to a person",
      },
      {
        from: "system",
        text: "Handed over with the full thread attached. The agent does not invent a payment policy it was never given.",
      },
    ],
  },
  {
    id: "triage",
    name: "Organizing requests",
    summary: "Classifies what arrives so the queue is sorted before anyone opens it.",
    script: [
      {
        from: "visitor",
        text: "The invoice from last month has the wrong company name and we need it reissued before Friday.",
      },
      {
        from: "agent",
        text: "Noted — a billing correction with a Friday deadline. I have logged it and flagged the date.",
        action: "Classified: billing · deadline captured",
      },
      {
        from: "agent",
        text: "I have attached last month's invoice to the record so whoever picks it up is not hunting for it.",
        action: "Linked the related record",
      },
      {
        from: "system",
        text: "The request reaches a person already categorised, dated and with its context attached.",
      },
    ],
  },
  {
    id: "internal",
    name: "Internal workflows",
    summary: "Answers the team's own repeated questions against internal records.",
    script: [
      { from: "visitor", text: "How many places are still open across next week?" },
      {
        from: "agent",
        text: "Eleven across six sessions. Tuesday evening and Thursday morning are the two that are nearly empty.",
        action: "Queried the booking records",
      },
      { from: "visitor", text: "Can you discount the empty ones to fill them?" },
      {
        from: "agent",
        text: "Changing prices is outside what I am allowed to do. I can draft the change for someone to approve.",
        action: "Refused — outside its permissions",
      },
      {
        from: "system",
        text: "What the agent may read and what it may change are separate decisions, both set per project.",
      },
    ],
  },
];

export function AgentDemo() {
  const [scenarioIndex, setScenarioIndex] = React.useState(0);
  const scenario = scenarios[scenarioIndex];
  const [shown, setShown] = React.useState(2);
  const done = shown >= scenario.script.length;

  // Trocar de cenario recomeca a conversa.
  React.useEffect(() => {
    setShown(2);
  }, [scenarioIndex]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Pick a scenario
        </span>
        <DemoSwitchInline
          label="Agent scenarios"
          options={scenarios.map((item) => ({ id: item.id, label: item.name }))}
          active={scenarioIndex}
          onSelect={setScenarioIndex}
        />
        <p className="text-xs leading-relaxed text-muted-foreground">{scenario.summary}</p>
      </div>

      <ol className="flex flex-col gap-3 border-t border-border/60 pt-4" aria-live="polite">
        {scenario.script.slice(0, shown).map((turn, index) => {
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
          <Button size="sm" onClick={() => setShown((n) => Math.min(n + 1, scenario.script.length))}>
            Next message
          </Button>
        )}
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
          {Math.min(shown, scenario.script.length)} / {scenario.script.length}
        </span>
      </div>
    </div>
  );
}
