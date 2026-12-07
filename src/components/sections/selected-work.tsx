import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { CaseStudyRow } from "@/components/portfolio/case-study-row";
import { classificationLabel, statusLabel } from "@/components/portfolio/portfolio-card";
import { Button } from "@/components/ui/button";
import { caseNotes, homeContent } from "@/config/content";
import { prisma } from "@/lib/prisma";
import { safeQuery } from "@/lib/safe-query";

/**
 * Trabalho selecionado.
 *
 * A home mostra projeto de cliente, que é o que tem screenshot real e site
 * no ar para abrir. Produto interno (WebOS, CommerceOS) continua em
 * /projects, rotulado como produto interno em desenvolvimento — é trabalho
 * real do estúdio, mas sem interface pública para provar, e o briefing
 * proíbe usar mockup genérico onde deveria haver print de verdade.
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
        where: { published: true, classification: "CLIENT_PROJECT" },
        orderBy: { order: "asc" },
        take: 3,
      }),
    [],
  );

  if (projects.length === 0) return null;

  return (
    <section id="work" className="scroll-mt-24 border-b border-border/60 px-6 py-24">
      <div className="mx-auto max-w-container">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={selectedWork.eyebrow}
            title={selectedWork.title}
            description={selectedWork.description}
          />
          <Button asChild variant="outline" className="w-fit shrink-0">
            <Link href="/projects">
              See all projects
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Button>
        </div>

        <Reveal className="mt-14 flex flex-col">
          {projects.map((project, index) => (
            <CaseStudyRow
              key={project.id}
              index={index}
              flip={index % 2 === 1}
              note={caseNotes[project.slug]}
              project={{
                name: project.name,
                slug: project.slug,
                category: project.category,
                shortDescription: project.shortDescription,
                fullDescription: project.fullDescription,
                coverImage: project.coverImage,
                projectUrl: project.projectUrl,
                technologies: project.technologies,
                statusLabel: statusLabel[project.status],
                classificationLabel: classificationLabel[project.classification],
              }}
            />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
