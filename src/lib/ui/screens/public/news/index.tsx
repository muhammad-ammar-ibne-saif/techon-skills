import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { formatDateLong } from "@/lib/helpers"
import type { SeoNews } from "@/lib/seo/server-api"
import { PageIntro, siteContainer } from "@/lib/ui/useable-components/site-chrome/ui"
import { CONFIG } from "@/utils/constants"

const path = (id: string) => `${CONFIG.ROUTES.PUBLIC.NEWS}/${id}`
const firstLines = (text: string) => text.split("\n\n")[0]

export const PublicNewsScreen = ({ posts }: { posts: SeoNews[] }) => {
  const [lead, ...rest] = posts
  return (
    <div className="w-full">
      <PageIntro label="// news" title="What's new at TechOn Skills." description="New courses, changes to how we teach, and what's coming next." />
      <section className="py-10 sm:py-14">
        <div className={siteContainer}>
          {!lead ? (
            <p className="text-muted-foreground border-border border-y py-10">No news yet. Check back soon.</p>
          ) : (
            <>
              <Link
                href={path(lead.id)}
                className="group block rounded-2xl bg-(--site-accent-fill) p-6 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--site-accent) sm:p-10"
              >
                <p className="text-sm font-medium">{lead.tag ?? "News"}</p>
                <h2 className="mt-2 max-w-3xl text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-balance sm:text-5xl">{lead.title}</h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed">{firstLines(lead.description)}</p>
                <span className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-md bg-white px-5 text-sm font-medium text-[#0d1b2a] transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none">
                  Read more <ArrowRightIcon className="size-4" aria-hidden />
                </span>
              </Link>
              <ul className="border-border mt-10 border-t">
                {rest.map((p) => (
                  <li key={p.id} className="border-border border-b">
                    <Link href={path(p.id)} className="group grid gap-2 py-7 md:grid-cols-[11rem_1fr_1.5rem] md:gap-8">
                      <div className="text-sm">
                        <div className="font-medium text-(--site-accent)">{p.tag ?? "News"}</div>
                        <div className="text-muted-foreground mt-0.5">{formatDateLong(p.createdAt, { locale: "en-GB", timeZone: "Asia/Karachi" })}</div>
                      </div>
                      <div>
                        <h2 className="text-xl font-semibold tracking-tight text-balance transition-colors group-hover:text-(--site-accent) sm:text-2xl">{p.title}</h2>
                        <p className="text-muted-foreground mt-1.5 line-clamp-3 max-w-2xl leading-relaxed">{firstLines(p.description)}</p>
                      </div>
                      <ArrowRightIcon className="mt-2 hidden size-5 transition-transform group-hover:translate-x-1 motion-reduce:transition-none md:block" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>
    </div>
  )
}
