import type { BlogCategory, BlogPost } from "@/types";

/**
 * Temas editoriais do blog.
 *
 * A taxonomia nasce antes do primeiro artigo. O briefing e explicito: se nao
 * ha conteudo publicado, a pagina fica em estado de lancamento com a
 * estrutura pronta — nada de artigo fabricado posando de publicacao real.
 */
export const blogCategories: BlogCategory[] = [
  {
    slug: "software-development",
    name: "Software Development",
    description: "How things get built here: scope, data models, and decisions we had to defend.",
  },
  {
    slug: "business-automation",
    name: "Business Automation",
    description: "Which repetitive work is worth automating, and which only looks like it is.",
  },
  {
    slug: "ecommerce",
    name: "E-commerce",
    description: "Catalogue, checkout, and the operational half nobody shows you up front.",
  },
  {
    slug: "ai-technology",
    name: "AI & Technology",
    description: "Where a scoped agent genuinely helps, and where it quietly makes things worse.",
  },
  {
    slug: "digital-strategy",
    name: "Digital Strategy",
    description: "Choosing what to build first, and what to deliberately leave for later.",
  },
];

/**
 * Artigos publicados.
 *
 * Vazio de proposito — ver a nota acima. A listagem, o filtro por categoria
 * e a pagina de detalhe ja leem desta lista, entao publicar o primeiro
 * artigo e adicionar um objeto aqui: a pagina sai do estado de lancamento
 * sozinha, sem tocar em componente.
 */
export const blogPosts: BlogPost[] = [];

export function publishedPosts(): BlogPost[] {
  return blogPosts;
}

export function featuredPost(): BlogPost | undefined {
  return blogPosts.find((post) => post.featured) ?? blogPosts[0];
}

export function findPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function findCategory(slug: string): BlogCategory | undefined {
  return blogCategories.find((category) => category.slug === slug);
}
