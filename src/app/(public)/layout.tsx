import { ReactNode } from "react"

import { PublicDataProvider } from "@/lib/providers/public-data"
import { getPublicData } from "@/lib/seo/server-api"
import { SiteFooter, SiteHeader } from "@/lib/ui/useable-components/site-chrome"
import { SitePopup } from "@/lib/ui/useable-components/site-popup"
import { VisitCounter } from "@/lib/ui/useable-components/visit-counter"

export default async function PublicLayout({ children }: { children: ReactNode }) {
  const data = await getPublicData()
  return (
    <PublicDataProvider data={data}>
      <div className="bg-background text-foreground flex min-h-svh min-w-0 flex-col overflow-x-clip">
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="site-main min-w-0 w-full flex-1 outline-none">{children}</main>
        <SiteFooter />
        <SitePopup />
        <VisitCounter />
      </div>
    </PublicDataProvider>
  )
}
