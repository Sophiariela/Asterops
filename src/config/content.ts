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
    headline: "Technology built around your business.",
    description:
      "From digital experiences to custom software and automation, we build solutions that help businesses operate, grow and evolve.",
    primaryCta: { label: "Start a project", href: "/contact" },
    secondaryCta: { label: "Explore our work", href: "/projects" },
    proofCaption: "Shipped by Aster — Good Vibes Va’a and Fulô Crochet.",
  },

  /**
   * Intro da seção explorável.
   *
   * As frentes em si vivem em `config/services.ts`, que é a fonte única
   * compartilhada com o mega menu. Duplicá-las aqui foi o que fez a home
   * prometer quatro áreas enquanto a navegação falava em seis.
   */
  solutions: {
    eyebrow: "What we build",
    title: "Six areas. Choose one and see how it works.",
    description:
      "Each area carries real solutions from the catalogue, plus room for custom scope. Select one to see the problem it removes, how the work runs, and a working demonstration of the idea.",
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
        id: "design-build",
        title: "Design & Build",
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
        id: "launch-evolve",
        title: "Launch & Evolve",
        summary: "Real flows get exercised, it goes live, and it keeps improving.",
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
    headline: "An independent studio, building technology around real business needs.",
    description:
      "Aster is an independent digital products and software studio. We combine product strategy, interface design and engineering to build the digital infrastructure behind a working business — from the website a customer sees to the system the team works in.",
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
  /** Abordagem de desenvolvimento. */
  approach: {
    eyebrow: "Our approach",
    title: "The problem gets understood before anything gets built.",
    description:
      "Discovery is not a formality here. It is where we find out whether the thing you asked for is the thing that fixes the problem.",
    items: [
      {
        title: "Requirements before architecture",
        description:
          "The data model follows how the business is actually shaped. Get that wrong and every screen built on top of it costs more than it should.",
      },
      {
        title: "Phased, not big-bang",
        description:
          "A first release that solves the sharpest problem, then additions on the same foundation. Nothing depends on one switchover weekend going well.",
      },
      {
        title: "Built to be operated",
        description:
          "Admin tooling and documentation are part of the delivery, because software nobody can edit becomes a dependency on us — and that is not a service.",
      },
    ],
  },

  /** Como a relação com a empresa funciona. */
  engagement: {
    eyebrow: "Working together",
    title: "How an engagement actually works.",
    description:
      "Remote, worldwide, and direct — you talk to the people building the thing, not to an account layer in between.",
    items: [
      {
        title: "You describe the problem, we define the solution",
        description:
          "There is no toolkit to assemble yourself and no onboarding course. Configuring, integrating and deploying is the service.",
      },
      {
        title: "Scope in writing, before development",
        description:
          "Deliverables, explicit exclusions, commercial model and timeline are agreed up front. The commercial model depends on the type of work, so it is named per solution rather than as one monthly price.",
      },
      {
        title: "Checkpoints you can open",
        description:
          "You get a working environment during the build, not a silent phase ending in a reveal.",
      },
    ],
  },

  /** Visão sobre tecnologia e negócio. */
  viewpoint: {
    eyebrow: "What we think",
    title: "Technology is only worth what it removes.",
    description:
      "Most businesses do not need more software. They need fewer places where the same work gets done twice.",
    items: [
      {
        title: "The best automation is the one you can explain",
        description:
          "If nobody on the team can say what a workflow does when it fails, it has moved the problem rather than solved it.",
      },
      {
        title: "An integration is work, not a feature",
        description:
          "Anything depending on a third party — a payment provider, the WhatsApp Business Platform, an external API — gets presented as scoped work, never as something already shipped.",
      },
      {
        title: "Boring architecture outlives clever architecture",
        description:
          "We pick the stack a future developer can pick up, because the project has to survive after the excitement of building it has passed.",
      },
    ],
  },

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
