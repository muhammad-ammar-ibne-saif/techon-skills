import type { Metadata } from "next"
import Link from "next/link"

import { JsonLd, breadcrumbLd, storiesLd } from "@/lib/seo/json-ld"
import { pageMetadata } from "@/lib/seo/metadata"
import { getSeoStories } from "@/lib/seo/server-api"
import { StoryCard } from "@/lib/ui/screens/public/success-stories"
import { PageIntro, siteButton, siteContainer } from "@/lib/ui/useable-components/site-chrome/ui"

export const metadata: Metadata = pageMetadata({
  title: "Student Success Stories: Jobs & Freelance Careers",
  description: "Real TechOn Skills graduates on the jobs, internships and freelance work they landed after learning web, mobile, software engineering and e-commerce with us.",
  path: "/success-stories",
})

export default async function SuccessStoriesPage() {
  const stories = await getSeoStories()
  return (
    <div className="w-full">
      <JsonLd data={[...(stories.length ? [storiesLd(stories)] : []), breadcrumbLd([{ name: "Success stories", path: "/success-stories" }])]} />
      <PageIntro label="// success stories" title="From students to working professionals." description="In their own words, shared with their permission." />
      <section className="py-14 sm:py-20">
        <div className={siteContainer}>
          {stories.length ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {stories.map((s) => (
                <StoryCard key={s.id} story={s} />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">Our first stories are on their way. Check back soon.</p>
          )}
          <div className="mt-10">
            <Link href="/enrollment" className={siteButton.primary}>
              Start enrollment
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
