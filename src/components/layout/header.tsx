import Link from "next/link";

import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { MobileNav } from "@/components/layout/mobile-nav";
import { headerCta, headerNav } from "@/config/navigation";

/**
 * Cabeçalho — alinhado às bordas vivas (N9).
 *
 * Sem container centralizado de 1280px: a marca encosta na margem esquerda e
 * o CTA na direita, e é essa distância que dá a assimetria. O arranjo
 * anterior — logo, links no centro, botão à direita, tudo dentro de uma caixa
 * centralizada — é literalmente o cabeçalho padrão de todo site gerado.
 *
 * Os links são microtipografia em mono, não texto corrido em sans: fica no
 * registro de legenda, que é onde navegação pertence numa página editorial.
 */
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-sm">
      <div className="gutter flex h-[4.5rem] items-center justify-between gap-6">
        <Logo />

        <div className="flex items-center gap-8">
          <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
            {headerNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="micro whitespace-nowrap text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href={headerCta.href}
              className="micro hidden whitespace-nowrap bg-primary px-4 py-2.5 text-primary-foreground transition-opacity duration-200 hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background md:inline-block"
            >
              {headerCta.label}
            </Link>
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}
