import Image from "next/image"
import Link from "next/link"
import { StarIcon } from "lucide-react"

import type { SeoCourseReviews, SeoStory } from "@/lib/seo/server-api"
import { cn } from "@/lib/helpers"
import { siteContainer } from "@/lib/ui/useable-components/site-chrome/ui"

const isRemotePhoto = (url: string) => /^https:\/\//i.test(url)

export function StoryCard({ story }: { story: SeoStory }) {
  return (
    <figure className="border-border bg-card flex h-full flex-col rounded-2xl border p-6">
      <blockquote className="text-foreground/90 flex-1 text-[15px] leading-relaxed">&ldquo;{story.quote}&rdquo;</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        {isRemotePhoto(story.photoUrl) ? (
          <Image src={story.photoUrl} alt="" width={44} height={44} unoptimized className="size-11 rounded-full object-cover" />
        ) : (
          <span className="flex size-11 items-center justify-center rounded-full bg-[#3B3BF5] font-semibold text-white" aria-hidden>
            {story.fullName.charAt(0).toUpperCase()}
          </span>
        )}
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">
            {story.linkedinUrl ? (
              <a href={story.linkedinUrl} target="_blank" rel="noopener noreferrer nofollow" className="underline-offset-2 hover:underline">
                {story.fullName}
              </a>
            ) : (
              story.fullName
            )}
          </p>
          <p className="text-muted-foreground truncate text-xs">
            {story.role}
            {story.company ? ` at ${story.company}` : ""}
          </p>
          {story.courseTitle && story.courseSlug && (
            <Link href={`/courses/${story.courseSlug}`} className="text-muted-foreground text-xs underline underline-offset-2">
              {story.courseTitle}
            </Link>
          )}
        </div>
      </figcaption>
    </figure>
  )
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <StarIcon key={n} className={cn("size-4", n <= Math.round(rating) ? "fill-[#FFB020] text-[#FFB020]" : "text-muted-foreground/40")} aria-hidden />
      ))}
    </span>
  )
}

/** Reviews and graduate stories at the foot of a course page. Renders nothing when there are none. */
export function CourseSocialProof({ reviews, stories }: { reviews: SeoCourseReviews; stories: SeoStory[] }) {
  if (!reviews.count && !stories.length) return null
  return (
    <section className="border-border/60 border-t py-14" aria-labelledby="course-proof-title">
      <div className={siteContainer}>
        <h2 id="course-proof-title" className="text-2xl font-semibold tracking-tight">
          What students say
        </h2>
        {reviews.count > 0 && reviews.average != null && (
          <p className="text-muted-foreground mt-2 flex items-center gap-2 text-sm">
            <Stars rating={reviews.average} /> {reviews.average.toFixed(1)} from {reviews.count} {reviews.count === 1 ? "review" : "reviews"}
          </p>
        )}
        {stories.length > 0 && (
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {stories.slice(0, 3).map((s) => (
              <StoryCard key={s.id} story={s} />
            ))}
          </div>
        )}
        {reviews.reviews.length > 0 && (
          <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {reviews.reviews.map((r) => (
              <li key={r.id} className="border-border bg-card rounded-2xl border p-5">
                <Stars rating={r.rating} />
                <p className="mt-2 text-sm leading-relaxed whitespace-pre-line">{r.comment}</p>
                <p className="text-muted-foreground mt-2 text-xs">{r.displayName}, verified student</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
