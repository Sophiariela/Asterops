import type { MetadataRoute } from "next";

import { publishedPosts } from "@/config/blog";
import { siteConfig } from "@/config/site";
import { prisma } from "@/lib/prisma";
import { safeQuery } from "@/lib/safe-query";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/solutions",
    "/who-we-serve",
    "/projects",
    "/about",
    "/faq",
    "/blog",
    "/contact",
    "/legal/privacy",
    "/legal/terms",
  ];

  // Banco fora do ar não deve deixar o sitemap inteiro fora do ar: as
  // rotas fixas continuam sendo publicadas sem as de projeto.
  const projects = await safeQuery(
    "sitemap projects",
    () =>
      prisma.portfolioProject.findMany({
        where: { published: true },
        select: { slug: true },
      }),
    [] as { slug: string }[],
  );
  const projectRoutes = projects.map((project) => `/projects/${project.slug}`);

  // Artigo publicado entra aqui. Enquanto a lista está vazia, não acrescenta
  // nada — e o dia em que o primeiro texto for publicado, ele já é indexável.
  const postRoutes = publishedPosts().map((post) => `/blog/${post.slug}`);

  const routes = [...staticRoutes, ...projectRoutes, ...postRoutes];

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/contact" ? 0.9 : route.startsWith("/projects/") ? 0.7 : 0.6,
  }));
}
