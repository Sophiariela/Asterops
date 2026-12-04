"use client";

import * as React from "react";
import Link from "next/link";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { Logo } from "@/components/shared/logo";
import { headerCta, headerNav } from "@/config/navigation";

/**
 * Navegação no mobile.
 *
 * Os destinos vêm grandes, em display — no celular o menu é a página
 * inteira, então não faz sentido manter a microtipografia que o cabeçalho
 * usa por falta de espaço. O CTA fecha a folha, em tinta.
 */
export function MobileNav() {
  const [open, setOpen] = React.useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="flex w-full flex-col gap-10 sm:max-w-sm">
        <SheetTitle asChild>
          <Logo />
        </SheetTitle>
        <nav className="flex flex-col" aria-label="Main">
          {headerNav.map((link) => (
            <SheetClose asChild key={link.href}>
              <Link
                href={link.href}
                className="display border-b border-border py-5 text-3xl text-foreground transition-colors duration-200 hover:text-accent-ink focus-visible:text-accent-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
              >
                {link.label}
              </Link>
            </SheetClose>
          ))}
        </nav>
        <SheetClose asChild>
          <Link
            href={headerCta.href}
            className="micro mt-auto inline-flex items-center justify-center gap-3 bg-primary px-6 py-4 text-primary-foreground transition-opacity duration-200 hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {headerCta.label}
            <span aria-hidden>&rarr;</span>
          </Link>
        </SheetClose>
      </SheetContent>
    </Sheet>
  );
}
