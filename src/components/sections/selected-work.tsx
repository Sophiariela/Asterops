import Link from "next/link";

import { WorkFeature } from "@/components/portfolio/work-feature";
import { homeContent } from "@/config/content";
import { prisma } from "@/lib/prisma";
import { safeQuery } from "@/lib/safe-query";

/** Uma composição por posição, e um desnível no segundo para quebrar o ritmo. */
const layouts = ["left", "right", "wide"] as const;
const offsets = ["", "lg:mt-10", "lg:mt-4"];

/**
 * Trabalho selecionado — o centro da página.
 *
 * Três projetos, três composições, e um desnível de 4rem no segundo para que
 * a seção não leia como uma pilha regular. Exige `coverImage`: a seção é
 * visual, e projeto sem capa aparece inteiro em /projects.
 *
 * A ordem continua vindo do painel (`order`), então trocar o que a home
 * destaca é editar o campo — não este arquivo.
 *
 * Sem depoimento, logo de cliente ou número de resultado: não existe versão
 * verificável disso para mostrar, e inventar seria o pior tipo de enfeite.
 */
export async function SelectedWork() {
  const { selectedWork } = homeContent;
  const projects = await safeQuery(
    "selected work",
    () =>
      prisma.portfolioProject.findMany({
        where: { published: true, coverImage: { not: null } },
        orderBy: { order: "asc" },
        take: 3,
      }),
    [],
  );

  if (projects.length === 0) return null;

  return (
    <section className="gutter pb-28 sm:pb-32 lg:pb-40">
      <div className="border-t border-foreground pt-6 lg:grid lg:grid-cols-12 lg:gap-8">
        <h2 className="display text-display-m lg:col-span-7">{selectedWork.title}</h2>
        <p className="micro mt-6 text-muted-foreground lg:col-span-3 lg:col-start-10 lg:mt-0 lg:self-end lg:pb-3 lg:text-right">
          {projects.length} of {projects.length} shown
        </p>
      </div>

      <div className="mt-16 flex flex-col gap-20 sm:mt-20 sm:gap-24 lg:gap-28">
        {projects.map((project, index) => (
          <div key={project.id} className={offsets[index] ?? ""}>
            <WorkFeature
              project={project}
              index={index}
              layout={layouts[index] ?? "wide"}
              priority={index === 0}
            />
          </div>
        ))}
      </div>

      <div className="mt-20 border-t border-border pt-6">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-3 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        >
          <span className="micro text-muted-foreground transition-colors duration-200 group-hover:text-foreground">
            All projects
          </span>
          <span
            aria-hidden
            className="h-px w-10 bg-border transition-[width,background-color] duration-300 ease-out-quint group-hover:w-16 group-hover:bg-foreground motion-reduce:transition-none"
          />
        </Link>
      </div>
    </section>
  );
}
