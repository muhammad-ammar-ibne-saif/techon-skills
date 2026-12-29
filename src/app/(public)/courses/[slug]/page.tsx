import type { Metadata } from "next"

import { JsonLd, breadcrumbLd, courseDescription, courseFaqs, courseLd, courseName, coursePath, faqLd } from "@/lib/seo/json-ld"
import { pageMetadata } from "@/lib/seo/metadata"
import { getCoursePage, getSeoCourse, getSeoCourseReviews, getSeoStories } from "@/lib/seo/server-api"
import { CourseSocialProof } from "@/lib/ui/screens/public/success-stories"
import { snippet } from "@/lib/seo/site"
import { CourseUnavailable, PublicCourseDetailScreen } from "@/lib/ui/screens/public/courses/detail"

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const [c, page] = await Promise.all([getSeoCourse(slug), getCoursePage(slug)])
  // API unreachable: keep the page indexable, only a course that does not exist is hidden from search.
  if (c === undefined) return { title: "Course" }
  if (!c) return { title: "Course", robots: { index: false, follow: true } }
  const cur = c.currency || "PKR"
  const fee = c.isFree ? "Free" : `${cur} ${c.totalFee.toLocaleString("en-US")}`
  return pageMetadata({
    title: `${courseName(c.title).replace(/ course$/, " Course")} in Lahore (${c.courseDurationInMonths} ${c.courseDurationInMonths === 1 ? "Month" : "Months"}, ${fee})`,
    description: snippet(`${page?.outcome ?? ""} ${page?.intro || courseDescription(c)}`.trim()),
    path: coursePath(c.slug),
    image: "route",
    keywords: [c.title, `${courseName(c.title)} Lahore`, `${courseName(c.title)} Pakistan`, ...c.technologies.map((t) => t.label)],
  })
}

export default async function CourseDetailPage({ params }: Props) {
  const { slug } = await params
  const [c, page, reviews, stories] = await Promise.all([
    getSeoCourse(slug),
    getCoursePage(slug),
    getSeoCourseReviews(slug),
    getSeoStories(slug),
  ])
  if (!c) return <CourseUnavailable missing={c === null} />
  const faqs = courseFaqs(c, page)
  return (
    <>
      <JsonLd
        data={[
          courseLd(c, reviews, page),
          faqLd(faqs),
          breadcrumbLd([
            { name: "Courses", path: "/courses" },
            { name: c.title, path: coursePath(c.slug) },
          ]),
        ]}
      />
      <PublicCourseDetailScreen course={c} page={page} faqs={faqs} />
      <CourseSocialProof reviews={reviews} stories={stories} />
    </>
  )
}
