"use client"

import { useState } from "react"
import Link from "next/link"
import { useQuery } from "@apollo/client/react"
import { AlertTriangleIcon, InfoIcon, XIcon } from "lucide-react"

import { GET_STATUS_BANNER } from "@/lib/graphql"
import { cn } from "@/lib/helpers"

type Banner = { level: "INFO" | "WARNING" | "OUTAGE"; message: string; linkLabel: string; linkUrl: string; updatedAt: string | null }

const DISMISSED_KEY = "techon.status-banner.dismissed"
const REFRESH_MS = 5 * 60 * 1000

const STYLE: Record<Banner["level"], string> = {
  INFO: "bg-[#1f1fa8] text-white",
  WARNING: "bg-[#FFB020] text-[#0E1116]",
  OUTAGE: "bg-[#B3261E] text-white",
}

function readDismissed(): string | null {
  try {
    return window.localStorage.getItem(DISMISSED_KEY)
  } catch {
    return null
  }
}

/** Site-wide notice set by admins. Only routine notices can be dismissed. */
export function StatusBanner() {
  const { data } = useQuery<{ getStatusBanner: Banner | null }>(GET_STATUS_BANNER, { pollInterval: REFRESH_MS, fetchPolicy: "cache-and-network" })
  const [dismissed, setDismissed] = useState<string | null>(() => (typeof window === "undefined" ? null : readDismissed()))

  const banner = data?.getStatusBanner
  if (!banner) return null
  const key = `${banner.updatedAt}:${banner.message}`
  const canDismiss = banner.level === "INFO"
  if (canDismiss && dismissed === key) return null

  const external = /^https:/i.test(banner.linkUrl)
  return (
    <div role={banner.level === "OUTAGE" ? "alert" : "status"} className={cn("relative z-[60] px-4 py-2 text-sm", STYLE[banner.level])}>
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 text-center">
        {banner.level === "INFO" ? <InfoIcon className="size-4 shrink-0" aria-hidden /> : <AlertTriangleIcon className="size-4 shrink-0" aria-hidden />}
        <p className="min-w-0">
          {banner.message}
          {banner.linkUrl && banner.linkLabel && (
            <>
              {" "}
              {external ? (
                <a href={banner.linkUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">
                  {banner.linkLabel}
                </a>
              ) : (
                <Link href={banner.linkUrl} className="font-semibold underline underline-offset-2">
                  {banner.linkLabel}
                </Link>
              )}
            </>
          )}
        </p>
        {canDismiss && (
          <button
            type="button"
            aria-label="Dismiss notice"
            className="shrink-0 rounded p-1 hover:bg-white/15"
            onClick={() => {
              setDismissed(key)
              try {
                window.localStorage.setItem(DISMISSED_KEY, key)
              } catch {
                // Only remembers the dismissal; nothing else depends on it.
              }
            }}
          >
            <XIcon className="size-4" aria-hidden />
          </button>
        )}
      </div>
    </div>
  )
}
