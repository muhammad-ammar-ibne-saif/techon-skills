"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRightIcon, CheckIcon } from "lucide-react"

import { cn, getImageSrc, isBackendImageUrl } from "@/lib/helpers"
import { useUser } from "@/lib/providers/user"
import { formatStartDate, seatsText, useOpenBatches } from "@/lib/ui/screens/public/enrollment/enrollment-extras"
import { siteButton } from "@/lib/ui/useable-components/site-chrome/ui"
import { CONFIG } from "@/utils/constants"

export const enrollPath = (slug: string) => `${CONFIG.ROUTES.PUBLIC.ENROLLMENT}?course=${encodeURIComponent(slug)}`

/** "Enroll now", or the student's own status when they already asked for this course. */
export function EnrollButton({ slug, className }: { slug: string; className?: string }) {
  const { enrolledCoursesFromApi, requestedCoursesFromApi } = useUser()
  const status = enrolledCoursesFromApi?.some((c) => c.slug === slug)
    ? "You're enrolled"
    : requestedCoursesFromApi?.some((c) => c.slug === slug)
      ? "Enrollment requested"
      : null
  if (status)
    return (
      <span className="inline-flex min-h-11 items-center gap-2 text-sm font-medium">
        <CheckIcon className="size-4 text-emerald-700 dark:text-emerald-400" aria-hidden /> {status}
      </span>
    )
  return (
    <Link href={enrollPath(slug)} className={cn(siteButton.primary, "min-h-11", className)}>
      Enroll now <ArrowRightIcon className="size-4" aria-hidden />
    </Link>
  )
}

/** Open batches with start dates and seats. Nothing is shown when there are none. */
export function UpcomingBatches({ slug, title }: { slug: string; title: string }) {
  const courses = useMemo(() => [{ slug, title }], [slug, title])
  const list = useOpenBatches(courses).batches[slug] ?? []
  if (!list.length) return null
  return (
    <div className="border-border border-t px-6 py-5">
      <h2 className="text-sm font-semibold">Next batches</h2>
      <ul className="mt-2 space-y-1 text-sm">
        {list.map((b) => (
          <li key={b.id} className="flex items-center justify-between gap-3">
            <span>
              {b.name}
              {formatStartDate(b.startDate) && <span className="text-muted-foreground"> from {formatStartDate(b.startDate)}</span>}
            </span>
            <Link href={enrollPath(slug)} className="inline-flex min-h-11 shrink-0 items-center font-medium text-(--site-accent) hover:underline">
              {b.isFull ? "Full, join waitlist" : seatsText(b)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

type Tool = { label: string; description: string; logo: string }

/** The course's tools. Choosing one says what it is used for. */
export function ToolPicker({ tools }: { tools: Tool[] }) {
  const [active, setActive] = useState(0)
  const [broken, setBroken] = useState<string[]>([])
  const tool = tools[active] ?? tools[0]!
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Tools in this course">
        {tools.map((t, i) => (
          <button
            key={t.label}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={cn(
              "inline-flex min-h-11 items-center gap-2.5 rounded-lg border px-3 text-sm font-medium transition-colors",
              i === active ? "border-(--site-accent) bg-(--site-accent)/8" : "border-border bg-card hover:border-foreground/40"
            )}
          >
            <span className="flex size-6 shrink-0 items-center justify-center rounded bg-white" aria-hidden>
              {t.logo && !broken.includes(t.logo) ? (
                <Image
                  src={getImageSrc(t.logo) || t.logo}
                  alt=""
                  width={24}
                  height={24}
                  className="size-5 object-contain"
                  unoptimized={isBackendImageUrl(t.logo)}
                  onError={() => setBroken((b) => [...b, t.logo])}
                />
              ) : (
                <span className="text-xs font-semibold text-[#0d1b2a]">{t.label.charAt(0)}</span>
              )}
            </span>
            {t.label}
          </button>
        ))}
      </div>
      <p className="mt-6 min-h-20 max-w-2xl text-lg leading-relaxed" aria-live="polite">
        <span className="font-semibold">{tool.label}.</span> <span className="text-muted-foreground">{tool.description}</span>
      </p>
    </div>
  )
}

/** Shown when the course could not be loaded (not when it doesn't exist). */
export function ReloadCourse() {
  const router = useRouter()
  return (
    <button type="button" onClick={() => router.refresh()} className={siteButton.primary}>
      Try again
    </button>
  )
}
