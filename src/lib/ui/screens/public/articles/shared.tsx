import Image from "next/image"

import { cn, formatDateLong, getImageSrc, isBackendImageUrl } from "@/lib/helpers"
import type { SeoArticle } from "@/lib/seo/server-api"
import { ProjectArt } from "@/lib/ui/screens/public/courses/project-art"
import { CONFIG } from "@/utils/constants"

/* Used by the list (in the browser) and the article (on the server), so this file has no "use client". */

export const articlePath = (slug: string) => `${CONFIG.ROUTES.PUBLIC.ARTICLES}/${slug}`

/** The article's own picture, or one of our drawings. */
export function ArticleCover({ article, className, sizes }: { article: SeoArticle; className?: string; sizes: string }) {
  if (!article.coverImage) return <ProjectArt art={article.art || "website"} className={cn("aspect-[16/11] w-full rounded-xl", className)} />
  return (
    <div className={cn("bg-muted-surface relative aspect-[16/11] w-full overflow-hidden rounded-xl", className)}>
      <Image
        src={getImageSrc(article.coverImage) || article.coverImage}
        alt=""
        fill
        sizes={sizes}
        className="object-cover"
        unoptimized={isBackendImageUrl(article.coverImage)}
      />
    </div>
  )
}

export const articleMeta = (a: SeoArticle) =>
  [a.topic, a.minutes && `${a.minutes} min read`, a.publishedAt && formatDateLong(a.publishedAt, { locale: "en-GB", timeZone: "Asia/Karachi" })].filter(Boolean).join(", ")
