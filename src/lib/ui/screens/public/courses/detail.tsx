import Image from "next/image"
import Link from "next/link"
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, PlusIcon } from "lucide-react"

import { cn, getImageSrc, isBackendImageUrl } from "@/lib/helpers"
import { courseName } from "@/lib/seo/json-ld"
import type { SeoCourse } from "@/lib/seo/server-api"
import { FaqList } from "@/lib/ui/screens/public/landing"
import { PageIntro, SectionTitle, siteButton, siteContainer, siteDotGrid } from "@/lib/ui/useable-components/site-chrome/ui"
import { CONFIG, SITE_WHATSAPP_URL } from "@/utils/constants"
import type { ICoursePage } from "@/utils/interfaces"
import { EnrollButton, ReloadCourse, ToolPicker, UpcomingBatches } from "./course-actions"
import { ProjectArt } from "./project-art"

const ROUTES = CONFIG.ROUTES.PUBLIC
const months = (n: number) => (n === 12 ? "1 year" : `${n} month${n === 1 ? "" : "s"}`)

/** Grid columns (out of 6) for each project, so no row is left with a gap. */
function spans(count: number): string[] {
  const full = "lg:col-span-6"
  const half = "lg:col-span-3"
  const third = "lg:col-span-2"
  if (count === 1) return [full]
  const rest = count % 3
  const lead = rest === 0 ? [] : rest === 2 ? [half, half] : [half, half, half, half]
  return [...lead, ...Array<string>(Math.max(0, count - lead.length)).fill(third)]
}

export function CourseUnavailable({ missing }: { missing: boolean }) {
  return (
    <PageIntro
      label="// courses"
      title={missing ? "We couldn't find that course." : "This course didn't load."}
      description={missing ? "It may have moved or closed. Here is everything we teach now." : "Our server took too long to answer. Please try again."}
    >
      {!missing && <ReloadCourse />}
      <Link href={ROUTES.COURSES} className={missing ? siteButton.primary : siteButton.outline}>
        See all courses
      </Link>
    </PageIntro>
  )
}

const FINAL_STEPS = [
  { title: "Write a one-page proposal", text: "Who it's for, the problem it solves, and what version 1 will do." },
  { title: "Your instructor reviews it", text: "Together you cut it down to something you can finish well." },
  { title: "Build it, with regular reviews", text: "To the same standard as every project in the course." },
  { title: "Present it", text: "Show it working, get your final mark, and add it to your portfolio." },
]

/** The final project: the student proposes, the instructor agrees the scope, then they build it. */
function FinalProject({ ideas }: { ideas: string[] }) {
  return (
    <section id="final-project" className="scroll-mt-20 pb-12 sm:pb-16">
      <div className={cn(siteContainer, "grid gap-12 lg:grid-cols-[1fr_24rem] lg:items-center lg:gap-20")}>
        <div>
          <SectionTitle className="mt-0 max-w-xl">Your final project is your own idea.</SectionTitle>
          <ol className="border-border mt-8 border-t">
            {FINAL_STEPS.map((s, i) => (
              <li key={s.title} className="border-border flex gap-5 border-b py-4">
                <span className="text-muted-foreground w-5 shrink-0 text-lg tabular-nums">{i + 1}</span>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">{s.title}</h3>
                  <p className="text-muted-foreground mt-0.5 leading-relaxed">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div>
          {/* A picture of a reviewed proposal: always paper, in both themes. */}
          <div className="rounded-xl bg-white p-6 text-[#0d1b2a] shadow-[0_24px_60px_-28px_rgba(15,15,40,0.5)]" aria-hidden>
            <div className="text-sm text-[#52657a]">Project proposal, example</div>
            <div className="mt-1 text-xl leading-snug font-semibold tracking-tight">{ideas[0] ?? "A product for people you know"}</div>
            <div className="mt-5 space-y-4 text-sm">
              {["Who it's for", "The problem", "Version 1"].map((t, i) => (
                <div key={t}>
                  <div className="font-medium">{t}</div>
                  <div className="mt-2 h-2 rounded-full bg-[#e3eaf1]" />
                  <div className={cn("mt-1.5 h-2 rounded-full bg-[#e3eaf1]", ["w-2/3", "w-5/6", "w-1/2"][i])} />
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-lg bg-[#fff0cf] p-4 text-sm leading-relaxed">
              <div className="font-semibold">Note from your instructor</div>
              Good problem, and you know these users. For version 1, do one part really well. Let&apos;s start.
            </div>
            <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-[#0b6b4c]">
              <CheckIcon className="size-4" /> Scope agreed
            </div>
          </div>
          {ideas.length > 0 && (
            <div className="mt-6">
              <h3 className="font-semibold">Ideas you could propose</h3>
              <ul className="text-muted-foreground mt-2 space-y-1.5 leading-relaxed">
                {ideas.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/** A course's public page. Parts without content are left out, so a new course can start small. */
export function PublicCourseDetailScreen({
  course,
  page,
  faqs,
}: {
  course: SeoCourse
  page: ICoursePage | null
  faqs: { question: string; answer: string }[]
}) {
  const currency = course.currency || "PKR"
  const fee = `${currency} ${course.totalFee.toLocaleString("en-US")}`
  const half = Math.ceil(course.totalFee / 2)
  const price = course.isFree ? course.freeLabel || "Free" : fee
  const projects = page?.projects ?? []
  const modules = page?.modules ?? []
  // Highlights typed in the older form fields: only used while a course has no projects of its own.
  const highlights = projects.length ? [] : course.articleFeatures
  const size = spans(projects.length)
  const ask = `${SITE_WHATSAPP_URL}?text=${encodeURIComponent(`Hi, I have a question about ${courseName(course.title)}.`)}`

  return (
    <div className="w-full">
      <section className={cn("border-border/60 border-b", siteDotGrid)}>
        <div className={cn(siteContainer, "grid gap-10 py-10 sm:py-14 lg:grid-cols-[1fr_22rem] lg:items-end lg:gap-16")}>
          <div className="site-intro">
            <Link href={ROUTES.COURSES} className="text-muted-foreground hover:text-foreground inline-flex min-h-11 items-center gap-2 text-sm">
              <ArrowLeftIcon className="size-4" aria-hidden /> All courses
            </Link>
            <h1 className="mt-4 max-w-3xl text-4xl leading-[1.03] font-semibold tracking-[-0.04em] text-balance sm:text-6xl">{course.title}</h1>
            <p className="mt-5 max-w-2xl text-xl leading-snug font-medium text-balance sm:text-2xl">{page?.outcome || course.subtitle}</p>
            <p className="text-muted-foreground mt-4 max-w-2xl leading-relaxed">{page?.intro || course.heroDescription}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <EnrollButton slug={course.slug} />
              <a href={ask} target="_blank" rel="noopener noreferrer" className={cn(siteButton.outline, "min-h-11")}>
                Ask a question
              </a>
            </div>
          </div>

          <div className="border-border bg-card overflow-hidden rounded-xl border">
            <dl className="px-6 py-2">
              {[
                ["Length", months(course.courseDurationInMonths)],
                ["Classes", "Live online, with recordings"],
                ["Marked by", "A mentor"],
                ["At the end", "A certificate anyone can check"],
              ].map(([k, v]) => (
                <div key={k} className="border-border flex items-baseline justify-between gap-6 border-b py-3 text-sm last:border-b-0">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="border-border border-t px-6 py-5">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm">Full course fee</span>
                <span className="text-2xl font-semibold tracking-tight">{price}</span>
              </div>
              {!course.isFree && half > 0 && (
                <p className="text-muted-foreground mt-1 text-sm">
                  Or in 2 installments: about {currency} {half.toLocaleString("en-US")} now, the rest next month.
                </p>
              )}
            </div>
            <UpcomingBatches slug={course.slug} title={course.title} />
          </div>
        </div>
      </section>

      {projects.length > 0 && (
        <section className="py-12 sm:py-16">
          <div className={siteContainer}>
            <SectionTitle className="mt-0 max-w-2xl">
              {projects.length === 1 ? "What you'll build" : `${projects.length} projects you'll build, then one of your own`}
            </SectionTitle>
            <ul className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-6">
              {projects.map((p, i) => (
                <li key={`${p.title}-${i}`} className={size[i]}>
                  <ProjectArt art={p.art} className="aspect-[16/11] w-full rounded-xl" />
                  <h3 className="mt-4 text-lg font-semibold tracking-tight">{p.title}</h3>
                  <p className="text-muted-foreground mt-1 max-w-md leading-relaxed">{p.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {projects.length > 0 && <FinalProject ideas={page?.finalIdeas ?? []} />}

      {modules.length > 0 && (
        <section id="plan" className="bg-muted-surface scroll-mt-20 py-12 sm:py-16">
          <div className={cn(siteContainer, "grid gap-10 lg:grid-cols-[18rem_1fr] lg:gap-16")}>
            <div>
              <div className="lg:sticky lg:top-28">
                <SectionTitle className="mt-0">The plan</SectionTitle>
                <p className="text-muted-foreground mt-4 leading-relaxed">
                  {modules.length} parts over {months(course.courseDurationInMonths)}. Each one ends with something you made.
                </p>
              </div>
            </div>
            <ol className="border-border border-t">
              {modules.map((m, i) => (
                <li key={`${m.title}-${i}`} className="border-border border-b">
                  <details className="group" open={i === 0}>
                    <summary className="flex min-h-16 cursor-pointer list-none items-center gap-5 py-4 [&::-webkit-details-marker]:hidden">
                      <span className="text-muted-foreground w-6 shrink-0 text-lg tabular-nums">{i + 1}</span>
                      <span className="flex-1 text-lg font-semibold tracking-tight sm:text-xl">{m.title}</span>
                      <PlusIcon className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none" aria-hidden />
                    </summary>
                    <div className="pb-6 pl-11">
                      <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
                        {m.topics.map((t) => (
                          <li key={t} className="text-muted-foreground leading-relaxed">
                            {t}
                          </li>
                        ))}
                      </ul>
                      {m.project && (
                        <p className="mt-5">
                          <span className="text-muted-foreground">You finish:</span> <span className="font-semibold">{m.project}</span>
                        </p>
                      )}
                    </div>
                  </details>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {highlights.length > 0 && (
        <section className="py-12 sm:py-16">
          <div className={siteContainer}>
            <SectionTitle className="mt-0">What you get</SectionTitle>
            <ul className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-2">
              {highlights.map((f) => (
                <li key={f.name}>
                  {f.image && (
                    <Image
                      src={getImageSrc(f.image) || f.image}
                      alt=""
                      width={800}
                      height={600}
                      className="border-border mb-4 aspect-4/3 w-full rounded-xl border object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      unoptimized={isBackendImageUrl(f.image)}
                    />
                  )}
                  <h3 className="text-lg font-semibold tracking-tight">{f.name}</h3>
                  <p className="text-muted-foreground mt-1 leading-relaxed">{f.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {course.technologies.length > 0 && (
        <section className="py-12 sm:py-16">
          <div className={siteContainer}>
            <SectionTitle className="mt-0">Tools you&apos;ll use</SectionTitle>
            <div className="mt-8">
              <ToolPicker tools={course.technologies} />
            </div>
          </div>
        </section>
      )}

      <section className="bg-(--site-accent-fill) py-14 text-white sm:py-16">
        <div className={cn(siteContainer, "flex flex-col gap-6 md:flex-row md:items-center md:justify-between")}>
          <div>
            <h2 className="max-w-xl text-3xl font-semibold tracking-[-0.03em] text-balance">A mentor marks what you build.</h2>
            <p className="mt-2 max-w-xl text-lg leading-relaxed">You get a mark, and notes on what to fix next. Try marking one yourself and see how it works.</p>
          </div>
          <Link
            href={`${ROUTES.ABOUT}#mark`}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-md bg-white px-5 text-sm font-medium text-[#0d1b2a] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:self-auto"
          >
            Mark a project <ArrowRightIcon className="size-4" aria-hidden />
          </Link>
        </div>
      </section>

      {page && page.audience.length + page.requirements.length > 0 && (
        <section className="py-12 sm:py-16">
          <div className={cn(siteContainer, "grid gap-12 md:grid-cols-2 md:gap-16")}>
            {[
              { title: "This is for you if", items: page.audience },
              { title: "What you need", items: page.requirements },
            ]
              .filter((c) => c.items.length)
              .map((c) => (
                <div key={c.title}>
                  <h2 className="text-2xl font-semibold tracking-tight">{c.title}</h2>
                  <ul className="mt-5 space-y-4">
                    {c.items.map((t) => (
                      <li key={t} className="flex gap-3 leading-relaxed">
                        <CheckIcon className="mt-1 size-4 shrink-0 text-(--site-accent)" aria-hidden /> {t}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        </section>
      )}

      <section className="border-border/60 border-t py-12 sm:py-16">
        <div className={cn(siteContainer, "grid gap-10 lg:grid-cols-[18rem_1fr] lg:gap-16")}>
          <div>
            <SectionTitle className="mt-0">Questions</SectionTitle>
            <a
              href={ask}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center font-medium text-(--site-accent) underline-offset-4 hover:underline"
            >
              Ask us on WhatsApp
            </a>
          </div>
          <FaqList items={faqs} />
        </div>
      </section>

      {/* Stays in reach while reading on a phone. */}
      <div className="border-border bg-background sticky bottom-0 z-20 border-t px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="font-semibold">{price}</div>
            <div className="text-muted-foreground text-xs">{months(course.courseDurationInMonths)}, live online</div>
          </div>
          <EnrollButton slug={course.slug} />
        </div>
      </div>
    </div>
  )
}
