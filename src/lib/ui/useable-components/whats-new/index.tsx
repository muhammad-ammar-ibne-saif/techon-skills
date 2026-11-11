"use client"

import { useState } from "react"
import { useQuery } from "@apollo/client/react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { SparklesIcon, XIcon } from "lucide-react"

import { GET_CHANGELOG } from "@/lib/graphql"
import { cn, formatDate } from "@/lib/helpers"
import { Button } from "@/lib/ui/useable-components/button"

type Entry = { id: string; title: string; body: string; category: "NEW" | "IMPROVED" | "FIXED"; publishedAt: string | null }

const SEEN_KEY = "techon.whats-new.seen"

const CATEGORY: Record<Entry["category"], string> = {
  NEW: "bg-emerald-600 text-white",
  IMPROVED: "bg-[#1f1fa8] text-white",
  FIXED: "bg-slate-700 text-white",
}

function readSeen(): string {
  try {
    return window.localStorage.getItem(SEEN_KEY) ?? ""
  } catch {
    return ""
  }
}

/** Header button that opens the list of recent portal changes, with a dot when there is something unread. */
export function WhatsNewButton() {
  const { data } = useQuery<{ getChangelog: Entry[] }>(GET_CHANGELOG, { variables: { limit: 20 } })
  const [open, setOpen] = useState(false)
  const [seen, setSeen] = useState(() => (typeof window === "undefined" ? "" : readSeen()))

  const entries = data?.getChangelog ?? []
  const latest = entries[0]?.publishedAt ?? ""
  const unread = !!latest && latest > seen

  const onOpenChange = (next: boolean) => {
    setOpen(next)
    if (next && latest) {
      setSeen(latest)
      try {
        window.localStorage.setItem(SEEN_KEY, latest)
      } catch {
        // Only affects the unread dot.
      }
    }
  }

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Trigger asChild>
        <Button type="button" variant="ghost" size="icon" className="relative" aria-label={unread ? "What's new, unread updates" : "What's new"}>
          <SparklesIcon className="size-5" aria-hidden />
          {unread && <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-[#FFB020]" aria-hidden />}
        </Button>
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm" />
        <DialogPrimitive.Content className="bg-background fixed inset-y-0 right-0 z-50 flex w-[min(26rem,100vw)] flex-col border-l shadow-xl outline-none">
          <div className="flex items-center justify-between border-b p-4">
            <DialogPrimitive.Title className="text-lg font-semibold">What&apos;s new</DialogPrimitive.Title>
            <DialogPrimitive.Close asChild>
              <Button type="button" variant="ghost" size="icon" aria-label="Close">
                <XIcon className="size-4" aria-hidden />
              </Button>
            </DialogPrimitive.Close>
          </div>
          <DialogPrimitive.Description className="sr-only">Recent changes to the portal.</DialogPrimitive.Description>
          <ul className="flex-1 space-y-5 overflow-y-auto p-4">
            {entries.length === 0 && <li className="text-muted-foreground text-sm">Nothing new yet.</li>}
            {entries.map((e) => (
              <li key={e.id}>
                <div className="flex items-center gap-2">
                  <span className={cn("rounded px-1.5 py-0.5 text-[10px] font-semibold tracking-wide", CATEGORY[e.category])}>{e.category}</span>
                  {e.publishedAt && <span className="text-muted-foreground text-xs">{formatDate(e.publishedAt)}</span>}
                </div>
                <h3 className="mt-1.5 text-sm font-semibold">{e.title}</h3>
                {e.body && <p className="text-muted-foreground mt-1 text-sm whitespace-pre-line">{e.body}</p>}
              </li>
            ))}
          </ul>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
