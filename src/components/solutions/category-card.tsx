import Link from "next/link";

interface CategoryCardProps {
  category: {
    code: string;
    name: string;
    slug: string;
    tagline: string;
  };
}

/**
 * Linha de categoria — uma das quatro frentes.
 *
 * É uma linha de índice impresso, não um cartão. Nenhuma moldura, nenhum
 * canto arredondado, nenhum ícone: a divisória é o fio entre as linhas, e a
 * hierarquia vem do tamanho do nome contra o resto.
 *
 * Grade 12: numeral (1) · nome (5) · frase (5, a partir da 7) · seta (1).
 * No hover a linha inteira clareia um grau, o numeral vira siena e o nome
 * anda 4px — três sinais pequenos em vez de um cartão que levanta.
 */
export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/solutions/${category.slug}`}
      className="group grid grid-cols-[auto_1fr_auto] items-baseline gap-x-5 gap-y-3 border-b border-border py-7 transition-colors duration-300 hover:bg-paper2 focus-visible:bg-paper2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:py-9 lg:grid-cols-12 lg:gap-x-8 lg:py-10"
    >
      <span className="micro text-muted-foreground transition-colors duration-300 group-hover:text-accent-ink lg:col-span-1">
        {category.code}
      </span>

      <h3 className="display min-w-0 text-[1.75rem] leading-[1.05] transition-transform duration-300 ease-out-quint group-hover:translate-x-1 motion-reduce:transition-none sm:text-4xl lg:col-span-5 lg:text-[2.5rem]">
        {category.name}
      </h3>

      <span
        aria-hidden
        className="micro justify-self-end text-muted-foreground transition-transform duration-300 ease-out-quint group-hover:translate-x-1 motion-reduce:transition-none lg:order-last lg:col-span-1"
      >
        →
      </span>

      <p className="col-span-full min-w-0 text-sm leading-relaxed text-muted-foreground sm:text-base lg:col-span-5 lg:col-start-7">
        {category.tagline}
      </p>
    </Link>
  );
}
