import type { Metadata } from "next"

import { JsonLd, breadcrumbLd, orgRef, organizationLd } from "@/lib/seo/json-ld"
import { pageMetadata } from "@/lib/seo/metadata"
import { SITE, absoluteUrl } from "@/lib/seo/site"
import { PublicContactScreen } from "@/lib/ui/screens/public/contact"

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description: `Talk to TechOn Skills about courses, fees and enrollment. Call or WhatsApp ${SITE.phone}, email ${SITE.email}, or visit us at Al Hafeez Executive Towers, Gulberg II, Lahore.`,
  path: "/contact",
})

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

export default async function ContactPage({ searchParams }: Props) {
  // The form reads the URL's query. Awaiting it here sends the whole form in the HTML instead of a "Loading" message.
  await searchParams
  return (
    <>
      <JsonLd
        data={[
          organizationLd(),
          { "@type": "ContactPage", url: absoluteUrl("/contact"), name: `Contact ${SITE.name}`, about: orgRef },
          breadcrumbLd([{ name: "Contact", path: "/contact" }]),
        ]}
      />
      <PublicContactScreen />
    </>
  )
}
