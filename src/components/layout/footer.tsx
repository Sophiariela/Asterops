import Link from "next/link";
import type { SiteSettings } from "@prisma/client";

import { AsterMark } from "@/components/shared/aster-mark";
import { toWhatsAppHref } from "@/components/shared/whatsapp-link";
import { buildFooterColumns } from "@/config/navigation";
import { siteConfig } from "@/config/site";

/** Mensagem que já vem escrita ao abrir o WhatsApp a partir do rodapé. */
const WHATSAPP_MESSAGE = "Hi! I came from the Aster website and I would like to discuss a project.";

/**
 * Rodapé — colofão (Ft4).
 *
 * Um colofão é a página final de um livro impresso: quem fez, com o quê,
 * onde. Aqui ele substitui as quatro colunas de links com ícones sociais em
 * quadradinhos — que é, junto com a barra de navegação, a dupla mais
 * reconhecível de site gerado.
 *
 * Nenhum link se perdeu: todos continuam, em mono, densos, como índice
 * impresso. O que saiu foi a moldura em volta de cada um.
 */
export function Footer({ settings }: { settings: SiteSettings }) {
  const footerColumns = buildFooterColumns(settings.contactEmail);

  const reach = [
    { label: "Email", value: settings.contactEmail, href: `mailto:${settings.contactEmail}` },
    settings.whatsapp
      ? {
          label: "WhatsApp",
          value: settings.whatsapp,
          href: toWhatsAppHref(settings.whatsapp, WHATSAPP_MESSAGE),
        }
      : null,
    settings.instagramUrl
      ? { label: "Instagram", value: "@aster.ops", href: settings.instagramUrl }
      : null,
  ].filter(Boolean) as { label: string; value: string; href: string }[];

  return (
    <footer className="border-t border-foreground/80">
      <div className="gutter py-16 sm:py-20">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-20">
          <div className="flex max-w-sm items-start gap-5">
            <AsterMark className="mt-1 h-10 w-10 shrink-0 text-accent-ink" weight={2.6} />
            <div className="flex flex-col gap-3">
              <span className="font-display text-3xl leading-none tracking-tight">
                {siteConfig.name}
              </span>
              <p className="text-sm leading-relaxed text-muted-foreground">{settings.footerNote}</p>
            </div>
          </div>

          <div className="grid flex-1 grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:max-w-3xl">
            {footerColumns.map((column) => (
              <div key={column.title} className="flex min-w-0 flex-col gap-4">
                <span className="micro text-muted-foreground">{column.title}</span>
                <ul className="flex flex-col gap-2.5">
                  {column.links.map((link) => {
                    const isExternal =
                      link.href.startsWith("http") || link.href.startsWith("mailto:");
                    return (
                      <li key={link.href} className="min-w-0">
                        <Link
                          href={link.href}
                          className="block truncate font-mono text-[0.78rem] text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noopener noreferrer" : undefined}
                        >
                          {link.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <dl className="mt-14 grid gap-x-8 gap-y-5 border-t border-border pt-8 sm:grid-cols-3">
          {reach.map((item) => (
            <div key={item.label} className="flex min-w-0 flex-col gap-1.5">
              <dt className="micro text-muted-foreground">{item.label}</dt>
              <dd className="min-w-0">
                <Link
                  href={item.href}
                  className="block truncate font-mono text-[0.78rem] text-foreground transition-colors duration-200 hover:text-accent-ink focus-visible:text-accent-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  {item.value}
                </Link>
              </dd>
            </div>
          ))}
        </dl>

        <p className="micro mt-10 flex flex-wrap gap-x-6 gap-y-2 text-muted-foreground">
          <span>
            &copy; {new Date().getFullYear()} {siteConfig.legalName}
          </span>
          <span>All rights reserved</span>
          <span className="text-accent-ink">{siteConfig.tagline}</span>
        </p>
      </div>
    </footer>
  );
}
