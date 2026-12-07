"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { ProjectCaseNote } from "@/types";

/**
 * Um projeto, como linha editorial explorável.
 *
 * Substitui o cartão de portfólio na home. A diferença não é estética: o
 * cartão mostrava três linhas e mandava embora, e aqui o case abre no lugar
 * — contexto, problema, o que foi construído e o que está no ar — sem tirar
 * o visitante da página.
 *
 * A moldura de navegador em volta do screenshot é a mesma do hero, e carrega
 * o domínio real do projeto. É a prova de que o print é de algo que existe.
 */

export interface CaseStudyProject {
  name: string;
  slug: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  coverImage: string | null;
  projectUrl: string | null;
  technologies: string[];
  statusLabel: string;
  classificationLabel: string;
}

/** Domínio do projeto, para a barra da moldura. */
function hostOf(url: string | null): string | null {
  if (!url) return null;
  try {
    return new URL(url).host;
  } catch {
    return null;
  }
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
        {title}
      </span>
      {children}
    </div>
  );
}

function List({ items, tone }: { items: string[]; tone?: "foreground" }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-accent/70" aria-hidden />
          <span
            className={cn(
              "text-sm leading-relaxed",
              tone === "foreground" ? "text-foreground" : "text-muted-foreground",
            )}
          >
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function CaseStudyRow({
  project,
  note,
  flip = false,
  index,
}: {
  project: CaseStudyProject;
  note?: ProjectCaseNote;
  /** Alterna o lado da imagem — duas linhas idênticas viram padrão repetido. */
  flip?: boolean;
  index: number;
}) {
  const [open, setOpen] = React.useState(false);
  const reduced = useReducedMotion();
  const host = hostOf(project.projectUrl);
  const detailId = `case-${project.slug}-detail`;

  return (
    <article className="border-b border-border/60 py-12 first:pt-0 last:border-b-0">
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
        <div className={cn("flex flex-col gap-5", flip && "lg:order-2")}>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground/70">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              {project.category} · {project.classificationLabel} · {project.statusLabel}
            </span>
          </div>

          <h3 className="text-2xl font-medium tracking-tight text-foreground sm:text-[1.75rem]">
            {project.name}
          </h3>

          <p className="measure text-base leading-relaxed text-muted-foreground">
            {project.shortDescription}
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls={detailId}
            >
              {open ? (
                <Minus className="h-4 w-4" aria-hidden />
              ) : (
                <Plus className="h-4 w-4" aria-hidden />
              )}
              {open ? "Close the case" : "Read the case"}
            </Button>

            {project.projectUrl ? (
              <a
                href={project.projectUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded text-sm font-medium text-foreground underline-offset-4 transition-colors hover:text-accent-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Open the live site
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
            ) : null}
          </div>
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className={cn(
            "group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background",
            flip && "lg:order-1",
          )}
          aria-label={`Open the ${project.name} project page`}
        >
          <figure className="overflow-hidden rounded-xl border border-border bg-card shadow-[0_24px_80px_-40px_rgba(0,0,0,0.6)] transition-colors group-hover:border-accent/40">
            <div className="flex items-center gap-2 border-b border-border/70 bg-secondary/60 px-4 py-2.5">
              <span className="h-2 w-2 rounded-full bg-muted-foreground/30" aria-hidden />
              <span className="h-2 w-2 rounded-full bg-muted-foreground/30" aria-hidden />
              <span className="h-2 w-2 rounded-full bg-muted-foreground/30" aria-hidden />
              {host ? (
                <span className="ml-2 truncate font-mono text-[11px] text-muted-foreground">
                  {host}
                </span>
              ) : null}
            </div>
            {project.coverImage ? (
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-secondary">
                <Image
                  src={project.coverImage}
                  alt={`The ${project.name} site, built by Aster.`}
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover object-top"
                />
              </div>
            ) : (
              <div className="flex aspect-[16/10] items-center justify-center bg-secondary text-sm text-muted-foreground">
                {project.name}
              </div>
            )}
          </figure>
        </Link>
      </div>

      {open ? (
        <motion.div
          id={detailId}
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.28, ease: "easeOut" }}
          className="mt-10 grid gap-8 border-t border-border/60 pt-10 lg:grid-cols-2 lg:gap-14"
        >
          <div className="flex flex-col gap-6">
            <Block title="Business context">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {note?.context ?? project.fullDescription}
              </p>
            </Block>
            {note ? (
              <Block title="The problem">
                <p className="text-sm leading-relaxed text-muted-foreground">{note.problem}</p>
              </Block>
            ) : null}
          </div>

          <div className="flex flex-col gap-6">
            {note ? (
              <Block title="What Aster developed">
                <List items={note.built} tone="foreground" />
              </Block>
            ) : null}
            {note ? (
              <Block title="Functionality in production">
                <List items={note.functionality} />
              </Block>
            ) : null}
            {project.technologies.length > 0 ? (
              <Block title="Built with">
                <p className="font-mono text-xs leading-relaxed text-muted-foreground">
                  {project.technologies.join(" · ")}
                </p>
              </Block>
            ) : null}
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex w-fit items-center gap-1.5 rounded text-sm font-medium text-foreground underline-offset-4 transition-colors hover:text-accent-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Full project page
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </motion.div>
      ) : null}
    </article>
  );
}
