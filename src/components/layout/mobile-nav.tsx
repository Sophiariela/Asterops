"use client";

import * as React from "react";
import Link from "next/link";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { Logo } from "@/components/shared/logo";
import { headerCta, headerNav } from "@/config/navigation";
import { serviceAreas } from "@/config/services";
import { clientSegments } from "@/config/segments";

/**
 * Navegação no celular.
 *
 * Não é o mega menu encolhido: Services e Who we serve viram seções
 * expansíveis de um accordion, com as mesmas seis frentes e cinco segmentos
 * da versão desktop. O painel explicativo não vem junto de propósito —
 * dentro de uma gaveta de 375px ele empurraria os links para fora da tela.
 * O conteúdo dele está na página de destino, a um toque.
 *
 * Áreas de toque: cada linha tem `py-3` (≈44px de altura com o texto), que
 * é o mínimo confortável para dedo.
 */
export function MobileNav() {
  const [open, setOpen] = React.useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-6 overflow-y-auto sm:max-w-sm"
      >
        <SheetTitle asChild>
          <Logo />
        </SheetTitle>

        <nav className="flex flex-col">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="services">
              <AccordionTrigger>Services</AccordionTrigger>
              <AccordionContent>
                <ul className="flex flex-col">
                  {serviceAreas.map((area) => (
                    <li key={area.id}>
                      <SheetClose asChild>
                        <Link
                          href={area.href}
                          className="flex items-baseline gap-3 py-3 transition-colors hover:text-accent-ink"
                        >
                          <span className="shrink-0 font-mono text-[11px] tracking-[0.16em] text-muted-foreground/70">
                            {area.code}
                          </span>
                          <span className="text-sm text-foreground">{area.name}</span>
                        </Link>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="segments">
              <AccordionTrigger>Who we serve</AccordionTrigger>
              <AccordionContent>
                <ul className="flex flex-col">
                  {clientSegments.map((segment) => (
                    <li key={segment.id}>
                      <SheetClose asChild>
                        <Link
                          href={`/who-we-serve#${segment.id}`}
                          className="block py-3 text-sm text-foreground transition-colors hover:text-accent-ink"
                        >
                          {segment.name}
                        </Link>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {headerNav
            .filter((item) => item.kind === "link")
            .map((item) => (
              <SheetClose asChild key={item.href}>
                <Link
                  href={item.href}
                  className="border-b border-border/60 py-4 text-base font-medium text-foreground transition-colors hover:text-accent-ink"
                >
                  {item.label}
                </Link>
              </SheetClose>
            ))}
        </nav>

        <SheetClose asChild>
          <Button asChild size="lg" className="mt-auto w-full">
            <Link href={headerCta.href}>{headerCta.label}</Link>
          </Button>
        </SheetClose>
      </SheetContent>
    </Sheet>
  );
}
