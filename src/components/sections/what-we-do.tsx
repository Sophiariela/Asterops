import { CategoryCard } from "@/components/solutions/category-card";
import { homeContent } from "@/config/content";
import { getCategories } from "@/lib/catalog";

/**
 * "What we do" — índice, não grade.
 *
 * A versão anterior era quatro cartões num 2×2, que é a forma que o briefing
 * chamou de "kit de componentes". Aqui as quatro frentes são linhas de um
 * índice que atravessa a largura inteira: composição horizontal, que também
 * serve para variar o ritmo depois de uma dobra inteira de tipografia
 * vertical.
 *
 * Sem olho de seção. O rótulo "What we do" em versalete mono acima de todo
 * título era o mesmo gesto repetido cinco vezes na página — era ele que
 * deixava a hierarquia previsível. Aqui o próprio título diz o que é.
 */
export async function WhatWeDo() {
  const { whatWeDo } = homeContent;
  const categories = await getCategories();

  if (categories.length === 0) return null;

  return (
    <section id="what-we-do" className="gutter scroll-mt-24 py-24 sm:py-28 lg:py-36">
      <h2 className="display max-w-[13ch] text-display-s">{whatWeDo.title}</h2>

      <ol className="mt-12 border-t border-foreground sm:mt-16">
        {categories.map((category) => (
          <li key={category.id}>
            <CategoryCard category={category} />
          </li>
        ))}
      </ol>
    </section>
  );
}
