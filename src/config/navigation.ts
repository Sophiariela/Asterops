import type { FooterColumn, NavLink } from "@/types";

import { serviceAreas } from "@/config/services";

/**
 * Navegação principal.
 *
 * Dois itens abrem mega menu (`megaMenu`), o resto é link direto. O rótulo
 * continua aqui e não dentro do componente, para o celular e o desktop
 * lerem a mesma lista.
 *
 * "Work" aponta para /projects: a rota do portfolio nao mudou de nome, so o
 * rotulo, que passa a falar a lingua do visitante em vez da do banco.
 */
export type HeaderNavItem =
  | { kind: "link"; label: string; href: string }
  | { kind: "megaMenu"; label: string; href: string; menu: "services" | "segments" };

export const headerNav: HeaderNavItem[] = [
  { kind: "megaMenu", label: "Services", href: "/solutions", menu: "services" },
  { kind: "megaMenu", label: "Who we serve", href: "/who-we-serve", menu: "segments" },
  { kind: "link", label: "Work", href: "/projects" },
  { kind: "link", label: "Blog", href: "/blog" },
  { kind: "link", label: "About Us", href: "/about" },
  { kind: "link", label: "FAQ", href: "/faq" },
];

/** Botão em destaque, à direita. */
export const headerCta: NavLink = {
  label: "Contact Us",
  href: "/contact",
};

export function buildFooterColumns(contactEmail: string): FooterColumn[] {
  return [
    {
      title: "Services",
      links: serviceAreas.map((area) => ({ label: area.name, href: area.href })),
    },
    {
      title: "Studio",
      links: [
        { label: "About Aster", href: "/about" },
        { label: "Who we serve", href: "/who-we-serve" },
        { label: "Projects", href: "/projects" },
        { label: "Blog", href: "/blog" },
        { label: "Our process", href: "/#process" },
      ],
    },
    {
      title: "Contact",
      links: [
        { label: "Contact Us", href: "/contact" },
        { label: "FAQ", href: "/faq" },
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
