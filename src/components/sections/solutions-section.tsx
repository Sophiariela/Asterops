import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { SolutionsExplorer, type ExplorerArea } from "@/components/solutions/solutions-explorer";
import { homeContent } from "@/config/content";
import { serviceAreas } from "@/config/services";
import { getSolutionIndex, solutionHref, startProjectHref } from "@/lib/catalog";

/**
 * "What we build", explorável — costura entre a taxonomia e o catálogo.
 *
 * As seis frentes vêm de `config/services.ts` (a mesma lista que o mega
 * menu usa). A lista de soluções e as integrações de cada frente vêm do
 * banco, resolvidas pelos slugs declarados na frente: é dado cadastrado,
 * não texto escrito aqui. Slug que não existir mais no banco simplesmente
 * não aparece, em vez de virar link morto.
 *
 * Limite de cinco integrações porque a seção tem de continuar curta.
 */

const INTEGRATION_LIMIT = 5;

export async function SolutionsSection() {
  const { solutions } = homeContent;
  const index = await getSolutionIndex();

  const areas: ExplorerArea[] = serviceAreas.map((area) => {
    const services = area.solutionSlugs
      .map((slug) => index.get(slug))
      .filter((service): service is NonNullable<typeof service> => Boolean(service));

    const integrations = Array.from(
      new Set(services.flatMap((service) => service.integrations)),
    ).slice(0, INTEGRATION_LIMIT);

    return {
      id: area.id,
      code: area.code,
      name: area.name,
      panelTitle: area.panelTitle,
      panelDescription: area.panelDescription,
      problem: area.problem,
      how: area.how,
      solutions: services
        .filter((service) => service.category)
        .map((service) => ({
          title: service.title,
          href: solutionHref(service.category!.slug, service.slug),
        })),
      integrations,
      ctaLabel: area.ctaLabel,
      ctaHref: area.href,
      contactHref: startProjectHref(),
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
