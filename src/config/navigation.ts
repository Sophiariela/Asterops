import type { FooterColumn, NavLink } from "@/types";

/**
 * Navegação principal — quatro itens.
 *
 * "Work" aponta para /projects: o rótulo encurtou na redução de 2026-12, a
 * rota não, para não quebrar link existente nem o que já está indexado.
 */
export const headerNav: NavLink[] = [
  { label: "Solutions", href: "/solutions" },
  { label: "Work", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const headerCta: NavLink = {
  label: "Start a project",
  href: "/contact",
};

export function buildFooterColumns(contactEmail: string): FooterColumn[] {
  return [
    {
      title: "Solutions",
      links: [
        // Rótulo curto de propósito: o nome inteiro não cabe numa coluna do
        // colofão em nenhuma largura, e link não pode quebrar em duas linhas.
        { label: "Web & Digital", href: "/solutions/web-digital-experience" },
        { label: "Business Software", href: "/solutions/business-software" },
        { label: "Automation & AI", href: "/solutions/automation-ai" },
        { label: "Custom Development", href: "/solutions/custom-software-development" },
      ],
    },
    {
      title: "Studio",
      links: [
        { label: "About Aster", href: "/about" },
        { label: "Work", href: "/projects" },
        { label: "Our process", href: "/#process" },
      ],
    },
    {
      title: "Contact",
      links: [
        { label: "Start a project", href: "/contact" },
        { label: contactEmail, href: `mailto:${contactEmail}` },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy", href: "/legal/privacy" },
        { label: "Terms", href: "/legal/terms" },
      ],
    },
  ];
}
