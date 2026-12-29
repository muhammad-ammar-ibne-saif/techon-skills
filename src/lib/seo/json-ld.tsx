import type { ICoursePage } from "@/utils/interfaces"
import { SITE, absoluteUrl, snippet } from "./site"
import type { SeoArticle, SeoCompany, SeoCourse, SeoCourseReviews, SeoJob, SeoNews, SeoPortfolio, SeoStory } from "./server-api"

type Thing = Record<string, unknown>

/**
 * Structured data (schema.org JSON-LD). Search engines use it for rich results, and AI answer
 * engines use it to quote facts (fees, duration, address) correctly.
 */
export function JsonLd({ data }: { data: Thing | Thing[] }) {
  const graph = Array.isArray(data) ? { "@context": "https://schema.org", "@graph": data } : { "@context": "https://schema.org", ...data }
  // "<" is escaped so text from the database can never close the script tag.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />
}

const ORG_ID = `${SITE.url}/#organization`
const SITE_ID = `${SITE.url}/#website`

export const orgRef = { "@id": ORG_ID }

const postalAddress = { "@type": "PostalAddress", ...SITE.address }

/** The institute itself: an educational organisation with a real office. */
export function organizationLd(): Thing {
  return {
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": ORG_ID,
    name: SITE.name,
    legalName: SITE.legalName,
    alternateName: SITE.shortName,
    slogan: SITE.tagline,
    description: SITE.description,
    url: SITE.url,
    logo: { "@type": "ImageObject", url: absoluteUrl(SITE.logoPath), width: 512, height: 512 },
    image: absoluteUrl("/opengraph-image"),
    email: SITE.email,
    telephone: SITE.phoneE164,
    address: postalAddress,
    areaServed: [{ "@type": "Country", name: "Pakistan" }, { "@type": "City", name: "Lahore" }],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "admissions",
        telephone: SITE.phoneE164,
        email: SITE.email,
        areaServed: "PK",
        availableLanguage: ["English", "Urdu"],
      },
    ],
    knowsAbout: ["AI-powered learning", "Web development", "Mobile app development", "Software engineering", "E-commerce", "Shopify", "WordPress", "React", "Node.js"],
  }
}

export function websiteLd(): Thing {
  return {
    "@type": "WebSite",
    "@id": SITE_ID,
    url: SITE.url,
    name: SITE.name,
    description: SITE.shortDescription,
    inLanguage: SITE.language,
    publisher: orgRef,
  }
}

export function breadcrumbLd(items: { name: string; path: string }[]): Thing {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  }
}

export function faqLd(items: { question: string; answer: string }[]): Thing {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  }
}

export const coursePath = (slug: string) => `/courses/${slug}`

export function courseDescription(c: SeoCourse) {
  return snippet(c.heroDescription || c.subtitle || c.subDescription, 300)
}

/** A course with its price, length and how it's taught. */
export function courseLd(c: SeoCourse, reviews?: SeoCourseReviews, page?: ICoursePage | null): Thing {
  const url = absoluteUrl(coursePath(c.slug))
  const months = c.courseDurationInMonths
  return {
    "@type": "Course",
    "@id": `${url}#course`,
    name: c.title,
    description: page?.intro ? snippet(page.intro, 300) : courseDescription(c),
    url,
    provider: orgRef,
    inLanguage: SITE.language,
    educationalLevel: "Beginner to intermediate",
    teaches: c.technologies.map((t) => t.label).filter(Boolean),
    timeRequired: `P${months}M`,
    educationalCredentialAwarded: "Verifiable certificate of completion",
    // Only ratings that visitors can also read on the page.
    ...(reviews?.count && reviews.average != null
      ? {
          aggregateRating: { "@type": "AggregateRating", ratingValue: reviews.average, reviewCount: reviews.count, bestRating: 5, worstRating: 1 },
          review: reviews.reviews.map((r) => ({
            "@type": "Review",
            reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5, worstRating: 1 },
            author: { "@type": "Person", name: r.displayName },
            reviewBody: r.comment,
            datePublished: r.updatedAt,
          })),
        }
      : {}),
    offers: {
      "@type": "Offer",
      category: c.isFree ? "Free" : "Paid",
      price: c.isFree ? 0 : c.totalFee,
      priceCurrency: c.currency || "PKR",
      availability: "https://schema.org/InStock",
      url: absoluteUrl("/enrollment"),
      description: c.isFree ? "Free" : `${c.currency || "PKR"} ${c.totalFee.toLocaleString("en-US")} for the whole course, in full or in 2 installments.`,
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Online",
      courseWorkload: "Live classes on Google Meet with recordings, assignments and graded projects",
      courseSchedule: { "@type": "Schedule", duration: `P${months}M`, repeatFrequency: "P1W" },
      location: { "@type": "VirtualLocation", url },
    },
  }
}

/** "Digital Marketing course", without doubling the word for titles that already end in it. */
export const courseName = (title: string) => (/\bcourse$/i.test(title.trim()) ? title.trim() : `${title.trim()} course`)

/** Questions shown on a course page: the course's own first, then the ones everyone asks. */
export function courseFaqs(c: SeoCourse, page?: ICoursePage | null): { question: string; answer: string }[] {
  const fee = `${c.currency || "PKR"} ${c.totalFee.toLocaleString("en-US")}`
  const length = c.courseDurationInMonths === 1 ? "1 month" : `${c.courseDurationInMonths} months`
  return [
    ...(page?.faqs ?? []),
    {
      question: `How much does the ${courseName(c.title)} cost?`,
      answer: c.isFree
        ? "This course is free."
        : `${fee} for the whole course. You can pay it in full, or half when you enroll and the rest the next month.`,
    },
    {
      question: "How are classes held?",
      answer: `Live online on Google Meet, for ${length}. Recordings and class files are on your dashboard, so you can catch up if you miss one.`,
    },
    ...(page?.projects.length
      ? [
          {
            question: "Can I choose my own final project?",
            answer:
              "Yes. You write a one-page proposal, your instructor reviews it and agrees the scope with you, and then you build it with regular reviews.",
          },
        ]
      : []),
    {
      question: "Do I get a certificate?",
      answer: "Yes, after you complete the course's assignments and requirements. It has a code that anyone, including employers, can check on our site.",
    },
    {
      question: "Will this get me a job?",
      answer:
        "We don't promise a job. Students whose work stands out get introductions and guidance, and every student can use the portal's portfolio, CV and interview practice tools.",
    },
  ]
}

export function courseListLd(courses: SeoCourse[]): Thing {
  return {
    "@type": "ItemList",
    name: `${SITE.name} courses`,
    itemListElement: courses.map((c, i) => ({ "@type": "ListItem", position: i + 1, item: courseLd(c) })),
  }
}

const EMPLOYMENT_TYPE: Record<SeoJob["jobType"], string> = {
  FULL_TIME: "FULL_TIME",
  PART_TIME: "PART_TIME",
  INTERNSHIP: "INTERN",
  CONTRACT: "CONTRACTOR",
}

/** Google for Jobs: only for open jobs posted on our board, never for imported ones. */
export function jobPostingLd(j: SeoJob): Thing | null {
  if (j.status !== "OPEN" || j.source === "FEED") return null
  const url = absoluteUrl(`/jobs/${j.id}`)
  const remote = j.workMode === "REMOTE"
  const [city] = (j.location || "Lahore").split(",").map((s) => s.trim())
  const salary =
    j.salaryMin != null || j.salaryMax != null
      ? {
          "@type": "MonetaryAmount",
          currency: j.salaryCurrency || "PKR",
          value: {
            "@type": "QuantitativeValue",
            unitText: "MONTH",
            ...(j.salaryMin != null ? { minValue: j.salaryMin } : {}),
            ...(j.salaryMax != null ? { maxValue: j.salaryMax } : {}),
          },
        }
      : undefined
  return {
    "@type": "JobPosting",
    title: j.title,
    description: j.description.replace(/\n/g, "<br>"),
    url,
    datePosted: j.postedAt,
    ...(j.deadline ? { validThrough: `${j.deadline}T23:59:59+05:00` } : {}),
    employmentType: EMPLOYMENT_TYPE[j.jobType],
    hiringOrganization: {
      "@type": "Organization",
      name: j.company?.name || j.companyName,
      ...(j.company?.website ? { sameAs: j.company.website } : {}),
      ...(j.companyLogo ? { logo: j.companyLogo } : {}),
    },
    ...(remote
      ? { jobLocationType: "TELECOMMUTE", applicantLocationRequirements: { "@type": "Country", name: "Pakistan" } }
      : {
          jobLocation: {
            "@type": "Place",
            address: { "@type": "PostalAddress", addressLocality: city || "Lahore", addressCountry: "PK" },
          },
        }),
    ...(salary ? { baseSalary: salary } : {}),
    ...(j.skills.length ? { skills: j.skills.join(", ") } : {}),
    ...(j.experience ? { experienceRequirements: j.experience } : {}),
    directApply: j.applyMode !== "EXTERNAL",
    identifier: { "@type": "PropertyValue", name: SITE.name, value: j.id },
  }
}

export function companyLd(c: SeoCompany): Thing {
  const sameAs = [c.website, c.linkedin, c.facebook, c.instagram, c.twitter].filter((u) => /^https?:\/\//.test(u))
  return {
    "@type": "Organization",
    name: c.name,
    url: absoluteUrl(`/companies/${c.slug}`),
    ...(c.logo ? { logo: c.logo } : {}),
    ...(c.about ? { description: snippet(c.about, 300) } : {}),
    ...(c.city ? { address: { "@type": "PostalAddress", addressLocality: c.city, addressCountry: "PK" } } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  }
}

export function profileLd(p: SeoPortfolio): Thing {
  const url = absoluteUrl(`/p/${p.slug}`)
  const sameAs = [p.github, p.linkedin, p.website].filter((u) => /^https?:\/\//.test(u))
  return {
    "@type": "ProfilePage",
    url,
    dateModified: p.updatedAt,
    mainEntity: {
      "@type": "Person",
      name: p.fullName,
      url,
      ...(p.headline ? { jobTitle: p.headline } : {}),
      ...(p.bio ? { description: snippet(p.bio, 300) } : {}),
      ...(p.profilePicture ? { image: p.profilePicture } : {}),
      ...(p.location ? { homeLocation: { "@type": "Place", name: p.location } } : {}),
      ...(p.skills.length ? { knowsAbout: p.skills } : {}),
      ...(sameAs.length ? { sameAs } : {}),
      alumniOf: orgRef,
    },
  }
}

export function storiesLd(stories: SeoStory[]): Thing {
  return {
    "@type": "ItemList",
    name: `${SITE.name} success stories`,
    itemListElement: stories.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Quotation",
        text: s.quote,
        creator: { "@type": "Person", name: s.fullName, jobTitle: s.role, ...(s.company ? { worksFor: { "@type": "Organization", name: s.company } } : {}) },
      },
    })),
  }
}

export function articleLd(a: SeoArticle): Thing {
  const url = absoluteUrl(`/articles/${a.slug}`)
  return {
    "@type": "Article",
    headline: a.metaTitle || a.title,
    description: snippet(a.metaDescription || a.excerpt, 300),
    url,
    mainEntityOfPage: url,
    ...(a.coverImage ? { image: a.coverImage } : {}),
    ...(a.publishedAt ? { datePublished: a.publishedAt } : {}),
    dateModified: a.updatedAt || a.publishedAt,
    author: a.authorName ? { "@type": "Person", name: a.authorName } : orgRef,
    publisher: orgRef,
    inLanguage: SITE.language,
  }
}

export function newsLd(n: SeoNews): Thing {
  const url = absoluteUrl(`/news/${n.id}`)
  return {
    "@type": "NewsArticle",
    headline: n.title,
    description: snippet(n.description, 300),
    url,
    mainEntityOfPage: url,
    datePublished: n.createdAt,
    dateModified: n.updatedAt,
    author: orgRef,
    publisher: orgRef,
    image: absoluteUrl("/opengraph-image"),
  }
}
