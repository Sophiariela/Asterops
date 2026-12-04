import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import type { CtaLink } from "@/types";

interface CtaSectionProps {
  title: string;
  description: string;
  primaryCta: CtaLink;
  /**
   * Opcional: a home passa só o primário, para não repetir o mesmo botão
   * três vezes na mesma página. /projects, /solutions e a página de
   * categoria continuam mandando os dois.
   */
  secondaryCta?: CtaLink;
}

/**
 * Fechamento. Painel distinto do resto da página por um fio de bronze no
 * topo — saiu a textura de grade no fundo, que era enfeite sem função.
 */
export function CtaSection({ title, description, primaryCta, secondaryCta }: CtaSectionProps) {
  return (
    <section className="px-6 py-24 sm:py-28 lg:py-32">
      <Reveal className="relative mx-auto max-w-container overflow-hidden rounded-lg border border-border bg-card">
        <div className="absolute inset-x-0 top-0 h-px bg-accent/60" aria-hidden />
        <div className="relative flex flex-col items-start gap-6 px-8 py-16 sm:px-14 sm:py-20 lg:px-20 lg:py-24">
          <h2 className="max-w-[20ch] text-3xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          <p className="measure text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>
          <div className="flex w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <Button asChild size="lg">
              <Link href={primaryCta.href}>
                {primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Button>
            {secondaryCta ? (
              <Button asChild variant="outline" size="lg">
                <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
              </Button>
            ) : null}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
