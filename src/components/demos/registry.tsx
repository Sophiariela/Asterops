"use client";

import * as React from "react";

import { DemoFrame, DemoSwitch } from "@/components/demos/demo-frame";
import { WebsiteStructureDemo } from "@/components/demos/website-structure-demo";
import { StorefrontDemo } from "@/components/demos/storefront-demo";
import { DashboardDemo } from "@/components/demos/dashboard-demo";
import { WorkflowDemo } from "@/components/demos/workflow-demo";
import { AgentDemo } from "@/components/demos/agent-demo";
import { PhasedBuildDemo } from "@/components/demos/phased-build-demo";

/**
 * Qual demonstração pertence a qual frente do catálogo.
 *
 * A chave é o slug da `ServiceCategory`, então o seletor de soluções lê o
 * banco e encontra a demonstração sem acoplar índice de array a categoria.
 * Área sem demonstração cadastrada simplesmente não mostra moldura — nada
 * de placeholder vazio.
 *
 * Toda `caption` separa o que é ilustrativo do que seria real num projeto.
 * É requisito do briefing e também a diferença entre demonstrar e mentir.
 */

type DemoDefinition = {
  id: string;
  /** Rótulo curto, usado no seletor quando a área tem mais de uma demo. */
  name: string;
  /** Rótulo da barra da moldura. */
  label: string;
  caption: string;
  Component: React.ComponentType;
};

const demosBySlug: Record<string, DemoDefinition[]> = {
  "web-digital-experience": [
    {
      id: "structure",
      name: "Website",
      label: "How a business website is structured",
      caption:
        "An illustrative wireframe of a structural pattern we build to — not a template, and not a specific client's site.",
      Component: WebsiteStructureDemo,
    },
    {
      id: "storefront",
      name: "Storefront",
      label: "Storefront with a working cart",
      caption:
        "The cart works; the catalogue does not exist. A real build connects to a payment provider and to your own product data.",
      Component: StorefrontDemo,
    },
  ],
  "business-software": [
    {
      id: "dashboard",
      name: "Dashboard",
      label: "An internal operations dashboard",
      caption:
        "Navigation is real, the figures are illustrative. A real build reads your database and your payment provider's records.",
      Component: DashboardDemo,
    },
  ],
  "automation-ai": [
    {
      id: "workflow",
      name: "Workflow",
      label: "Trigger, actions, result",
      caption:
        "An illustrative automation. Which steps are possible depends on what each tool exposes — anything needing third-party approval is scoped work, never assumed.",
      Component: WorkflowDemo,
    },
    {
      id: "agent",
      name: "AI agent",
      label: "An agent handling a booking enquiry",
      caption:
        "A scripted demonstration, not a live model. The job, the knowledge source and the escalation path are defined per project.",
      Component: AgentDemo,
    },
  ],
  "custom-software-development": [
    {
      id: "phases",
      name: "Phasing",
      label: "How a custom build gets phased",
      caption:
        "Illustrative phasing. Yours comes out of discovery and gets written into the scope before development starts.",
      Component: PhasedBuildDemo,
    },
  ],
};

export function hasDemo(slug: string): boolean {
  return (demosBySlug[slug]?.length ?? 0) > 0;
}

export function DemoPanel({ slug }: { slug: string }) {
  const demos = demosBySlug[slug];
  const [index, setIndex] = React.useState(0);

  // Trocar de área volta para a primeira demonstração da nova área.
  React.useEffect(() => {
    setIndex(0);
  }, [slug]);

  if (!demos || demos.length === 0) return null;

  const demo = demos[Math.min(index, demos.length - 1)];
  const { Component } = demo;

  return (
    <DemoFrame
      label={demo.label}
      caption={demo.caption}
      toolbar={
        demos.length > 1 ? (
          <DemoSwitch
            label="Choose a demonstration"
            options={demos.map((item) => ({ id: item.id, label: item.name }))}
            active={Math.min(index, demos.length - 1)}
            onSelect={setIndex}
          />
        ) : undefined
      }
    >
      <Component />
    </DemoFrame>
  );
}
