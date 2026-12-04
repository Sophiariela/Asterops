import { SectionHeading } from "@/components/shared/section-heading";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";
import { CategoryCard } from "@/components/solutions/category-card";
import { homeContent } from "@/config/content";
import { getCategories } from "@/lib/catalog";

/**
 * "What we do" — as quatro frentes comerciais.
 *
 * Vem do banco, então o painel continua controlando o que aparece e em que
 * ordem. Cada célula leva para a página da categoria, que é onde o catálogo
 * abre de verdade; aqui ficam só número, nome e uma frase.
 */
export async function WhatWeDo() {
  const { whatWeDo } = homeContent;
  const categories = await getCategories();

  if (categories.length === 0) return null;

  return (
    <section id="what-we-do" className="scroll-mt-24 border-b border-border/60 px-6 py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-container">
        <SectionHeading eyebrow={whatWeDo.eyebrow} title={whatWeDo.title} />

        <RevealGroup className="mt-14 grid gap-px bg-border/60 sm:mt-16 sm:grid-cols-2">
          {categories.map((category) => (
            <RevealItem key={category.id} className="bg-background">
              <CategoryCard category={category} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
