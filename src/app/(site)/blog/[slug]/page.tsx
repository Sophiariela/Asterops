import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { CtaSection } from "@/components/sections/cta-section";
import { blogPosts, findCategory, findPost } from "@/config/blog";
import { homeContent } from "@/config/content";
import { buildMetadata } from "@/lib/seo";

/**
 * Página de artigo.
 *
 * Existe para que publicar seja só adicionar um objeto em `config/blog.ts`.
 * Enquanto a lista está vazia, `generateStaticParams` não devolve nada e
 * qualquer slug cai em `notFound()` — rota honesta em vez de página vazia
 * com texto de exemplo.
 */
export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = findPost(slug);

  if (!post) {
    return buildMetadata({
      title: "Article not found",
      description: "This article does not exist, or has not been published yet.",
      path: `/blog/${slug}`,
    });
  }

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = findPost(slug);

  if (!post) notFound();

  const category = findCategory(post.category);
  const published = new Date(post.publishedAt);

  return (
    <>
      <article className="border-b border-border/60 px-6 pb-20 pt-24 sm:pt-32">
        <div className="mx-auto max-w-container">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 rounded font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft className="h-3 w-3" aria-hidden />
            Journal
          </Link>

          <Reveal>
            <h1 className="mt-8 max-w-[28ch] text-4xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-5xl">
              {post.title}
            </h1>
          </Reveal>

          <Reveal>
            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              <time dateTime={post.publishedAt}>
                {published.toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </time>
              {category ? <span aria-hidden>·</span> : null}
              {category ? <span className="text-accent-ink">{category.name}</span> : null}
              <span aria-hidden>·</span>
              <span>{post.readingMinutes} min read</span>
            </p>
          </Reveal>

          {/* Medida de leitura estreita: é texto corrido, não layout de
              marketing. Uma coluna, sem cartão em volta. */}
          <Reveal>
            <div className="measure mt-12 flex flex-col gap-6">
              {post.body.map((paragraph, index) => (
                <p key={index} className="text-base leading-[1.75] text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </article>

      <CtaSection {...homeContent.finalCta} />
    </>
  );
}
