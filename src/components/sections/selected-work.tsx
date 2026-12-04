import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SectionHeading } from "@/components/shared/section-heading";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";
import { WorkFeature } from "@/components/portfolio/work-feature";
import { homeContent } from "@/config/content";
import { prisma } from "@/lib/prisma";
import { safeQuery } from "@/lib/safe-query";

/**
 * Trabalho selecionado — duas peças, em formato grande.
 *
 * Exige `coverImage`: esta seção é visual, e projeto sem capa aparece inteiro
 * em /projects, onde a grade comporta a ausência de imagem. A ordem continua
 * sendo a do painel, então trocar o que a home destaca é editar o campo
 * `order` — não mexer neste arquivo.
 *
 * Sem depoimento, logo de cliente ou número de resultado: não existe versão
 * verificável disso para mostrar.
 */
export async function SelectedWork() {
  const { selectedWork } = homeContent;
  const projects = await safeQuery(
    "selected work",
    () =>
      prisma.portfolioProject.findMany({
        where: { published: true, coverImage: { not: null } },
        orderBy: { order: "asc" },
        take: 2,
      }),
    [],
  );

  if (projects.length === 0) return null;

  return (
    <section className="border-b border-border/60 px-6 py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-container">
        <SectionHeading eyebrow={selectedWork.eyebrow} title={selectedWork.title} />

        <RevealGroup className="mt-14 flex flex-col gap-20 sm:mt-16 sm:gap-24 lg:gap-28">
          {projects.map((project, index) => (
            <RevealItem key={project.id}>
              <WorkFeature project={project} index={index} priority={index === 0} />
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-16 border-t border-border/60 pt-8">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
          >
            All projects
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
