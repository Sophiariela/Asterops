import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { blogCategories, featuredPost, publishedPosts } from "@/config/blog";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description:
    "Writing from the Aster studio on digital transformation, software development, business automation, e-commerce, AI in business, and technology entrepreneurship.",
  path: "/blog",
});

/**
 * Blog.
 *
 * Em estado de lançamento, de propósito e por instrução explícita do
 * briefing: a estrutura editorial está pronta — destaque, lista, taxonomia,
 * página de detalhe — e não há um único artigo fabricado posando de
 * publicação real.
 *
 * Publicar o primeiro texto é adicionar um objeto em `config/blog.ts`. A
 * página sai do estado de lançamento sozinha: o destaque passa a aparecer,
 * a lista se popula e a categoria ganha contagem, sem tocar neste arquivo.
 */
export default function BlogPage() {
  const posts = publishedPosts();
  const featured = featuredPost();
  const hasPosts = posts.length > 0;

  return (
    <>
      {/* Masthead editorial: tipografia grande, sem cartão e sem imagem
          decorativa. Diferente do hero das outras páginas de propósito. */}
      <section className="border-b border-border/60 px-6 pb-16 pt-24 sm:pt-32">
        <div className="mx-auto max-w-container">
          <Reveal>
            <span className="eyebrow">Journal</span>
          </Reveal>
          <Reveal>
            <h1 className="mt-5 max-w-[30ch] text-4xl font-medium leading-[1.08] tracking-tight text-foreground sm:text-[3.25rem]">
              Notes from inside the work.
            </h1>
          </Reveal>
          <Reveal>
            <p className="measure mt-5 text-lg leading-relaxed text-muted-foreground">
              What we learn building software for real operations — the decisions we had to defend,
              the automation that was not worth it, and the parts nobody puts in a sales page.
            </p>
          </Reveal>
        </div>
      </section>

      {hasPosts && featured ? (
        <section className="border-b border-border/60 px-6 py-20">
          <div className="mx-auto max-w-container">
            <span className="eyebrow">Featured</span>
            <Reveal className="mt-8">
              <Link href={`/blog/${featured.slug}`} className="group block">
                <h2 className="max-w-[24ch] text-3xl font-medium leading-tight tracking-tight text-foreground transition-colors group-hover:text-accent-ink sm:text-4xl">
                  {featured.title}
                </h2>
                <p className="measure mt-4 text-base leading-relaxed text-muted-foreground">
                  {featured.excerpt}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-accent-ink">
                  Read it
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </span>
              </Link>
            </Reveal>
          </div>
        </section>
      ) : (
        /* Estado de lançamento. Diz o que é, sem fingir que há conteúdo. */
        <section className="border-b border-border/60 px-6 py-20">
          <div className="mx-auto max-w-container">
            <Reveal>
              <div className="flex max-w-2xl flex-col gap-5 border-l-2 border-accent/60 pl-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-ink">
                  Not published yet
                </span>
                <p className="text-xl leading-relaxed text-foreground">
                  The journal launches with the first article. Nothing is published here yet, and we
                  would rather show an empty shelf than fill it with writing we have not done.
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  The topics below are what it will cover. If you want one of them answered sooner,
                  ask us directly — you will get the same answer we would publish.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
                  <Button asChild variant="outline" size="sm">
                    <Link href="/contact">Ask us directly</Link>
                  </Button>
                  <Link
                    href="/faq"
                    className="inline-flex items-center gap-1.5 rounded text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    Read the FAQ instead
                    <ArrowUpRight className="h-3 w-3" aria-hidden />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Taxonomia: existe antes do primeiro artigo, e é o que define o
          escopo editorial. Cada linha mostra a contagem real — zero é zero. */}
      <section className="border-b border-border/60 px-6 py-20">
        <div className="mx-auto max-w-container">
          <span className="eyebrow">What it covers</span>
          <ul className="mt-8 flex flex-col border-t border-border/60">
            {blogCategories.map((category) => {
              const count = posts.filter((post) => post.category === category.slug).length;
              return (
                <li
                  key={category.slug}
                  className="grid gap-2 border-b border-border/60 py-6 sm:grid-cols-[minmax(0,0.4fr)_minmax(0,1fr)_auto] sm:items-baseline sm:gap-8"
                >
                  <h2 className="text-base font-medium text-foreground">{category.name}</h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {category.description}
                  </p>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground/70">
                    {count === 0 ? "—" : `${count} ${count === 1 ? "article" : "articles"}`}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {hasPosts ? (
        <section className="border-b border-border/60 px-6 py-20">
          <div className="mx-auto max-w-container">
            <span className="eyebrow">Recent</span>
            <ul className="mt-8 flex flex-col border-t border-border/60">
              {posts.map((post) => (
                <li key={post.slug} className="border-b border-border/60">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group grid gap-2 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-8"
                  >
                    <div className="flex flex-col gap-2">
                      <h2 className="text-lg font-medium text-foreground transition-colors group-hover:text-accent-ink">
                        {post.title}
                      </h2>
                      <p className="measure text-sm leading-relaxed text-muted-foreground">
                        {post.excerpt}
                      </p>
                    </div>
                    <span className="flex flex-wrap items-baseline gap-x-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground/70">
                      <time dateTime={post.publishedAt}>
                        {new Date(post.publishedAt).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </time>
                      <span aria-hidden>·</span>
                      <span>{post.readingMinutes} min read</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}
