import Link from "next/link"
import { ArrowRightIcon, CheckIcon, MinusIcon } from "lucide-react"

import { cn } from "@/lib/helpers"
import {
  SITE_ADDRESS,
  SITE_EMAIL,
  SectionLabel,
  SectionTitle,
  siteButton,
  siteContainer,
  siteDotGrid,
} from "@/lib/ui/useable-components/site-chrome/ui"
import { CONFIG, SITE_PHONE_DISPLAY, SITE_WHATSAPP_URL } from "@/utils/constants"
import { GOOGLE_REVIEWS } from "@/utils/constants/google-reviews"
import { MarkIt } from "./mark-it"
import { ProjectStory } from "./project-story"

const ROUTES = CONFIG.ROUTES.PUBLIC

const KEEPS = [
  { title: "A portfolio page", text: "Your best projects on one public link, ready to share." },
  {
    title: "A CV for each job",
    text: "The portal picks the projects that fit the job and builds the CV around them.",
    link: { href: `${ROUTES.HOME}#portal`, label: "Watch it work" },
  },
  { title: "A certificate with a code", text: "Anyone can enter the code on our site and check that it's real." },
  {
    title: "A way to be found",
    text: "Companies can search portfolios here and invite students to apply.",
    link: { href: ROUTES.HIRE, label: "For companies" },
  },
]

const PROMISES = [
  "Your assignments are marked by a mentor.",
  "Class recordings stay on your dashboard.",
  "The fee is on the course page before you pay.",
]

const NOT_PROMISED = [
  "A guaranteed job. Career support means introductions and guidance, for students whose work stands out.",
  "A certificate for turning up. You finish the course's assignments first.",
]

/** The About page told as one story: watching is easy, building is hard, marked work is what changes you. */
export const PublicAboutScreen = () => {
  const review = GOOGLE_REVIEWS.find((r) => r.authorName === "Maarij")

  return (
    <div className="w-full">
      <section className={cn("border-border/60 border-b", siteDotGrid)}>
        <div className={cn(siteContainer, "site-intro py-20 sm:py-28 lg:py-32")}>
          <SectionLabel>{"// about"}</SectionLabel>
          <h1 className="mt-5 max-w-4xl text-5xl leading-[1.02] font-semibold tracking-[-0.045em] text-balance sm:text-6xl lg:text-7xl">
            Watching is easy. Building is where you learn.
          </h1>
          <p className="text-muted-foreground mt-7 max-w-xl text-lg leading-relaxed">
            TechOn Skills is a practical tech school in Lahore, run by Cloudrika Technologies. We teach live, we ask for
            real work, and a mentor marks it.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#mark" className={siteButton.primary}>
              Try marking a project
            </a>
            <Link href={ROUTES.COURSES} className={siteButton.outline}>
              Browse courses
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className={cn(siteContainer, "grid items-center gap-12 lg:grid-cols-2 lg:gap-20")}>
          <div>
            <SectionTitle className="mt-0">You may know this feeling.</SectionTitle>
            <p className="text-muted-foreground mt-5 max-w-md text-lg leading-relaxed">
              The video ends. It all made sense. Then you open an empty file, and nothing comes.
            </p>
            <p className="mt-4 max-w-md text-lg leading-relaxed">
              You don&apos;t need one more video. You need something to build, and someone to check it.
            </p>
          </div>
          <dl className="space-y-8">
            <div>
              <div className="flex items-baseline justify-between text-lg">
                <dt>Lessons watched</dt>
                <dd className="font-semibold">All of them</dd>
              </div>
              <div className="bg-foreground mt-3 h-3 rounded-full" aria-hidden />
            </div>
            <div>
              <div className="flex items-baseline justify-between text-lg">
                <dt>Things built</dt>
                <dd className="font-semibold">None yet</dd>
              </div>
              <div className="border-foreground/50 mt-3 h-3 rounded-full border border-dashed" aria-hidden />
            </div>
          </dl>
        </div>
      </section>

      <section className="pt-8 pb-20 sm:pb-28">
        <div className={siteContainer}>
          <SectionTitle className="mt-0 mb-12 max-w-2xl lg:mb-0">So here, every lesson ends in work. Follow one login page.</SectionTitle>
        </div>
        <ProjectStory />
      </section>

      <section id="mark" aria-labelledby="mark-title" className="scroll-mt-16 bg-(--site-accent-fill) py-20 text-white sm:py-28">
        <MarkIt />
      </section>

      <section className="py-20 sm:py-28">
        <div className={cn(siteContainer, "grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20")}>
          <div>
            <SectionTitle className="mt-0">Do that for a whole course, and the work speaks for you.</SectionTitle>
          </div>
          <ul className="border-border border-t">
            {KEEPS.map((k) => (
              <li key={k.title} className="border-border border-b py-6">
                <h3 className="text-xl font-semibold tracking-tight">{k.title}</h3>
                <p className="text-muted-foreground mt-1.5 max-w-md leading-relaxed">{k.text}</p>
                {k.link && (
                  <Link
                    href={k.link.href}
                    className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-(--site-accent) underline-offset-4 hover:underline"
                  >
                    {k.link.label} <ArrowRightIcon className="size-4" aria-hidden />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {review && (
        <section className="pb-20 sm:pb-28">
          <figure className={siteContainer}>
            <blockquote className="max-w-4xl text-2xl leading-snug font-medium tracking-[-0.02em] text-balance sm:text-4xl">
              “{review.text}”
            </blockquote>
            <figcaption className="text-muted-foreground mt-5">{review.authorName}, Google review</figcaption>
          </figure>
        </section>
      )}

      <section className="bg-muted-surface py-20 sm:py-28">
        <div className={siteContainer}>
          <SectionTitle className="mt-0">What we promise, and what we don&apos;t.</SectionTitle>
          <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <h3 className="text-lg font-semibold">We promise</h3>
              <ul className="mt-4 space-y-4">
                {PROMISES.map((p) => (
                  <li key={p} className="flex gap-3 leading-relaxed">
                    <CheckIcon className="mt-1 size-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold">We don&apos;t promise</h3>
              <ul className="mt-4 space-y-4">
                {NOT_PROMISED.map((p) => (
                  <li key={p} className="flex gap-3 leading-relaxed">
                    <MinusIcon className="text-muted-foreground mt-1 size-4 shrink-0" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className={cn(siteContainer, "grid gap-12 lg:grid-cols-2 lg:gap-20")}>
          <div>
            <SectionTitle className="mt-0">What would you build first?</SectionTitle>
            <p className="text-muted-foreground mt-5 max-w-md text-lg leading-relaxed">
              Tell us what you have in mind, and we&apos;ll help you choose a course.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`${SITE_WHATSAPP_URL}?text=${encodeURIComponent("Hi, I'd like to build ")}`}
                target="_blank"
                rel="noopener noreferrer"
                className={siteButton.primary}
              >
                Tell us on WhatsApp
              </a>
              <Link href={ROUTES.COURSES} className={siteButton.outline}>
                Browse courses
              </Link>
            </div>
          </div>
          <dl className="border-border self-end border-t">
            {[
              { k: "Phone", v: SITE_PHONE_DISPLAY, href: `tel:${SITE_PHONE_DISPLAY.replace(/[^+\d]/g, "")}` },
              { k: "Email", v: SITE_EMAIL, href: `mailto:${SITE_EMAIL}` },
              {
                k: "Office",
                v: SITE_ADDRESS,
                href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`TechOn Skills, ${SITE_ADDRESS}`)}`,
              },
            ].map((r) => (
              <div key={r.k} className="border-border grid grid-cols-[4.5rem_1fr] items-center gap-4 border-b py-2">
                <dt className="text-muted-foreground text-sm">{r.k}</dt>
                <dd>
                  <a href={r.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                    {r.v}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  )
}
