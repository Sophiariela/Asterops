import Link from "next/link";
import type { SiteSettings } from "@prisma/client";

import { AsterMark } from "@/components/shared/aster-mark";
import { Reveal } from "@/components/shared/reveal";
import { homeContent } from "@/config/content";

/** O que o estúdio faz, em três palavras. Vive no trilho, não no título. */
const disciplines = ["Digital products", "Software", "Automation"];

/**
 * Hero — marquee.
 *
 * A dobra é a manchete e mais nada competindo com ela. Saíram o olho, a
 * lista de capacidades, os dois botões lado a lado e a moldura de navegador:
 * essa é exatamente a composição "título + subtítulo + dois botões" que o
 * briefing pediu para evitar.
 *
 * No lugar, um trilho de rodapé em grade assimétrica (3 / 5 a partir da
 * coluna 5 / 3 na coluna 10) — o vão entre as colunas 4 e 5 é intencional, é
 * ele que faz a composição parecer desenhada e não distribuída.
 *
 * A marca Aster entra cortada pela borda direita. Cortar é o que a faz ler
 * como elemento gráfico e não como ícone centralizado num card; o traço fino
 * em cor de fio a mantém no registro de desenho técnico.
 */
export function Hero({ settings }: { settings: SiteSettings }) {
  const { hero } = homeContent;
  const headline = settings.heroHeadline || hero.headline;
  const description = settings.heroSubheadline || hero.description;
  const primaryLabel = settings.heroPrimaryCta || hero.primaryCta.label;

  return (
    <section className="relative overflow-clip">
      <div className="gutter flex min-h-[calc(100svh-4.5rem)] flex-col justify-between pb-10 pt-20 sm:pt-24 lg:pb-14">
        <AsterMark
          className="pointer-events-none absolute -right-[20%] top-[4%] w-[72vw] max-w-[880px] text-border sm:-right-[16%] lg:top-0"
          weight={0.7}
        />

        <Reveal className="relative">
          <h1 className="display max-w-[15ch] text-display-l">{headline}</h1>
        </Reveal>

        <Reveal
          delay={0.12}
          className="relative mt-20 grid gap-y-8 border-t border-foreground pt-6 lg:mt-0 lg:grid-cols-12 lg:gap-x-8"
        >
          <ul className="micro flex flex-wrap gap-x-4 gap-y-1 text-muted-foreground lg:col-span-3 lg:flex-col lg:gap-y-1.5">
            {disciplines.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <p className="measure-tight text-base leading-relaxed text-foreground sm:text-lg lg:col-span-5 lg:col-start-5">
            {description}
          </p>

          <div className="lg:col-span-3 lg:col-start-10 lg:justify-self-end">
            <Link
              href={hero.primaryCta.href}
              className="group inline-flex items-center gap-3 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            >
              <span className="micro text-foreground">{primaryLabel}</span>
              <span
                aria-hidden
                className="h-px w-10 bg-foreground transition-[width] duration-300 ease-out-quint group-hover:w-16 motion-reduce:transition-none"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
