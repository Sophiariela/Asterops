"use client";

import * as React from "react";

import { DemoFrame } from "@/components/demos/demo-frame";
import { WebsiteStructureDemo } from "@/components/demos/website-structure-demo";
import { StorefrontDemo } from "@/components/demos/storefront-demo";
import { DashboardDemo } from "@/components/demos/dashboard-demo";
import { WorkflowDemo } from "@/components/demos/workflow-demo";
import { AgentDemo } from "@/components/demos/agent-demo";
import { PhasedBuildDemo } from "@/components/demos/phased-build-demo";

/**
 * Qual demonstração pertence a qual frente.
 *
 * A chave é o `id` de `ServiceArea`, e o mapeamento é um-para-um: as seis
 * frentes da navegação têm exatamente uma demonstração cada. Era isto que
 * faltava quando a taxonomia tinha quatro categorias e duas delas
 * precisavam de um seletor interno.
 *
 * Toda `caption` separa o que é ilustrativo do que seria real num projeto —
 * requisito do briefing, e a diferença entre demonstrar e mentir.
 */

type DemoDefinition = {
  label: string;
  caption: string;
  Component: React.ComponentType;
};

const demosByArea: Record<string, DemoDefinition> = {
  websites: {
    label: "How a business website is structured",
    caption:
      "An illustrative wireframe of a structural pattern we build to — not a template, and not a specific client's site.",
    Component: WebsiteStructureDemo,
  },
  ecommerce: {
    label: "Storefront with a working cart",
    caption:
      "The cart works; the catalogue does not exist. A real build connects to a payment provider and to your own product data.",
    Component: StorefrontDemo,
  },
  "business-software": {
    label: "An internal operations dashboard",
    caption:
      "Navigation is real, the figures are illustrative. A real build reads your database and your payment provider's records.",
    Component: DashboardDemo,
  },
  automation: {
    label: "Trigger, actions, result",
    caption:
      "An illustrative automation. Which steps are possible depends on what each tool exposes — anything needing third-party approval is scoped work, never assumed.",
    Component: WorkflowDemo,
  },
  "ai-agents": {
    label: "An agent handling a booking enquiry",
    caption:
      "A scripted demonstration, not a live model. The job, the knowledge source and the escalation path are defined per project.",
    Component: AgentDemo,
  },
  custom: {
    label: "How a custom build gets phased",
    caption:
      "Illustrative phasing. Yours comes out of discovery and gets written into the scope before development starts.",
    Component: PhasedBuildDemo,
  },
};

export function hasDemo(areaId: string): boolean {
  return Boolean(demosByArea[areaId]);
}

export function DemoPanel({ areaId }: { areaId: string }) {
  const demo = demosByArea[areaId];
  if (!demo) return null;

  const { Component } = demo;

  return (
    <DemoFrame label={demo.label} caption={demo.caption}>
      {/* `key` remonta a demo ao trocar de frente, para o estado interno
          (carrinho, passo da conversa) não vazar de uma para a outra. */}
      <Component key={areaId} />
    </DemoFrame>
  );
}
