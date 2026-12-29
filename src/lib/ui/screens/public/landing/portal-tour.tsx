"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { PlayIcon, VolumeXIcon } from "lucide-react"

import { SectionLabel, SectionTitle, siteContainer } from "@/lib/ui/useable-components/site-chrome/ui"

/** Phones get the portrait cut: the landscape one would be too small to read there. */
const PHONE = "(max-width: 639px)"
const PORTRAIT = { video: "/video/portal-tour.mp4", poster: "/video/portal-tour.jpg" }
const LANDSCAPE = { video: "/video/portal-tour-wide.mp4", poster: "/video/portal-tour-wide.jpg" }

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
  const [source, setSource] = useState<{ video: string; auto: boolean } | null>(null)
  const [muted, setMuted] = useState(true)

  const start = (auto: boolean) =>
    setSource((s) => s ?? { video: (window.matchMedia(PHONE).matches ? PORTRAIT : LANDSCAPE).video, auto })

  useEffect(() => {
    const box = frame.current
    if (!box) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        const el = video.current
        const ratio = entry?.intersectionRatio ?? 0
        if (ratio >= 0.5) {
          if (!el) {
            if (!prefersNoAutoplay()) start(true)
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

  return (
    <section id="portal" className="scroll-mt-20 pt-14 pb-10 sm:pt-20 sm:pb-14">
      <div className={siteContainer}>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div>
            <SectionLabel>{"// 001 inside the portal"}</SectionLabel>
            <SectionTitle>See the portal at work.</SectionTitle>
          </div>
          <p className="text-muted-foreground max-w-sm text-[15px] leading-relaxed">
            Follow one student from her first class to a job application. Two minutes, with demo data.
          </p>
        </div>

        <div
          ref={frame}
          className="border-border relative mt-10 aspect-4/5 overflow-hidden rounded-xl border bg-[#0d1020] sm:aspect-video"
        >
          {source == null ? (
            <button
              type="button"
              onClick={() => {
                setMuted(false)
                start(false)
              }}
              aria-label="Play the portal video, 2 minutes, with music"
              className="group absolute inset-0 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
            >
              <Image src={PORTRAIT.poster} alt="" fill sizes="100vw" className="object-cover sm:hidden" />
              <Image
                src={LANDSCAPE.poster}
                alt=""
                fill
                sizes="(min-width: 70rem) 66rem, 100vw"
                className="hidden object-cover sm:block"
              />
              <span className="absolute bottom-4 left-4 flex items-center gap-3 rounded-lg bg-(--site-accent-fill) px-5 py-3 text-white transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none sm:bottom-6 sm:left-6">
                <PlayIcon className="size-5 shrink-0 fill-current" aria-hidden />
                <span className="text-sm font-medium">Play the video</span>
              </span>
            </button>
          ) : (
            <>
              <video
                ref={video}
                src={source.video}
                controls
                autoPlay
                muted={muted}
                loop
                playsInline
                aria-label="A tour of the TechOn Skills portal"
                className="absolute inset-0 size-full"
                onLoadedMetadata={(e) => {
                  // The play button that had focus is gone, so hand focus to the video.
                  if (!source.auto) e.currentTarget.focus({ preventScroll: true })
                }}
                onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
              >
                Your browser can&apos;t play this video.
              </video>
              {muted && (
                <button
                  type="button"
                  onClick={() => setMuted(false)}
                  className="absolute right-3 bottom-16 inline-flex min-h-11 items-center gap-2 rounded-md bg-black/75 px-3.5 text-sm font-medium text-white transition-colors hover:bg-black focus-visible:outline-2 focus-visible:outline-white sm:right-6 sm:bottom-20"
                >
                  <VolumeXIcon className="size-4" aria-hidden /> Turn sound on
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  )
}
