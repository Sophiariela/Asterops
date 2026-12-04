import type { AboutContent, CommercialModelCopy, ContactContent, HomeContent } from "@/types";

/**
 * Copy pública do site, em inglês.
 *
 * Catálogo, projetos e dúvidas vêm do banco; o que está aqui é a moldura
 * editorial das páginas. Texto do hero e rótulo de CTA têm versão editável
 * em `SiteSettings` (painel /admin/settings) — isto é o padrão de fábrica.
 */
export const homeContent: HomeContent = {
  hero: {
    headline: "Digital products. Built around your business.",
    description:
      "Websites, software and automation designed to make businesses work better.",
    primaryCta: { label: "Start a project", href: "/contact" },
    secondaryCta: { label: "Explore our work", href: "/projects" },
  },

  whatWeDo: {
    eyebrow: "What we do",
    title: "Four ways the studio builds.",
  },

  selectedWork: {
    eyebrow: "Selected work",
    title: "Projects in production.",
  },

  process: {
    eyebrow: "How we work",
    title: "Three stages, scoped in writing.",
    steps: [
      {
        step: "01",
        title: "Strategy",
        description:
          "Understanding the business, defining requirements and planning the right solution.",
      },
      {
        step: "02",
        title: "Development",
        description: "Designing and building the product around real business needs.",
      },
      {
        step: "03",
        title: "Delivery",
        description: "Testing, launching and providing ongoing support when required.",
      },
    ],
  },

  /**
   * Fechamento reaproveitado por /projects, /solutions e a página de
   * categoria — por isso o CTA secundário continua aqui. A home renderiza
   * só o primário, para não repetir o mesmo botão três vezes na página.
   */
  finalCta: {
    title: "Have something in mind?",
    description: "Let’s turn your business needs into a digital solution.",
    primaryCta: { label: "Start a project", href: "/contact" },
    secondaryCta: { label: "Explore our work", href: "/projects" },
  },
};

export const aboutContent: AboutContent = {
  hero: {
    eyebrow: "About",
    headline: "A studio for the software a business actually runs on.",
    description:
      "Aster is a digital products and software studio. We combine product strategy, interface design and engineering to build the digital infrastructure behind modern businesses — from the website a customer sees to the system the team works in.",
  },
  mission: {
    eyebrow: "How we work",
    title: "You hire a team, not a platform.",
    description:
      "You describe the problem; we define the solution, build it, integrate it and put it into production. There is no toolkit to assemble yourself and no onboarding course — implementation is the service, not your homework.",
  },
  capabilities: [
    {
      title: "We build digital experiences",
      description:
        "Websites, landing pages, storefronts and web applications — designed to be used, and built to perform on real devices and real connections.",
    },
    {
      title: "We develop software products and business systems",
      description:
        "CRMs, booking systems, dashboards, workflow tools and inventory software, shaped around how a specific business operates.",
    },
    {
      title: "We automate and connect operations",
      description:
        "Workflow automation, API and system integrations, and AI-assisted tooling with a defined scope and a human escalation path.",
    },
  ],
  principles: [
    {
      title: "Outcome before technology",
      description:
        "The project starts at the operational problem, not at the stack we would enjoy using.",
    },
    {
      title: "Implementation is the service",
      description:
        "Configuring, integrating and deploying is part of the delivery — never handed back to the client.",
    },
    {
      title: "No promise outside the scope",
      description:
        "An integration that depends on external approval is presented as scoped work, never as a shipped feature.",
    },
    {
      title: "Built to be operated",
      description: "What we deliver has to survive daily use, not just look right on launch day.",
    },
  ],
  closingCta: {
    title: "Want to know what this would look like for your business?",
    description:
      "Tell us how the operation runs today. You get back a direction, a scope and a next step.",
    primaryCta: { label: "Start a Project", href: "/contact" },
    secondaryCta: { label: "See projects", href: "/projects" },
  },
};

export const contactContent: ContactContent = {
  hero: {
    eyebrow: "Start a project",
    headline: "Tell us what you want to build.",
    description:
      "The more concrete the problem — a website, a booking flow, a system your team lives in, an integration that keeps breaking — the more direct the answer. We reply within one business day.",
  },
  info: [
    { label: "Response", value: "Within one business day" },
    { label: "Engagements", value: "Remote, worldwide" },
    { label: "First step", value: "Discovery call, no cost" },
  ],
};

/**
 * Explicação de cada modelo comercial.
 *
 * O briefing proíbe cartão de preço mensal genérico para todo serviço: o
 * modelo depende do tipo de trabalho, e a página de cada solução diz qual é
 * o seu. Preço só aparece quando existe — não se inventa número.
 */
export const commercialModelCopy: Record<string, CommercialModelCopy> = {
  FIXED_SCOPE: {
    label: "Fixed-scope project",
    description:
      "Deliverables are defined up front and quoted as one project. Best when the requirement is clear enough to write down completely before we start.",
  },
  CUSTOM_QUOTE: {
    label: "Custom project quote",
    description:
      "Scope comes out of discovery, then gets quoted. Used where the feature set genuinely depends on how your business works.",
  },
  SETUP_PLUS_MAINTENANCE: {
    label: "Setup + recurring maintenance",
    description:
      "An implementation fee for the build, plus a recurring fee covering hosting, monitoring, support and any API usage the solution depends on.",
  },
  SUBSCRIPTION: {
    label: "Product subscription",
    description:
      "Only used for Aster software that is already operational and commercially available — never for work that still has to be developed.",
  },
};

/** Rótulos da regra de honestidade do catálogo. */
export const availabilityCopy: Record<string, { label: string; description: string }> = {
  OPERATIONAL_PRODUCT: {
    label: "Operational product",
    description: "Already built and running in production. Can be deployed and configured for you.",
  },
  CUSTOM_DEVELOPMENT: {
    label: "Custom development",
    description:
      "Built for your project. The studio has delivered this type of work, and each build is scoped from your requirements.",
  },
  DEMONSTRATION: {
    label: "Demonstration",
    description: "Shown here as a product demonstration. Not a deployed client system.",
  },
};
