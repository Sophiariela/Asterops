"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { useTabs } from "@/components/shared/use-tabs";

/**
 * Como um site de negocio e estruturado.
 *
 * Esqueleto clicável em vez de screenshot inventado: cada bloco da página é
 * um botão, e selecionar explica qual é o trabalho daquele bloco e o que a
 * Aster constrói ali. É padrão estrutural, não template — por isso a forma
 * é wireframe, e não uma interface fingindo ser um site real.
 */

const blocks = [
  {
    id: "homepage",
    name: "Homepage",
    /** Barras do esqueleto: largura relativa de cada linha. */
    skeleton: [70, 46, 30],
    job: "Say what the business does, who it is for, and what to do next — inside one screen.",
    builds: [
      "One headline that names the offer, not the industry",
      "A single primary action, with a quieter second option",
      "Proof the business is real: a live project, a photograph, a name",
    ],
  },
  {
    id: "services",
    name: "Services",
    skeleton: [40, 88, 88],
    job: "Turn a flat list of services into something a visitor can select themselves from.",
    builds: [
      "A structure per offer, so each one can be read on its own",
      "Its own page when search traffic matters for that service",
      "Plain wording — what it is, who it suits, what it costs to run",
    ],
  },
  {
    id: "about",
    name: "About",
    skeleton: [34, 62, 62, 44],
    job: "Answer the only question a sceptical visitor is actually asking: why believe you.",
    builds: [
      "Who does the work, and how the work is run",
      "Real projects with real screenshots, linked to the live thing",
      "No stock mockups, borrowed logos or invented numbers",
    ],
  },
  {
    id: "contact",
    name: "Contact",
    skeleton: [52, 100, 100, 36],
    job: "Make getting in touch the easiest thing on the page, and make the enquiry land somewhere.",
    builds: [
      "A form that validates before it submits, and says what went wrong",
      "A notification to you, so nothing sits unread",
      "The enquiry recorded in a database you own",
    ],
  },
];

export function WebsiteStructureDemo() {
  const { active, tabProps, panelProps, onKeyDown } = useTabs(blocks.length);
  const block = blocks[active];

  return (
    <div className="grid gap-5 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] sm:gap-6">
      {/* O esqueleto da página é o próprio seletor. */}
      <div
        role="tablist"
        aria-label="Pages of a business website"
        onKeyDown={onKeyDown}
        className="flex flex-col gap-2"
      >
        {blocks.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.id}
              type="button"
              {...tabProps(index, "site-structure")}
              className={cn(
                "group flex flex-col gap-1.5 rounded-md border px-3 py-3 text-left transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                selected
                  ? "border-accent/50 bg-accent/[0.07]"
                  : "border-border/70 hover:border-border hover:bg-secondary/60",
              )}
            >
              <span
                className={cn(
                  "font-mono text-[10px] uppercase tracking-[0.14em] transition-colors",
                  selected ? "text-accent-ink" : "text-muted-foreground",
                )}
              >
                {item.name}
              </span>
              <span className="flex flex-col gap-1" aria-hidden>
                {item.skeleton.map((width, i) => (
                  <span
                    key={i}
                    style={{ width: `${width}%` }}
                    className={cn(
                      "h-1.5 rounded-sm transition-colors",
                      selected ? "bg-accent/35" : "bg-muted-foreground/20",
                    )}
                  />
                ))}
              </span>
            </button>
          );
        })}
      </div>

      <div {...panelProps(active, "site-structure")} className="flex flex-col gap-4">
        <p className="text-sm leading-relaxed text-foreground">{block.job}</p>
        <div className="flex flex-col gap-2 border-t border-border/60 pt-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            What Aster builds here
          </span>
          <ul className="flex flex-col gap-1.5">
            {block.builds.map((line) => (
              <li key={line} className="text-sm leading-relaxed text-muted-foreground">
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
