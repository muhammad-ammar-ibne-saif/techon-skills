import { ArrowRightIcon } from "lucide-react"

import { formatDateLong } from "@/lib/helpers"
import type { SeoNews } from "@/lib/seo/server-api"
import { PostLayout, PostNotFound } from "@/lib/ui/useable-components/site-chrome/post-layout"
import { siteButton } from "@/lib/ui/useable-components/site-chrome/ui"
import { CONFIG } from "@/utils/constants/config"

const NEWS = CONFIG.ROUTES.PUBLIC.NEWS

export const PublicNewsDetailScreen = ({ post }: { post: SeoNews | null }) => {
  if (!post)
    return <PostNotFound title="Post not found" text="This news post may have been removed or the link is incorrect." backHref={NEWS} backLabel="Back to news" />
  const outside = post.link?.href.startsWith("http")
  return (
    <PostLayout backHref={NEWS} backLabel="All news" meta={[post.tag ?? "News", formatDateLong(post.createdAt, { locale: "en-GB", timeZone: "Asia/Karachi" })].join(", ")} title={post.title}>
      <div className="space-y-5 text-lg leading-relaxed">
        {post.description.split(/\n{2,}/).map((p, i) => (
          <p key={i} className="whitespace-pre-line">
            {p}
          </p>
        ))}
      </div>
      {post.link && (
        <a href={post.link.href} {...(outside ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`${siteButton.primary} mt-9 min-h-11`}>
          {post.link.label} <ArrowRightIcon className="size-4" aria-hidden />
        </a>
      )}
    </PostLayout>
  )
}
