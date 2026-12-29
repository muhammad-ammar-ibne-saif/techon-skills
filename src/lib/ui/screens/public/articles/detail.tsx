import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import type { SeoArticle } from "@/lib/seo/server-api"
import { PostLayout, PostNotFound } from "@/lib/ui/useable-components/site-chrome/post-layout"
import { siteButton, siteContainer } from "@/lib/ui/useable-components/site-chrome/ui"
import { CONFIG } from "@/utils/constants"
import { ArticleCover, articleMeta, articlePath } from "./shared"

const { ARTICLES, COURSES } = CONFIG.ROUTES.PUBLIC

export const PublicArticleDetailScreen = ({ article, more }: { article: SeoArticle | null; more: SeoArticle[] }) => {
  if (!article)
    return (
      <PostNotFound
        title="Article not found"
        text="This article may be unpublished or the link is incorrect."
        backHref={ARTICLES}
        backLabel="Back to articles"
      />
    )

  return (
    <>
      <PostLayout backHref={ARTICLES} backLabel="All articles" meta={articleMeta(article)} title={article.title} intro={article.excerpt || undefined}>
        <ArticleCover article={article} className="mb-10" sizes="(max-width: 768px) 100vw, 44rem" />
        {/* Our own articles are fixed text; ones from the admin panel are cleaned by the API. */}
        <div className="site-prose" dangerouslySetInnerHTML={{ __html: article.content || "" }} />
        {article.course && (
          <div className="bg-muted-surface mt-12 rounded-xl p-6 sm:p-8">
            <p className="text-xl font-semibold tracking-tight">Learn this by building it.</p>
            <p className="text-muted-foreground mt-1 leading-relaxed">See the projects and the plan in {article.course.label}.</p>
            <Link href={`${COURSES}/${article.course.slug}`} className={`${siteButton.primary} mt-5 min-h-11`}>
              See the course <ArrowRightIcon className="size-4" aria-hidden />
            </Link>
          </div>
        )}
      </PostLayout>
      {more.length > 0 && (
        <section className="border-border/60 border-t py-12 sm:py-16">
          <div className={siteContainer}>
            <h2 className="text-2xl font-semibold tracking-tight">Read next</h2>
            <ul className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-3">
              {more.map((a) => (
                <li key={a.slug}>
                  <Link href={articlePath(a.slug)} className="group block">
                    <ArticleCover article={a} sizes="(min-width: 40rem) 33vw, 100vw" />
                    <h3 className="mt-3 leading-snug font-semibold text-balance transition-colors group-hover:text-(--site-accent)">{a.title}</h3>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}
