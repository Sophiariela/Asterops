import { SectionHeading } from "@/components/shared/section-heading";
import { FaqAccordion } from "@/components/shared/faq-accordion";
import { prisma } from "@/lib/prisma";
import { safeQuery } from "@/lib/safe-query";

/**
 * FAQ global, alimentada por `FaqEntry` (painel /admin/faq).
 *
 * Mora em /contact. Saiu da home na redução de 2026-12 — lá era o sexto de
 * oito blocos e repetia o que a página de cada solução já responde — e veio
 * para onde a dúvida realmente aparece: ao lado do formulário, na hora de
 * decidir se manda a mensagem.
 *
 * A FAQ de cada solução é outra coisa e continua na página dela, via
 * `ServiceFaq`.
 */
const faqIntro = {
  eyebrow: "FAQ",
  title: "What clients ask before starting.",
  description:
    "If your question is not here, send it through the form above — you will get the same answer we would give on a call.",
};

export async function FaqSection() {
  const entries = await safeQuery(
    "FAQ entries",
    () =>
      prisma.faqEntry.findMany({
        where: { published: true },
        orderBy: { order: "asc" },
      }),
    [],
  );

  if (entries.length === 0) return null;

  return (
    <section id="faq" className="scroll-mt-24 border-t border-border/60 px-6 py-24">
      <div className="mx-auto grid max-w-container gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <SectionHeading
          eyebrow={faqIntro.eyebrow}
          title={faqIntro.title}
          description={faqIntro.description}
        />
        <FaqAccordion items={entries.map((e) => ({ question: e.question, answer: e.answer }))} />
      </div>
    </section>
  );
}
