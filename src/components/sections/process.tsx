import { homeContent } from "@/config/content";

/**
 * "How we work" — faixa invertida.
 *
 * É o único lugar da página onde o chão troca: `bg-foreground text-background`
 * inverte sozinho nos dois temas, então no claro é tinta sobre papel virado
 * do avesso e no escuro é o oposto. A troca dura de cor é a divisória que o
 * macro Marquee pede, e serve para que a seção não seja mais uma faixa
 * branca com três colunas.
 *
 * Os numerais são grandes e em display, não rótulos mono: depois de duas
 * seções de microtipografia, mudar a textura do número é o que evita a
 * sensação de repetição.
 *
 * `id="process"` é obrigatório — o rodapé linka /#process.
 */
export function Process() {
  const { process } = homeContent;

  return (
    <section id="process" className="scroll-mt-24 bg-foreground text-background">
      <div className="gutter py-24 sm:py-28 lg:py-32">
        <h2 className="display max-w-[16ch] text-display-s">{process.title}</h2>

        <ol className="mt-14 grid gap-12 sm:mt-20 sm:grid-cols-3 sm:gap-0">
          {process.steps.map((step, index) => (
            <li
              key={step.step}
              className={[
                "flex min-w-0 flex-col gap-4",
                index > 0 ? "sm:border-l sm:border-background/25 sm:pl-8 lg:pl-12" : "",
                index < 2 ? "sm:pr-8 lg:pr-12" : "",
              ].join(" ")}
            >
              <span className="display text-5xl text-background/45 lg:text-6xl">{step.step}</span>
              <h3 className="display text-2xl lg:text-[1.75rem]">{step.title}</h3>
              <p className="text-sm leading-relaxed text-background/75">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
