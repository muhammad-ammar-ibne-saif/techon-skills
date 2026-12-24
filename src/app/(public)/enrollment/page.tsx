import type { Metadata } from "next"

import { JsonLd, breadcrumbLd } from "@/lib/seo/json-ld"
import { pageMetadata } from "@/lib/seo/metadata"
import { PublicEnrollmentScreen } from "@/lib/ui/screens/public/enrollment"

export const metadata: Metadata = pageMetadata({
  title: "Enroll in a Course",
  description:
    "Enroll at TechOn Skills in a few minutes: pick your course, see your first-month fee, pay by bank transfer or mobile wallet and upload the receipt.",
  path: "/enrollment",
})

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

export default async function EnrollmentPage({ searchParams }: Props) {
  // The form reads the URL's query. Awaiting it here sends the whole form in the HTML instead of a "Loading" message.
  await searchParams
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Enrollment", path: "/enrollment" }])} />
      <PublicEnrollmentScreen />
    </>
  )
}
