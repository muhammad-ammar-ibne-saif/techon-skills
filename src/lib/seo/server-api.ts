import type { PublicData } from "@/lib/providers/public-data"
import type { IApiCourse } from "@/lib/helpers/course"
import { SITE_ARTICLES, type SiteArticle } from "@/utils/constants/articles"
import { COURSE_PAGES } from "@/utils/constants/course-pages"
import { SITE_NEWS } from "@/utils/constants/news"
import type { ICoursePage } from "@/utils/interfaces"

const GRAPHQL_URL = process.env.NEXT_PUBLIC_BACKEND_GRAPHQL_URL || "http://localhost:8080/graphql-techonskills"

/** The API sends some dates as epoch milliseconds in a string, which `new Date()` and search engines reject: make them ISO. */
const isoDates = (key: string, value: unknown) =>
  typeof value === "string" && /(At|deadline)$/.test(key) && /^\d{12,14}$/.test(value) ? new Date(Number(value)).toISOString() : value

/**
 * Public data for metadata, structured data and the sitemap, fetched on the server and cached.
 * Never throws: on any failure it returns null so a page still renders with fallbacks.
 */
export async function serverGql<T>(query: string, variables: Record<string, unknown> = {}, revalidate = 600): Promise<T | null> {
  try {
    const res = await fetch(GRAPHQL_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, variables }),
      next: { revalidate },
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) return null
    const json = JSON.parse(await res.text(), isoDates) as { data?: T; errors?: unknown[] }
    return json.data ?? null
  } catch {
    return null
  }
}

/* ------------------------------------------------------------------ courses */

export type SeoCourse = {
  id?: string
  slug: string
  title: string
  subtitle: string
  heroDescription: string
  subDescription: string
  courseDurationInMonths: number
  feePerMonth: number
  totalFee: number
  totalNumberOfInstallments: number
  currency: string
  isFree?: boolean
  freeLabel?: string
  technologies: { label: string; description: string; logo: string }[]
  articleFeatures: { name: string; description: string; image: string }[]
  updatedAt?: string
}

const COURSE_FIELDS = `id slug title subtitle heroDescription subDescription courseDurationInMonths feePerMonth totalFee totalNumberOfInstallments currency isFree freeLabel technologies { label description logo } articleFeatures { name description image } updatedAt`

export async function getSeoCourses(): Promise<SeoCourse[]> {
  const data = await serverGql<{ getCourses: SeoCourse[] }>(`query SeoCourses { getCourses { ${COURSE_FIELDS} } }`)
  return data?.getCourses ?? []
}

/** The course, null when there is no such course, or undefined when the API could not be reached. */
export async function getSeoCourse(slug: string): Promise<SeoCourse | null | undefined> {
  const data = await serverGql<{ getCourseBySlug: SeoCourse | null }>(
    `query SeoCourse($slug: String!) { getCourseBySlug(slug: $slug) { ${COURSE_FIELDS} } }`,
    { slug },
    60 // admin edits show within a minute
  )
  return data ? data.getCourseBySlug : undefined
}

/**
 * The extra content of a course page: what an admin saved, or else our starting content for that course.
 * Asked for separately, so course pages keep working with an API that doesn't have it yet.
 */
export async function getCoursePage(slug: string): Promise<ICoursePage | null> {
  const data = await serverGql<{ getCourseBySlug: { page: ICoursePage | null } | null }>(
    `query CoursePage($slug: String!) { getCourseBySlug(slug: $slug) { page { outcome intro projects { title description art } modules { title topics project } audience requirements faqs { question answer } finalIdeas } } }`,
    { slug },
    60 // admin edits show within a minute
  )
  return data?.getCourseBySlug?.page ?? COURSE_PAGES[slug] ?? null
}

/** Courses and the number of open jobs for the public pages. */
export async function getPublicData(): Promise<PublicData> {
  const [courses, jobs] = await Promise.all([
    serverGql<{ getCourses: Omit<IApiCourse, "articleFeatures">[] }>(
      `query PublicCourses { getCourses { id title slug subtitle subDescription heroDescription totalFee feePerMonth courseDurationInMonths totalNumberOfInstallments currency isFree freeLabel technologies { label description logo } } }`
    ),
    serverGql<{ jobs: { total: number } }>(`query OpenJobs { jobs(page: 1, limit: 1) { total } }`),
  ])
  return {
    courses: courses?.getCourses.map((c) => ({ ...c, articleFeatures: [] })) ?? null,
    openJobs: jobs?.jobs.total ?? null,
  }
}

/* ------------------------------------------------------------------ jobs and companies */

export type SeoJob = {
  id: string
  source: string
  title: string
  description: string
  companyName: string
  companyLogo: string
  location: string
  workMode: "ONSITE" | "REMOTE" | "HYBRID"
  jobType: "FULL_TIME" | "PART_TIME" | "INTERNSHIP" | "CONTRACT"
  experience: string
  salaryMin: number | null
  salaryMax: number | null
  salaryCurrency: string
  skills: string[]
  applyMode: string
  status: string
  deadline: string | null
  postedAt: string
  company: { slug: string; website: string; logo: string; name: string } | null
}

const JOB_FIELDS = `id source title description companyName companyLogo location workMode jobType experience salaryMin salaryMax salaryCurrency skills applyMode status deadline postedAt company { slug website logo name }`

export async function getSeoJob(id: string): Promise<SeoJob | null> {
  if (!/^[a-f0-9]{24}$/i.test(id)) return null
  const data = await serverGql<{ job: SeoJob | null }>(`query SeoJob($id: ID!) { job(id: $id) { ${JOB_FIELDS} } }`, { id }, 300)
  return data?.job ?? null
}

/** Open jobs listed on our board (not imported feed jobs, which point elsewhere). */
export async function getSeoJobs(limit = 200): Promise<SeoJob[]> {
  const data = await serverGql<{ jobs: { items: SeoJob[] } }>(
    `query SeoJobs($limit: Int) { jobs(filter: { portalOnly: true }, page: 1, limit: $limit) { items { ${JOB_FIELDS} } } }`,
    { limit },
    900
  )
  return (data?.jobs.items ?? []).filter((j) => j.source !== "FEED")
}

export type SeoCompany = {
  name: string
  slug: string
  logo: string
  website: string
  about: string
  industry: string
  size: string
  city: string
  openJobsCount: number
  linkedin: string
  facebook: string
  instagram: string
  twitter: string
}

export async function getSeoCompany(slug: string): Promise<SeoCompany | null> {
  const data = await serverGql<{ companyBySlug: SeoCompany | null }>(
    `query SeoCompany($slug: String!) { companyBySlug(slug: $slug) { name slug logo website about industry size city openJobsCount linkedin facebook instagram twitter } }`,
    { slug }
  )
  return data?.companyBySlug ?? null
}

/* ------------------------------------------------------------------ portfolios */

export type SeoPortfolio = {
  slug: string
  fullName: string
  profilePicture: string
  headline: string
  bio: string
  location: string
  skills: string[]
  github: string
  linkedin: string
  website: string
  openToWork: boolean
  courses: string[]
  updatedAt: string
}

export async function getSeoPortfolio(slug: string): Promise<SeoPortfolio | null> {
  const data = await serverGql<{ portfolio: SeoPortfolio | null }>(
    `query SeoPortfolio($slug: String!) { portfolio(slug: $slug) { slug fullName profilePicture headline bio location skills github linkedin website openToWork courses updatedAt } }`,
    { slug },
    300
  )
  return data?.portfolio ?? null
}

/* ------------------------------------------------------------------ articles and news */

export type SeoArticle = {
  slug: string
  title: string
  excerpt: string
  coverImage: string
  authorName: string
  publishedAt: string | null
  updatedAt: string
  metaTitle: string
  metaDescription: string
  /** Only on a single article. */
  content?: string
  /** Only on articles that ship with the site. */
  topic?: string
  art?: string
  course?: { slug: string; label: string }
  minutes?: number
}

const readingMinutes = (html: string) => Math.max(1, Math.round(html.replace(/<[^>]+>/g, " ").split(/\s+/).length / 200))

const fromSite = (a: SiteArticle, full = false): SeoArticle => ({
  slug: a.slug,
  title: a.title,
  excerpt: a.excerpt,
  coverImage: "",
  authorName: "",
  publishedAt: a.publishedAt,
  updatedAt: a.publishedAt,
  metaTitle: "",
  metaDescription: "",
  topic: a.topic,
  art: a.art,
  course: a.course,
  minutes: readingMinutes(a.content),
  ...(full ? { content: a.content } : {}),
})

const newestFirst = (a?: string | null, b?: string | null) => (b ?? "").localeCompare(a ?? "")

/** Articles from the admin panel together with ours, newest first. Same slug: the admin's one wins. */

export async function getSeoArticles(): Promise<SeoArticle[]> {
  const data = await serverGql<{ getArticles: SeoArticle[] }>(
    `query SeoArticles { getArticles(publishedOnly: true) { slug title excerpt coverImage authorName publishedAt updatedAt metaTitle metaDescription } }`
  )
  const own = data?.getArticles ?? []
  const ours = SITE_ARTICLES.filter((a) => !own.some((o) => o.slug === a.slug)).map((a) => fromSite(a))
  return [...own, ...ours].sort((a, b) => newestFirst(a.publishedAt, b.publishedAt))
}

export type SeoNews = {
  id: string
  title: string
  description: string
  createdAt: string
  updatedAt: string
  /** Only on posts that ship with the site. */
  tag?: string
  link?: { href: string; label: string }
}

const siteNews: SeoNews[] = SITE_NEWS.map(({ publishedAt, ...n }) => ({ ...n, createdAt: publishedAt, updatedAt: publishedAt }))

export async function getSeoNewsList(): Promise<SeoNews[]> {
  const data = await serverGql<{ getNewsPosts: SeoNews[] }>(`query SeoNewsList { getNewsPosts { id title description createdAt updatedAt } }`)
  return [...(data?.getNewsPosts ?? []), ...siteNews].sort((a, b) => newestFirst(a.createdAt, b.createdAt))
}

export async function getSeoNews(id: string): Promise<SeoNews | null> {
  const ours = siteNews.find((n) => n.id === id)
  if (ours) return ours
  if (!/^[a-f0-9]{24}$/i.test(id)) return null
  const data = await serverGql<{ getNewsPost: SeoNews | null }>(
    `query SeoNews($id: ID!) { getNewsPost(id: $id) { id title description createdAt updatedAt } }`,
    { id }
  )
  return data?.getNewsPost ?? null
}

export type SeoStory = {
  id: string
  fullName: string
  role: string
  company: string
  courseTitle: string | null
  courseSlug: string | null
  quote: string
  photoUrl: string
  linkedinUrl: string
}

const STORY_FIELDS = `id fullName role company courseTitle courseSlug quote photoUrl linkedinUrl`

export async function getSeoStories(courseSlug?: string): Promise<SeoStory[]> {
  const data = await serverGql<{ successStories: SeoStory[] }>(
    `query SeoStories($courseSlug: String) { successStories(courseSlug: $courseSlug) { ${STORY_FIELDS} } }`,
    { courseSlug: courseSlug ?? null },
    300
  )
  return data?.successStories ?? []
}

export type SeoCourseReviews = {
  average: number | null
  count: number
  reviews: { id: string; rating: number; comment: string; displayName: string; updatedAt: string }[]
}

export async function getSeoCourseReviews(slug: string): Promise<SeoCourseReviews> {
  const data = await serverGql<{ courseReviews: SeoCourseReviews }>(
    `query SeoCourseReviews($slug: String!) { courseReviews(slug: $slug) { average count reviews { id rating comment displayName updatedAt } } }`,
    { slug },
    300
  )
  return data?.courseReviews ?? { average: null, count: 0, reviews: [] }
}

export async function getSeoArticle(slug: string): Promise<SeoArticle | null> {
  const data = await serverGql<{ getArticleBySlug: SeoArticle | null }>(
    `query SeoArticle($slug: String!) { getArticleBySlug(slug: $slug) { slug title excerpt content coverImage authorName publishedAt updatedAt metaTitle metaDescription } }`,
    { slug },
    60
  )
  const own = data?.getArticleBySlug
  if (own) return { ...own, minutes: readingMinutes(own.content ?? "") }
  const ours = SITE_ARTICLES.find((a) => a.slug === slug)
  return ours ? fromSite(ours, true) : null
}
