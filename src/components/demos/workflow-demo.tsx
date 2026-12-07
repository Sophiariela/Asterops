"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";
import { useTabs } from "@/components/shared/use-tabs";

/**
 * Gatilho → ações → resultado.
 *
 * O visitante escolhe o gatilho e a cadeia se revela em ordem. A ordem é a
 * informação, então a lista é numerada em mono e revelada em sequência —
 * quem pediu `prefers-reduced-motion` recebe a cadeia inteira de uma vez,
 * sem translado.
 */

const flows = [
  {
    id: "enquiry",
    trigger: "A new enquiry arrives from the website",
    actions: [
      "The submission is validated and written to your database",
      "You get a notification with the message and the source page",
      "The lead is created in the CRM at the first stage",
      "The sender gets an acknowledgement, so nobody wonders if it went through",
    ],
    result: "Nothing sits in an inbox unread, and every lead has a record with a stage.",
  },
  {
    id: "booking",
    trigger: "A booking is confirmed",
    actions: [
      "The slot is held so it cannot be double-sold",
      "A confirmation goes out with the details and what to bring",
      "A reminder is scheduled for the day before",
      "The staff calendar is updated with who is covering it",
    ],
    result: "Fewer no-shows, and no one reconstructing the day's schedule by hand each morning.",
  },
  {
    id: "payment",
    trigger: "A payment is received",
    actions: [
      "The order or booking is marked paid against the provider's record",
      "A receipt goes to the customer automatically",
      "Stock or availability is decremented",
      "The figure lands in the operations dashboard",
    ],
    result: "The numbers reconcile without an end-of-month spreadsheet session.",
  },
];

export function WorkflowDemo() {
  const { active, tabProps, panelProps, onKeyDown } = useTabs(flows.length);
  const reduced = useReducedMotion();
  const flow = flows[active];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Pick a trigger
        </span>
        <div
          role="tablist"
          aria-label="Automation triggers"
          onKeyDown={onKeyDown}
          className="flex flex-col gap-2"
        >
          {flows.map((item, index) => {
            const selected = index === active;
            return (
              <button
                key={item.id}
                type="button"
                {...tabProps(index, "workflow")}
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

      <div {...panelProps(active, "workflow")} className="border-t border-border/60 pt-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Then, automatically
        </span>

        {/* `key` força a cadeia a reanimar quando o gatilho muda. */}
        <motion.ol
          key={flow.id}
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: reduced ? 0 : 0.07 } },
          }}
          className="mt-3 flex flex-col gap-2.5"
        >
          {flow.actions.map((action, index) => (
            <motion.li
              key={action}
              variants={
                reduced
                  ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
                  : {
                      hidden: { opacity: 0, x: -8 },
                      visible: { opacity: 1, x: 0, transition: { duration: 0.3, ease: "easeOut" } },
                    }
              }
              className="flex gap-3"
            >
              <span className="shrink-0 font-mono text-[11px] text-accent-ink">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-sm leading-relaxed text-muted-foreground">{action}</span>
            </motion.li>
          ))}
        </motion.ol>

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
