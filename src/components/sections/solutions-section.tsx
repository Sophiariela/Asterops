import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import {
  SolutionsExplorer,
  type ExplorerArea,
} from "@/components/solutions/solutions-explorer";
import { homeContent } from "@/config/content";
import { getCategories, solutionHref, startProjectHref } from "@/lib/catalog";

/**
 * "What we build", agora explorável.
 *
 * Esta é a costura entre banco e copy: nome, código, tagline e lista de
 * soluções vêm da `ServiceCategory` (então o painel continua mandando no
 * que aparece), e a explicação de posicionamento vem de `content.ts`,
 * casada por slug. Categoria sem copy editorial cai na descrição do banco
 * em vez de desaparecer.
 *
 * As integrações são deduplicadas a partir das soluções da categoria — são
 * dado cadastrado, não afirmação escrita aqui. Limite de cinco porque a
 * seção tem de continuar curta.
 */

const INTEGRATION_LIMIT = 5;

export async function SolutionsSection() {
  const { solutions } = homeContent;
  const categories = await getCategories();

  if (categories.length === 0) return null;

  const copyBySlug = new Map(solutions.areas.map((area) => [area.slug, area]));

  const areas: ExplorerArea[] = categories.map((category) => {
    const copy = copyBySlug.get(category.slug);

    const integrations = Array.from(
      new Set(category.services.flatMap((service) => service.integrations)),
    ).slice(0, INTEGRATION_LIMIT);

    return {
      slug: category.slug,
      code: category.code,
      name: category.name,
      tagline: category.tagline,
      does: copy?.does || category.description,
      problem: copy?.problem ?? "",
      how: copy?.how ?? "",
      solutions: category.services.map((service) => ({
        title: service.title,
        href: solutionHref(category.slug, service.slug),
      })),
      integrations,
      ctaLabel: copy?.ctaLabel ?? "Start a project",
      ctaHref: startProjectHref({ category: category.name }),
      areaHref: `/solutions/${category.slug}`,
    };
  });

  return (
    <section id="what-we-build" className="scroll-mt-24 border-b border-border/60 px-6 py-24">
      <div className="mx-auto max-w-container">
        <SectionHeading
          eyebrow={solutions.eyebrow}
          title={solutions.title}
          description={solutions.description}
        />

        <Reveal className="mt-14">
          <SolutionsExplorer areas={areas} />
        </Reveal>
      </div>
    </section>
  );
}
