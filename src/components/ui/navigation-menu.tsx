"use client";

import * as React from "react";
import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";
import { cva } from "class-variance-authority";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Primitivo de navegação com mega menu.
 *
 * O arquivo tinha só Root/List/Item/Link — não havia Trigger nem Content,
 * então não havia como abrir painel nenhum. Aqui entram os dois.
 *
 * Decisão de layout: não usamos `Viewport`. O Viewport do Radix mede o
 * painel e o centraliza numa caixa própria, o que briga com mega menu que
 * precisa ocupar a largura do cabeçalho. Sem ele, o `Content` renderiza
 * dentro do item e se posiciona absoluto contra o ancestral posicionado
 * mais próximo. Teclado, hover e fechar-ao-sair continuam sendo do Radix.
 *
 * Daí os dois detalhes abaixo, que parecem arbitrários e não são:
 *
 * 1. O Root não declara `position`. Se declarasse `relative`, o painel
 *    mediria contra a <nav> — a faixa central do cabeçalho — em vez do
 *    container do site.
 * 2. `[&>div]:!static` neutraliza o wrapper que o `List` do Radix injeta
 *    entre a <nav> e a <ul> com `position: relative` em estilo INLINE (ele
 *    existe para o Indicator). Estilo inline não perde para classe, por
 *    isso o `!`. Sem isso o painel nascia com 433px — a largura da lista —
 *    e as duas últimas frentes ficavam cortadas.
 *
 * Quem consome decide o contexto: o cabeçalho marca o seu container como
 * `relative`, e é contra ele que o painel se estica.
 */

const NavigationMenu = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Root>
>(({ className, children, ...props }, ref) => (
  <NavigationMenuPrimitive.Root
    ref={ref}
    className={cn("z-10 flex flex-1 items-center [&>div]:!static", className)}
    {...props}
  >
    {children}
  </NavigationMenuPrimitive.Root>
));
NavigationMenu.displayName = NavigationMenuPrimitive.Root.displayName;

const NavigationMenuList = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.List>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.List
    ref={ref}
    className={cn("group flex list-none items-center gap-1", className)}
    {...props}
  />
));
NavigationMenuList.displayName = NavigationMenuPrimitive.List.displayName;

const NavigationMenuItem = NavigationMenuPrimitive.Item;

const navigationMenuTriggerStyle = cva(
  "inline-flex h-9 items-center justify-center gap-1 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:text-foreground",
);

const NavigationMenuTrigger = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <NavigationMenuPrimitive.Trigger
    ref={ref}
    className={cn(navigationMenuTriggerStyle(), "group/trigger", className)}
    {...props}
  >
    {children}
    <ChevronDown
      className="h-3 w-3 transition-transform duration-200 group-data-[state=open]/trigger:rotate-180"
      aria-hidden
    />
  </NavigationMenuPrimitive.Trigger>
));
NavigationMenuTrigger.displayName = NavigationMenuPrimitive.Trigger.displayName;

const NavigationMenuContent = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Content>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.Content
    ref={ref}
    className={cn(
      "absolute left-0 right-0 top-full mt-2 overflow-y-auto rounded-xl border border-border bg-background shadow-[0_32px_80px_-32px_rgba(0,0,0,0.65)]",
      // Teto de altura: o menu nunca passa do rodape da janela.
      "max-h-[calc(100vh-6rem)]",
      "data-[motion=from-start]:animate-in data-[motion=from-end]:animate-in data-[motion=to-start]:animate-out data-[motion=to-end]:animate-out",
      "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className,
    )}
    {...props}
  />
));
NavigationMenuContent.displayName = NavigationMenuPrimitive.Content.displayName;

const NavigationMenuLink = NavigationMenuPrimitive.Link;

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
  navigationMenuTriggerStyle,
};
