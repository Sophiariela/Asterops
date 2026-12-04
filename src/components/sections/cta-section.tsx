import Link from "next/link";

import type { CtaLink } from "@/types";

interface CtaSectionProps {
  title: string;
  description: string;
  primaryCta: CtaLink;
  /**
   * Opcional: a home manda só o primário. /projects, /solutions e a página de
   * categoria continuam mandando os dois.
   */
  secondaryCta?: CtaLink;
}

/**
 * Fechamento — declaração, não cartão.
 *
 * Saiu o painel com borda, canto arredondado e fio de acento no topo: era
 * mais uma caixa, e a página já tinha caixas demais. Aqui a pergunta ocupa a
 * largura em display grande e o único gesto é um fio que cresce sob o link.
 *
 * O título é uma pergunta de propósito — fecha a página com a voz de alguém
 * perguntando, não de um banner vendendo.
 */
export function CtaSection({ title, description, primaryCta, secondaryCta }: CtaSectionProps) {
  return (
    <section className="gutter border-t border-foreground py-24 sm:py-32 lg:py-40">
      <div className="lg:grid lg:grid-cols-12 lg:gap-8">
        <h2 className="display max-w-[11ch] text-display-m lg:col-span-7">{title}</h2>

        <div className="mt-10 flex flex-col items-start gap-8 lg:col-span-4 lg:col-start-9 lg:mt-0 lg:self-end lg:pb-3">
          <p className="measure-tight text-base leading-relaxed text-muted-foreground">
            {description}
          </p>

          <div className="flex flex-col gap-5">
            <Link
              href={primaryCta.href}
              className="micro inline-flex w-fit items-center gap-3 bg-primary px-6 py-4 text-primary-foreground transition-opacity duration-200 hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {primaryCta.label}
              <span aria-hidden>&rarr;</span>
            </Link>

            {secondaryCta ? (
              <Link
                href={secondaryCta.href}
                className="group inline-flex w-fit items-center gap-3 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                <span className="micro text-muted-foreground transition-colors duration-200 group-hover:text-foreground">
                  {secondaryCta.label}
                </span>
                <span
                  aria-hidden
                  className="h-px w-12 bg-border transition-[width,background-color] duration-300 ease-out-quint group-hover:w-20 group-hover:bg-foreground motion-reduce:transition-none"
                />
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
