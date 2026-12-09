import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/shared/reveal";
import { FaqAccordion } from "@/components/shared/faq-accordion";
import { CtaSection } from "@/components/sections/cta-section";
import { faqCategories } from "@/config/faq";
import { homeContent } from "@/config/content";
import { buildMetadata } from "@/lib/seo";
import { prisma } from "@/lib/prisma";
import { safeQuery } from "@/lib/safe-query";

export const metadata: Metadata = buildMetadata({
  title: "FAQ",
  description:
    "What clients ask before starting a project with Aster: services, pricing and proposals, timelines, maintenance and support, and integrations.",
  path: "/faq",
});

export const revalidate = 60;

/**
 * Página de dúvidas.
 *
 * As perguntas vêm do banco (`FaqEntry`), então o painel continua mandando
 * no conteúdo. A categoria é a coluna nova, e a ordem das seções vem de
 * `config/faq.ts`.
 *
 * Só categoria com pergunta publicada aparece. "Development process" nasce
 * vazia e por isso não é renderizada como seção: no lugar dela, a nota do
 * topo manda para o processo interativo da home, que já explica as três
 * etapas de verdade. Inventar resposta para preencher categoria seria
 * exatamente o que o briefing proíbe.
 */
export default async function FaqPage() {
  const entries = await safeQuery(
    "faq page entries",
    () =>
      prisma.faqEntry.findMany({
        where: { published: true },
        orderBy: { order: "asc" },
      }),
    [],
  );

  const groups = faqCategories
    .map((category) => ({
      category,
      items: entries.filter((entry) => entry.category === category.id),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <>
      <section className="border-b border-border/60 px-6 pb-16 pt-24 sm:pt-32">
        <div className="mx-auto max-w-container">
          <Reveal>
            <span className="eyebrow">FAQ</span>
          </Reveal>
          <Reveal>
            <h1 className="mt-5 max-w-[24ch] text-4xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-5xl">
              What clients ask before starting.
            </h1>
          </Reveal>
          <Reveal>
            <p className="measure mt-5 text-lg leading-relaxed text-muted-foreground">
              Straight answers, including where the answer is &ldquo;it depends, and here is what
              on&rdquo;. Where a commercial condition is not fixed yet, we say so instead of
              inventing a policy.
            </p>
          </Reveal>
          <Reveal>
            <p className="measure mt-4 text-sm leading-relaxed text-muted-foreground">
              Looking for how a project runs stage by stage?{" "}
              <Link
                href="/#process"
                className="rounded text-accent-ink underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                The process is laid out on the homepage
              </Link>
              , in three stages you can open one at a time.
            </p>
          </Reveal>
        </div>
      </section>

      {groups.length === 0 ? (
        <section className="border-b border-border/60 px-6 py-20">
          <div className="mx-auto max-w-container">
            <p className="measure text-sm leading-relaxed text-muted-foreground">
              The questions are being updated. Send yours through the project form and you will get
              the same answer we would publish here.
            </p>
          </div>
        </section>
      ) : (
        groups.map((group) => (
          <section
            key={group.category.id}
            id={group.category.id.toLowerCase()}
            className="scroll-mt-24 border-b border-border/60 px-6 py-16"
          >
            {/* Duas colunas: o rótulo da categoria à esquerda, as perguntas à
                direita. Difere do empilhado das outras páginas e mantém o
                accordion numa medida legível. */}
            <div className="mx-auto grid max-w-container gap-8 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,1fr)] lg:gap-16">
              <div className="flex flex-col gap-2 lg:sticky lg:top-24 lg:self-start">
                <h2 className="text-xl font-medium tracking-tight text-foreground">
                  {group.category.name}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {group.category.description}
                </p>
                <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground/70">
                  {group.items.length} {group.items.length === 1 ? "question" : "questions"}
                </span>
              </div>

              <FaqAccordion
                items={group.items.map((item) => ({
                  question: item.question,
                  answer: item.answer,
                }))}
              />
            </div>
          </section>
        ))
      )}

      <CtaSection {...homeContent.finalCta} />
    </>
  );
}
