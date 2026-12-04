import { SectionHeading } from "@/components/shared/section-heading";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";
import { homeContent } from "@/config/content";

/**
 * "How we work" — três etapas.
 *
 * Eram cinco (discovery, scope, design & development, testing & launch,
 * support). A home agora diz a forma do processo; o detalhe de cada etapa é
 * assunto da conversa e da proposta, não de parágrafo em página pública.
 *
 * `id="process"` é obrigatório: o rodapé linka /#process.
 *
 * `<ol>` porque a ordem é a informação — no desktop as três colunas lado a
 * lado, no mobile empilhadas, cada uma com o seu fio em cima.
 */
export function Process() {
  const { process } = homeContent;

  return (
    <section
      id="process"
      className="scroll-mt-24 border-b border-border/60 px-6 py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-container">
        <SectionHeading eyebrow={process.eyebrow} title={process.title} />

        <RevealGroup
          as="ol"
          className="mt-14 grid gap-12 sm:mt-16 sm:grid-cols-3 sm:gap-8 lg:gap-16"
        >
          {process.steps.map((step) => (
            <RevealItem key={step.step} as="li" className="flex flex-col gap-3 border-t border-border/60 pt-6">
              <span className="font-mono text-xs tracking-[0.18em] text-accent-ink">
                {step.step}
              </span>
              <h3 className="text-lg font-medium tracking-tight text-foreground sm:text-xl">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
