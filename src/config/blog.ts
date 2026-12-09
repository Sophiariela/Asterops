import type { BlogCategory, BlogPost } from "@/types";

/**
 * Temas editoriais do blog.
 *
 * A taxonomia nasce antes do primeiro artigo. O briefing é explícito: se
 * não há conteúdo publicado, a página fica em estado de lançamento com a
 * estrutura pronta — nada de artigo fabricado posando de publicação real.
 */
export const blogCategories: BlogCategory[] = [
  {
    slug: "digital-transformation",
    name: "Digital transformation",
    description: "Moving an operation off spreadsheets and message threads, without a big bang.",
  },
  {
    slug: "software-development",
    name: "Software development",
    description: "How things get built here: scope, data models, and decisions we had to defend.",
  },
  {
    slug: "business-automation",
    name: "Business automation",
    description: "Which repetitive work is worth automating, and which only looks like it is.",
  },
  {
    slug: "ecommerce",
    name: "E-commerce",
    description: "Catalogue, checkout and the operational half nobody shows you up front.",
  },
  {
    slug: "ai-in-business",
    name: "AI in business",
    description: "Where a scoped agent genuinely helps, and where it quietly makes things worse.",
  },
  {
    slug: "technology-entrepreneurship",
    name: "Technology & entrepreneurship",
    description: "Running a studio, pricing work honestly, and building a first product.",
  },
];

/**
 * Artigos publicados.
 *
 * Vazio de propósito — ver a nota acima. A listagem e a página de detalhe
 * já leem desta lista, então publicar o primeiro artigo é adicionar um
 * objeto aqui: a página sai do estado de lançamento sozinha, sem tocar em
 * componente.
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

export function postsInCategory(categorySlug: string): BlogPost[] {
  return blogPosts.filter((post) => post.category === categorySlug);
}

export function findCategory(slug: string): BlogCategory | undefined {
  return blogCategories.find((category) => category.slug === slug);
}
