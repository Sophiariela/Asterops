import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CategoryCardProps {
  category: {
    code: string;
    name: string;
    slug: string;
    tagline: string;
  };
}

/**
 * Célula de categoria — uma das quatro frentes do estúdio.
 *
 * Usada só na home. Carrega número, nome, uma frase e o link: a lista de
 * serviços de cada frente saiu daqui na redução de 2026-12, porque enumerar
 * 16 soluções na home era justamente a repetição que /solutions resolve.
 *
 * Sem moldura própria, sem ícone e sem canto arredondado: a divisória vem do
 * `gap-px` da grade em volta, então quatro células formam uma cruz de 1px.
 */
export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/solutions/${category.slug}`}
      className="group flex h-full flex-col gap-5 p-8 transition-colors hover:bg-secondary/40 focus-visible:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent/50 sm:gap-6 sm:p-10 lg:p-12"
    >
      <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground/70">
        {category.code}
      </span>

      <h3 className="text-xl font-medium tracking-tight text-foreground sm:text-2xl">
        {category.name}
      </h3>

      <p className="measure text-sm leading-relaxed text-muted-foreground sm:text-base">
        {category.tagline}
      </p>

      <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm text-muted-foreground transition-colors group-hover:text-foreground">
        View category
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
          aria-hidden
        />
      </span>
    </Link>
  );
}
