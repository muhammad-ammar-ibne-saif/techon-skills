"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { PlayIcon, Volume2Icon, VolumeXIcon } from "lucide-react"

import { cn } from "@/lib/helpers"
import { SectionLabel, SectionTitle, siteContainer } from "@/lib/ui/useable-components/site-chrome/ui"

const VIDEO = "/video/portal-tour.mp4"
const POSTER = "/video/portal-tour.jpg"

/** Start times (seconds) match the video's own chapter bar. Update them if the video changes. */
const CHAPTERS = [
  { at: 8.4, title: "Learn", text: "Dashboard, class recordings and a learning path." },
  { at: 20.4, title: "Build", text: "Send in projects, get marks, grow a portfolio." },
  { at: 38.4, title: "Get hired", text: "AI builds a CV for the job from your own projects." },
  { at: 86.4, title: "Get seen", text: "Companies review your work and book interviews." },
  { at: 102.6, title: "And more", text: "Fees, events, support tickets and referrals." },
]

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`

/** Visitors who asked for less motion or less data press play themselves. */
function prefersNoAutoplay() {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches || Boolean(connection?.saveData)
}

/**
 * The portal video. It starts muted when it scrolls into view (browsers block autoplay with sound)
 * and pauses when it leaves. Nothing but the poster loads before that.
 */
export function PortalTourSection() {
  const frame = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const pausedByScroll = useRef(false)
  const [start, setStart] = useState<{ at: number; auto: boolean } | null>(null)
  const [muted, setMuted] = useState(true)
  const [chapter, setChapter] = useState(-1)

  useEffect(() => {
    const box = frame.current
    if (!box) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        const el = video.current
        const ratio = entry?.intersectionRatio ?? 0
        if (ratio >= 0.5) {
          if (!el) {
            if (!prefersNoAutoplay()) setStart((s) => s ?? { at: 0, auto: true })
          } else if (pausedByScroll.current) {
            pausedByScroll.current = false
            void el.play().catch(() => undefined)
          }
        } else if (ratio < 0.2 && el && !el.paused) {
          pausedByScroll.current = true
          el.pause()
        }
      },
      { threshold: [0, 0.2, 0.5] }
    )
    observer.observe(box)
    return () => observer.disconnect()
  }, [])

  const play = (at: number) => {
    const el = video.current
    if (!el) {
      setMuted(false)
      return setStart({ at, auto: false })
    }
    el.currentTime = at
    void el.play().catch(() => undefined)
    el.scrollIntoView({ block: "nearest" })
  }

  return (
    <section id="portal" className="scroll-mt-20 py-20 sm:py-24">
      <div className={cn(siteContainer, "grid gap-10 lg:grid-cols-[1fr_26rem] lg:items-center lg:gap-16")}>
        <div className="contents lg:block">
          <div>
            <SectionLabel>{"// 004 inside the portal"}</SectionLabel>
            <SectionTitle>See the portal at work.</SectionTitle>
            <p className="text-muted-foreground mt-4 max-w-md text-[15px] leading-relaxed">
              Follow one student from her first class to a job application. Two minutes, with demo data.
            </p>
          </div>
          <ol className="border-border order-last border-t lg:mt-8" aria-label="Video chapters">
            {CHAPTERS.map((c, i) => (
              <li key={c.title} className="border-border border-b">
                <button
                  type="button"
                  onClick={() => play(c.at)}
                  aria-label={`Play from ${c.title}, ${clock(c.at)}`}
                  aria-current={i === chapter || undefined}
                  className="group grid w-full grid-cols-[3rem_1fr_auto] items-center gap-x-3 py-3.5 text-left"
                >
                  <span className={cn("font-mono text-[11px]", i === chapter ? "text-(--site-accent)" : "text-muted-foreground")}>
                    {clock(c.at)}
                  </span>
                  <span>
                    <span
                      className={cn(
                        "block text-[15px] font-semibold transition-colors group-hover:text-(--site-accent)",
                        i === chapter && "text-(--site-accent)"
                      )}
                    >
                      {c.title}
                    </span>
                    <span className="text-muted-foreground block text-xs leading-relaxed">{c.text}</span>
                  </span>
                  <PlayIcon
                    className="text-muted-foreground size-3.5 transition-colors group-hover:text-(--site-accent)"
                    aria-hidden
                  />
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="mx-auto w-full max-w-[26rem]">
          <div ref={frame} className="border-border relative aspect-4/5 overflow-hidden rounded-xl border bg-[#0d1020]">
            {start == null ? (
              <button
                type="button"
                onClick={() => play(0)}
                aria-label="Play the portal video, 2 minutes, with music"
                className="group absolute inset-0 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
              >
                <Image src={POSTER} alt="" fill sizes="(min-width: 26rem) 26rem, 100vw" className="object-cover" />
                <span className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-lg bg-(--site-accent-fill) px-4 py-3 text-left text-white transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none">
                  <PlayIcon className="size-5 shrink-0 fill-current" aria-hidden />
                  <span className="text-sm font-medium">Play the video</span>
                  <span className="ml-auto font-mono text-[11px]">1:59</span>
                </span>
              </button>
            ) : (
              <video
                ref={video}
                src={VIDEO}
                poster={POSTER}
                controls
                autoPlay
                muted={muted}
                loop
                playsInline
                aria-label="A tour of the TechOn Skills portal"
                className="absolute inset-0 size-full"
                onLoadedMetadata={(e) => {
                  const el = e.currentTarget
                  if (start.at > 0) {
                    el.currentTime = start.at
                    el.scrollIntoView({ block: "nearest" }) // on phones the chapters sit below the video
                  } else if (!start.auto) {
                    el.focus({ preventScroll: true }) // the play button that had focus is gone
                  }
                }}
                onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
                onTimeUpdate={(e) => {
                  const t = e.currentTarget.currentTime
                  setChapter(CHAPTERS.filter((c) => t >= c.at).length - 1)
                }}
              >
                Your browser can&apos;t play this video.
              </video>
            )}
          </div>
          <div className="mt-2 min-h-11">
            {start && (
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                className="text-muted-foreground hover:text-foreground inline-flex min-h-11 items-center gap-2 text-sm font-medium transition-colors"
              >
                {muted ? <VolumeXIcon className="size-4" aria-hidden /> : <Volume2Icon className="size-4" aria-hidden />}
                {muted ? "Turn sound on" : "Turn sound off"}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
