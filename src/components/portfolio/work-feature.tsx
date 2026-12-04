import Image from "next/image";
import Link from "next/link";

import { classificationLabel } from "@/components/portfolio/portfolio-card";
import { cn } from "@/lib/utils";
import type { PortfolioProjectSummary } from "@/types";

/** Três composições, uma por projeto. A variação é a direção de arte. */
type WorkLayout = "left" | "right" | "wide";

interface WorkFeatureProps {
  project: PortfolioProjectSummary;
  index: number;
  layout: WorkLayout;
  priority?: boolean;
}

/** Imagem e legenda por composição — o que muda é o vão e a proporção. */
const layoutStyles: Record<
  WorkLayout,
  { figure: string; caption: string; ratio: string; sizes: string }
> = {
  left: {
    figure: "lg:col-span-7 lg:col-start-1",
    caption: "lg:col-span-4 lg:col-start-9 lg:self-end lg:pb-2",
    ratio: "aspect-[16/11]",
    sizes: "(min-width: 1024px) 58vw, 100vw",
  },
  right: {
    figure: "lg:col-span-6 lg:col-start-7",
    caption: "lg:col-span-4 lg:col-start-1 lg:self-start lg:pt-2",
    ratio: "aspect-[4/3]",
    sizes: "(min-width: 1024px) 50vw, 100vw",
  },
  wide: {
    figure: "lg:col-span-12",
    caption: "lg:col-span-10 lg:col-start-3",
    // A fonte é 16:10. Cortar para 21:9 jogava fora 45% da captura —
    // numa peça de portfólio isso apaga justamente o que se quer mostrar.
    ratio: "aspect-[16/10]",
    sizes: "100vw",
  },
};

/**
 * Projeto, em formato de case.
 *
 * Três composições diferentes — larga à esquerda, menor à direita, e uma
 * faixa de largura total — em vez de três vezes o mesmo bloco espelhado.
 * Repetir a mesma diagonal é o que faz uma seção de portfólio parecer um
 * carrossel de cartões.
 *
 * No hover um véu de cor-de-papel sai de cima da imagem e o fio sob o nome é
 * desenhado da esquerda para a direita. Nada de `scale` na foto: ampliar a
 * imagem no hover é o gesto mais automático que existe e não diz nada sobre
 * o projeto.
 *
 * A classificação só aparece quando NÃO é projeto de cliente — a regra de
 * honestidade do portfólio continua, sem gastar um rótulo para repetir
 * "client project" três vezes.
 */
export function WorkFeature({ project, index, layout, priority = false }: WorkFeatureProps) {
  const style = layoutStyles[layout];
  const isLocal = project.coverImage?.startsWith("/");
  const meta =
    project.classification === "CLIENT_PROJECT"
      ? project.category
      : `${project.category} · ${classificationLabel[project.classification]}`;

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group grid gap-y-6 focus-visible:outline-none lg:grid-cols-12 lg:gap-x-8 lg:gap-y-8"
    >
      <figure className={cn("relative m-0 min-w-0", style.figure)}>
        <div
          className={cn(
            "relative w-full overflow-hidden bg-secondary ring-1 ring-border transition-[box-shadow] duration-500 group-focus-visible:ring-2 group-focus-visible:ring-ring",
            style.ratio,
          )}
        >
          {project.coverImage ? (
            isLocal ? (
              <Image
                src={project.coverImage}
                alt={`The ${project.name} site, built by Aster.`}
                fill
                priority={priority}
                sizes={style.sizes}
                className="object-cover object-top"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element -- capa externa cadastrada no painel; host fora da allowlist do next/image
              <img
                src={project.coverImage}
                alt={`The ${project.name} site, built by Aster.`}
                className="h-full w-full object-cover object-top"
              />
            )
          ) : (
            <div className="flex h-full items-center justify-center font-mono text-sm text-muted-foreground">
              {project.name}
            </div>
          )}

          {/* Véu de papel — sai no hover. Dá o gesto sem mexer na imagem. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-background/20 opacity-100 transition-opacity duration-500 ease-out-quint group-hover:opacity-0 motion-reduce:transition-none"
          />
        </div>
      </figure>

      <div className={cn("flex min-w-0 flex-col gap-4", style.caption)}>
        <div className="micro flex flex-wrap items-baseline gap-x-3 text-muted-foreground">
          <span className="text-accent-ink">{String(index + 1).padStart(2, "0")}</span>
          <span>{meta}</span>
        </div>

        <h3 className="display min-w-0 text-4xl sm:text-5xl">{project.name}</h3>

        <p className="measure text-sm leading-relaxed text-muted-foreground sm:text-base">
          {project.shortDescription}
        </p>

        <span className="mt-1 inline-flex w-fit flex-col gap-1.5">
          <span className="micro text-foreground">View project</span>
          <span
            aria-hidden
            className="h-px w-full origin-left scale-x-0 bg-foreground transition-transform duration-500 ease-out-quint group-hover:scale-x-100 motion-reduce:transition-none"
          />
        </span>
      </div>
    </Link>
  );
}
