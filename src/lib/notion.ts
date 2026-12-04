import { Client } from "@notionhq/client";

import { hasEnv, optionalEnv } from "@/lib/env";

/**
 * Espelho do pedido no CRM do Notion.
 *
 * O destino é a base "📋 CRM de Leads" que a ASTER já opera (ASTER HQ), e não
 * uma tabela paralela: o SOP de vendas manda registrar lead ali, a base já
 * tem o pipeline por Status e já existia a opção "Site" em Origem. Por isso
 * os nomes de propriedade aqui são os de lá, em português.
 *
 * Secundário e best-effort: o banco Postgres é a fonte de verdade (`Inquiry`
 * em prisma/schema.prisma). Falha aqui nunca derruba um envio.
 */
export interface InquirySubmission {
  name: string;
  email: string;
  /** "Company name" no formulário. */
  businessName?: string;
  phone?: string;
  country?: string;
  projectCategory?: string;
  service?: string;
  budget?: string;
  message: string;
  timeline?: string;
  referenceUrl?: string;
}

let client: Client | null = null;

function getClient(): Client {
  const apiKey = optionalEnv("NOTION_API_KEY");
  if (!apiKey) {
    throw new Error("NOTION_API_KEY is not set.");
  }
  if (!client) {
    client = new Client({ auth: apiKey });
  }
  return client;
}

export function isNotionConfigured(): boolean {
  return hasEnv("NOTION_API_KEY", "NOTION_DATABASE_ID");
}

/**
 * Categoria do catálogo -> opção de `Nicho` que já existe no CRM.
 *
 * Mapeamento conservador de propósito: só mapeia o que tem correspondência
 * limpa e deixa o resto em branco, em vez de criar opção nova e poluir um
 * campo que a equipe usa para filtrar. A categoria exata vai sempre escrita
 * em `Observações`, então nada se perde quando o mapa não cobre.
 */
const NICHO_BY_CATEGORY: Record<string, string> = {
  "Web & Digital Experience": "Desenvolvimento Web",
  "Automation & AI": "Automação IA",
  "Business Software": "SaaS",
  "Custom Software Development": "SaaS",
};

/** Limite de caracteres por objeto de texto na API do Notion. */
const NOTION_TEXT_LIMIT = 2000;

/**
 * Quebra o texto em blocos que a API aceita.
 *
 * A mensagem do formulário vai até 4000 caracteres, acima do limite de 2000
 * por objeto — sem isso, um pedido longo seria recusado inteiro.
 */
function richText(value: string): { text: { content: string } }[] {
  if (!value) return [];
  const chunks: { text: { content: string } }[] = [];
  for (let i = 0; i < value.length; i += NOTION_TEXT_LIMIT) {
    chunks.push({ text: { content: value.slice(i, i + NOTION_TEXT_LIMIT) } });
  }
  return chunks;
}

/**
 * Monta o corpo de `Observações`.
 *
 * O CRM não tem coluna para categoria, solução, país, orçamento, prazo e
 * referência. Em vez de criar seis propriedades numa base que a equipe já
 * usa, tudo entra aqui como texto legível — e o pedido completo continua no
 * painel da Aster, que é a fonte de verdade.
 */
function buildNotes(submission: InquirySubmission): string {
  const lines: string[] = [];
  const add = (label: string, value?: string) => {
    if (value?.trim()) lines.push(`${label}: ${value.trim()}`);
  };

  add("Categoria", submission.projectCategory);
  add("Solução", submission.service);
  add("País", submission.country);
  add("Orçamento", submission.budget);
  add("Prazo", submission.timeline);
  add("Referência", submission.referenceUrl);

  const header = lines.length ? `${lines.join("\n")}\n\n` : "";
  return `${header}O que quer construir:\n${submission.message}`;
}

export async function mirrorInquiryToNotion(submission: InquirySubmission): Promise<void> {
  const databaseId = optionalEnv("NOTION_DATABASE_ID");
  if (!databaseId) {
    throw new Error("NOTION_DATABASE_ID is not set.");
  }

  const nicho = submission.projectCategory
    ? NICHO_BY_CATEGORY[submission.projectCategory]
    : undefined;

  await getClient().pages.create({
    parent: { database_id: databaseId },
    properties: {
      Nome: { title: richText(submission.name) },
      Email: { email: submission.email },
      Empresa: { rich_text: richText(submission.businessName ?? "") },
      Telefone: submission.phone ? { phone_number: submission.phone } : { phone_number: null },
      // Opções que já existem na base — não criamos valor novo.
      Origem: { select: { name: "Site" } },
      Status: { select: { name: "Novo" } },
      Nicho: nicho ? { select: { name: nicho } } : { select: null },
      Observações: { rich_text: richText(buildNotes(submission)) },
    },
  });
}
