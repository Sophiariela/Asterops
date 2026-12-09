/**
 * Categoria editorial do blog.
 *
 * A taxonomia existe antes do primeiro artigo de propósito: o briefing pede
 * estrutura editorial pronta e proíbe artigo inventado apresentado como
 * publicação real. Então a página de blog nasce com os temas definidos e
 * em estado de lançamento, sem conteúdo fabricado.
 */
export interface BlogCategory {
  slug: string;
  name: string;
  description: string;
}

/**
 * Artigo do blog.
 *
 * Nenhum existe ainda. Quando existir, entra aqui (ou passa a vir do banco,
 * se o painel ganhar CRUD de artigo) e a página sai do estado de lançamento
 * sozinha — a listagem e o detalhe já leem desta lista.
 */
export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  /** Slug de `BlogCategory`. */
  category: string;
  /** ISO 8601. */
  publishedAt: string;
  readingMinutes: number;
  /** Corpo em parágrafos. */
  body: string[];
  featured?: boolean;
}

/** Categorias da página de dúvidas. O valor é o que fica em `FaqEntry.category`. */
export interface FaqCategory {
  id: string;
  name: string;
  description: string;
}
