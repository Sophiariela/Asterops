"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { MobileNav } from "@/components/layout/mobile-nav";
import { MegaMenuServices } from "@/components/layout/mega-menu-services";
import { MegaMenuSegments } from "@/components/layout/mega-menu-segments";
import { headerCta, headerNav } from "@/config/navigation";

/**
 * Cabeçalho.
 *
 * Dois mega menus, no Radix NavigationMenu — abre no hover e no clique,
 * fecha no Escape e ao sair, e o teclado anda pelos itens sem código nosso.
 * O painel ocupa a largura do container porque o `Content` é absoluto contra
 * o Root (ver a nota em `ui/navigation-menu.tsx`).
 *
 * O `Root` é `relative` e tem a largura do cabeçalho; sem isso o painel
 * nasceria colado ao gatilho, com 200px de largura.
 */
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="relative mx-auto flex h-16 max-w-container items-center justify-between gap-4 px-6">
        <Logo />

        {/* O container acima e `relative` de proposito: e contra ele que o
            painel do mega menu se estica, ocupando a largura do site. Ver a
            nota em `ui/navigation-menu.tsx`. */}
        <NavigationMenu className="hidden flex-1 justify-center lg:flex" delayDuration={120}>
          <NavigationMenuList>
            {headerNav.map((item) =>
              item.kind === "megaMenu" ? (
                <NavigationMenuItem key={item.label} value={item.label}>
                  <NavigationMenuTrigger>{item.label}</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    {item.menu === "services" ? <MegaMenuServices /> : <MegaMenuSegments />}
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ) : (
                <NavigationMenuItem key={item.href}>
                  <NavigationMenuLink asChild>
                    <Link href={item.href} className={navigationMenuTriggerStyle()}>
                      {item.label}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ),
            )}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild size="sm" className="hidden lg:inline-flex">
            <Link href={headerCta.href}>{headerCta.label}</Link>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
