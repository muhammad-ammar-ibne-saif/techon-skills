"use client"

import Link from "next/link"
import { useState } from "react"

import { cn } from "@/lib/helpers"
import type { SeoArticle } from "@/lib/seo/server-api"
import { PageIntro, siteContainer } from "@/lib/ui/useable-components/site-chrome/ui"
import { ArticleCover, articleMeta, articlePath } from "./shared"

export const PublicArticlesScreen = ({ articles }: { articles: SeoArticle[] }) => {
  const [topic, setTopic] = useState("All")
  const topics = ["All", ...new Set(articles.map((a) => a.topic).filter((t): t is string => Boolean(t)))]
  const shown = topic === "All" ? articles : articles.filter((a) => a.topic === topic)
  const [lead, ...rest] = shown

  return (
    <div className="w-full">
      <PageIntro
        label="// articles"
        title="Notes from the build."
        description="What to learn, what to leave, and how real products get made. Written for people starting a career in tech."
      />
      <section className="py-10 sm:py-14">
        <div className={siteContainer}>
          {topics.length > 2 && (
            <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
              {topics.map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={t === topic}
                  onClick={() => setTopic(t)}
                  className={cn(
                    "min-h-11 rounded-full border px-4 text-sm font-medium transition-colors",
                    t === topic ? "border-foreground bg-foreground text-background" : "border-border bg-card hover:border-foreground/40"
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          )}
          {!lead ? (
            <p className="text-muted-foreground border-border border-y py-10">No articles published yet. Check back soon.</p>
          ) : (
            <>
              <Link href={articlePath(lead.slug)} className="group grid items-center gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
                <ArticleCover article={lead} sizes="(min-width: 64rem) 36rem, 100vw" />
                <div>
                  <p className="text-muted-foreground text-sm">{articleMeta(lead)}</p>
                  <h2 className="mt-2 text-3xl leading-[1.1] font-semibold tracking-[-0.03em] text-balance transition-colors group-hover:text-(--site-accent) sm:text-4xl">
                    {lead.title}
                  </h2>
                  <p className="text-muted-foreground mt-4 text-lg leading-relaxed">{lead.excerpt}</p>
                </div>
              </Link>
              {rest.length > 0 && (
                <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.map((a) => (
                    <li key={a.slug}>
                      <Link href={articlePath(a.slug)} className="group block">
                        <ArticleCover article={a} sizes="(min-width: 64rem) 21rem, (min-width: 40rem) 50vw, 100vw" />
                        <p className="text-muted-foreground mt-4 text-sm">{articleMeta(a)}</p>
                        <h2 className="mt-1.5 text-xl leading-snug font-semibold tracking-tight text-balance transition-colors group-hover:text-(--site-accent)">
                          {a.title}
                        </h2>
                        <p className="text-muted-foreground mt-2 line-clamp-3 leading-relaxed">{a.excerpt}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  )
}
