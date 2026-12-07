import type {
  AboutContent,
  CommercialModelCopy,
  ContactContent,
  HomeContent,
  ProjectCaseNote,
} from "@/types";

/**
 * Copy pública do site, em inglês.
 *
 * Catálogo, projetos e dúvidas vêm do banco; o que está aqui é a moldura
 * editorial das páginas. Texto do hero e rótulo de CTA têm versão editável
 * em `SiteSettings` (painel /admin/settings) — isto é o padrão de fábrica.
 *
 * Regra que vale para todo este arquivo: nenhuma estatística, nenhum cliente
 * inventado, nenhum depoimento. Integração só aparece quando está cadastrada
 * em `Service.integrations`, no banco.
 */
export const homeContent: HomeContent = {
  hero: {
    eyebrow: "Digital Products & Software Studio",
    headline: "From the website your customers see to the system your team works in.",
    description:
      "Aster designs, builds and deploys the websites, business systems and automation a company actually operates on.",
    primaryCta: { label: "Start a project", href: "/contact" },
    secondaryCta: { label: "Explore solutions", href: "/solutions" },
    proofCaption: "Shipped by Aster — Good Vibes Va’a and Fulô Crochet.",
  },

  /**
   * As quatro frentes, exploráveis.
   *
   * Nome, código e lista de soluções vêm da `ServiceCategory` no banco; o
   * `slug` abaixo é a chave que liga esta copy editorial à categoria certa.
   * Área sem copy aqui ainda aparece — cai no texto do banco.
   */
  solutions: {
    eyebrow: "What we build",
    title: "Four areas. Choose one and see how it works.",
    description:
      "Each area carries its own catalogue of defined solutions, plus room for custom scope. Select one to see what it does, the problem it removes, and a working demonstration of the idea.",
    areas: [
      {
        slug: "web-digital-experience",
        does: "Websites, landing pages, storefronts and web applications — the part of the business a customer actually touches.",
        problem:
          "A site that looks fine but converts nobody, cannot be updated without a developer, or falls apart on the phone where most visitors arrive.",
        how: "We structure the page around the decision a visitor has to make, build it in Next.js, and ship it with analytics and a working enquiry path from day one.",
        ctaLabel: "Scope a web project",
      },
      {
        slug: "business-software",
        does: "CRM, booking and scheduling, dashboards, workflow and inventory systems — the software a team works inside every day.",
        problem:
          "The operation runs on spreadsheets, message threads and memory, so nobody can answer what happened last month without rebuilding it by hand.",
        how: "We map the real process first, model the data underneath it, then build the screens the team needs — admin and reporting included, not sold back to you later.",
        ctaLabel: "Scope a system",
      },
      {
        slug: "automation-ai",
        does: "Workflow automation, WhatsApp and API integrations, and AI agents with a defined job and a human escalation path.",
        problem:
          "The same task gets done by hand several times a day, and every handoff between tools is a person copying data from one screen into another.",
        how: "We trace the workflow end to end, automate the steps that are genuinely repeatable, and leave the judgement calls to a person — with the escalation route written into the scope.",
        ctaLabel: "Scope an automation",
      },
      {
        slug: "custom-software-development",
        does: "MVPs, custom platforms, and modernization of systems that already exist but no longer hold.",
        problem:
          "Nothing off the shelf fits how the business actually works — or the thing that did fit was built years ago and now blocks every change.",
        how: "We phase it: a first release that solves the sharpest problem, then additions on the same architecture, so the next phase is an addition rather than a rewrite.",
        ctaLabel: "Scope a build",
      },
    ],
  },

  selectedWork: {
    eyebrow: "Selected work",
    title: "What the studio has shipped.",
    description:
      "Two live client projects. Open either one to read the business context, what we built, and what it runs on — then go and use the real thing.",
  },

  /**
   * Processo em três etapas, selecionáveis.
   *
   * Eram cinco parágrafos estáticos lidos de uma vez. As cinco etapas
   * continuam todas aqui — descoberta e escopo viraram Discover; teste,
   * lançamento e suporte viraram Launch — mas o visitante lê uma por vez,
   * por escolha.
   */
  process: {
    eyebrow: "Our process",
    title: "How a project actually runs.",
    description:
      "The same three stages whether it is a landing page or a custom platform. What changes is the depth of each, and that gets agreed in writing before development starts.",
    stages: [
      {
        step: "01",
        id: "discover",
        title: "Discover",
        summary: "We map how the business works today, before anything gets designed.",
        activities: [
          "Discovery call at no cost — the goal, the constraints, and who will actually use the thing",
          "Mapping the current process, including the parts running on spreadsheets and memory",
          "Separating what is genuinely breaking from what is merely annoying",
          "Technical review of whatever already exists and has to keep working",
        ],
        deliverables: [
          "A written scope: deliverables, explicit exclusions, and the technical approach",
          "Commercial model and timeline, agreed before development starts",
        ],
      },
      {
        step: "02",
        id: "build",
        title: "Build",
        summary: "Interface and engineering together, with checkpoints you can open in a browser.",
        activities: [
          "Interface designed against real content, never placeholder text",
          "Development in visible increments you review as they land",
          "Data model and admin tooling built alongside the public surface",
          "Integrations scoped honestly — anything needing third-party approval is flagged as such",
        ],
        deliverables: [
          "A working environment you can open and use during the build",
          "Admin tooling, so the content and the data stay yours to edit",
        ],
      },
      {
        step: "03",
        id: "launch",
        title: "Launch",
        summary: "Real flows get exercised, then it goes live — and stays supported.",
        activities: [
          "Testing the actual journeys on real devices, not just the happy path",
          "Deployment, domain, environment and analytics configuration",
          "Handover with documentation for whoever operates it",
          "Maintenance and improvements, according to the agreement",
        ],
        deliverables: [
          "A deployed system, with its environment documented",
          "A support arrangement, priced separately from the build",
        ],
      },
    ],
  },

  /**
   * Três afirmações, não seis.
   *
   * O resto do que estava aqui vive em /about como princípios — manter os
   * dois era a mesma seção escrita duas vezes.
   */
  whyAster: {
    eyebrow: "How we work",
    title: "A studio that commits to the scope it signs.",
    description:
      "No awards to cite and no invented statistics. What we can show you is how the work is run.",
    items: [
      {
        title: "A scope you can read",
        description:
          "Deliverables, exclusions, commercial model and timeline are written down before development starts, so there is no argument about them later.",
      },
      {
        title: "Integrations treated honestly",
        description:
          "Anything depending on a third party — a payment provider, the WhatsApp Business Platform, an external API — is presented as scoped work, never as a feature that already exists.",
      },
      {
        title: "Architecture you can extend",
        description:
          "Projects are structured so the next phase is an addition, not a rewrite. You can start with one piece and grow into the rest.",
      },
    ],
  },

  faq: {
    eyebrow: "FAQ",
    title: "What clients ask before starting.",
    description:
      "If your question is not here, send it through the project form — you will get the same answer we would give on a call.",
  },

  finalCta: {
    title: "Have a project in mind?",
    description: "Tell us what you want to build. We’ll help define the right digital solution.",
    primaryCta: { label: "Start Your Project", href: "/contact" },
    secondaryCta: { label: "Explore Solutions", href: "/solutions" },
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

/**
 * Notas de case dos projetos, por slug.
 *
 * Tudo aqui é verificável: abre o projeto no ar e confere. Good Vibes Va’a
 * tem catálogo de experiência e reserva em quatro passos; Fulô Crochet tem
 * catálogo e página de produto, desenhados primeiro para o celular. Não há
 * número de resultado, cliente inventado nem depoimento — não existe versão
 * comprovável disso, então não entra.
 *
 * Projeto sem nota aqui cai em `fullDescription`, do banco.
 */
export const caseNotes: Record<string, ProjectCaseNote> = {
  "good-vibes-vaa": {
    context:
      "An outrigger canoe operator selling guided experiences on the water, where every booking occupies a boat, a time slot and a guide.",
    problem:
      "Availability is finite and perishable. Taking reservations through messages means double-booking, no record of who is coming, and a guide reconstructing the day's schedule by hand each morning.",
    built: [
      "The public website, including the catalogue of available experiences",
      "A guided four-step reservation journey, from choosing an experience to confirming",
      "Availability managed by the operator behind the booking flow",
      "Deployed on Vercel, with the site and the booking surface in one codebase",
    ],
    functionality: [
      "Experience catalogue a visitor can browse before committing",
      "Four-step booking flow that holds a specific slot",
      "Operator-side control of what is open and when",
      "Mobile layout for visitors arriving from a phone",
    ],
  },
  "fulo-crochet": {
    context:
      "A handmade crochet brand selling finished pieces, where stock is genuinely limited because each item is made by hand.",
    problem:
      "Selling handmade goods through social posts means the catalogue disappears into a feed, and customers ask the same questions about sizes and materials in direct messages instead of reading them.",
    built: [
      "An online storefront with the product catalogue",
      "A detail page per product, with imagery and the information buyers ask for",
      "A mobile-first layout, because that is where the brand's customers arrive from",
    ],
    functionality: [
      "Product catalogue that stays browsable instead of scrolling away",
      "Product detail pages carrying imagery and specifics",
      "Layout designed for the phone first, not adapted down to it",
    ],
  },
};
