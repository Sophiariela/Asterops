import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { classificationLabel } from "@/components/portfolio/portfolio-card";
import type { PortfolioProjectSummary } from "@/types";

interface WorkFeatureProps {
  project: PortfolioProjectSummary;
  /** Alterna o lado da imagem no desktop. Par = imagem à esquerda. */
  index: number;
  /** Só o primeiro: a capa de cima é o LCP da seção. */
  priority?: boolean;
}

/**
 * Projeto em formato grande, para a home.
 *
 * Separado do `PortfolioCard` de propósito: /projects precisa de uma grade
 * de três colunas que compara projetos, e a home precisa do oposto — duas
 * peças largas em que a imagem é o argumento. Mudar um não mexe no outro.
 *
 * A classificação só aparece quando NÃO é projeto de cliente. A regra de
 * honestidade do portfólio continua valendo (protótipo e produto interno
 * nunca se passam por trabalho entregue a cliente), mas sem gastar um rótulo
 * para dizer "client project" nas duas peças em que isso é o caso.
 */
export function WorkFeature({ project, index, priority = false }: WorkFeatureProps) {
  const imageFirst = index % 2 === 0;
  const isLocal = project.coverImage?.startsWith("/");
  const meta =
    project.classification === "CLIENT_PROJECT"
      ? project.category
      : `${project.category} · ${classificationLabel[project.classification]}`;

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group grid gap-8 focus-visible:outline-none sm:gap-10 lg:grid-cols-2 lg:items-center lg:gap-16"
    >
      <div
        className={[
          "relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-secondary",
          "transition-colors group-hover:border-accent/40 group-focus-visible:border-accent/60",
          "group-focus-visible:ring-2 group-focus-visible:ring-accent/40",
          imageFirst ? "lg:order-1" : "lg:order-2",
        ].join(" ")}
      >
        {project.coverImage ? (
          isLocal ? (
            <Image
              src={project.coverImage}
              alt={`The ${project.name} site built by Aster.`}
              fill
              priority={priority}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element -- capa externa cadastrada no painel; host não está na allowlist do next/image
            <img
              src={project.coverImage}
              alt={`The ${project.name} site built by Aster.`}
              className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
            />
          )
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
            {project.name}
          </div>
        )}
      </div>

      <div
        className={[
          "flex flex-col items-start gap-4 sm:gap-5",
          imageFirst ? "lg:order-2" : "lg:order-1",
        ].join(" ")}
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          {meta}
        </span>

        <h3 className="text-2xl font-medium tracking-tight text-foreground sm:text-3xl lg:text-4xl">
          {project.name}
        </h3>

        <p className="measure text-base leading-relaxed text-muted-foreground">
          {project.shortDescription}
        </p>

        <span className="inline-flex items-center gap-1.5 pt-2 text-sm text-foreground transition-colors group-hover:text-accent-ink">
          View project
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden
          />
        </span>
      </div>
    </Link>
  );
}
