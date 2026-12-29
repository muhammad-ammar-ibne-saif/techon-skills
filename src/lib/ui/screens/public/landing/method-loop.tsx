"use client"

import { useEffect, useRef, useState } from "react"
import { CheckIcon, SendIcon } from "lucide-react"

import { cn } from "@/lib/helpers"
import { SectionLabel, SectionTitle, siteContainer } from "@/lib/ui/useable-components/site-chrome/ui"

const STEPS = [
  { title: "Learn", text: "A short live lesson with one clear outcome.", place: "lg:col-start-1 lg:row-start-1 lg:self-start lg:text-right lg:items-end" },
  { title: "Practice", text: "Build it yourself, the same day.", place: "lg:col-start-3 lg:row-start-1 lg:self-start" },
  { title: "Submit", text: "Send your work through the dashboard.", place: "lg:col-start-3 lg:row-start-2 lg:self-end" },
  { title: "Get marked", text: "A mentor's notes, and a mark that stays on record.", place: "lg:col-start-1 lg:row-start-2 lg:self-end lg:text-right lg:items-end" },
]

/** Three times round with one example project: the lesson, the mentor's note and the mark. */
const LAPS = [
  { lesson: "Forms people can finish", points: ["Name every field", "Ask for less"], note: "Good start. Explain the errors.", mark: 72 },
  { lesson: "Errors that help", points: ["Say what happened", "Say what to do"], note: "Clear now. Make it faster.", mark: 84 },
  { lesson: "Fast on any phone", points: ["Load less", "Show progress"], note: "Ready for real users.", mark: 95 },
]

/** The track: a rounded rectangle that starts at the middle of its top left corner. */
const TRACK = "M46.4 46.4A90 90 0 0 1 110 20H450A90 90 0 0 1 540 110V290A90 90 0 0 1 450 380H110A90 90 0 0 1 20 290V110A90 90 0 0 1 46.4 46.4Z"
/** The four corners, and how far along the track each one is (in percent). */
const STOPS = [
  { x: 46.4, y: 46.4, at: 0 },
  { x: 513.6, y: 46.4, at: 29.98 },
  { x: 513.6, y: 353.6, at: 50 },
  { x: 46.4, y: 353.6, at: 79.98 },
]
const EASE = "1000ms cubic-bezier(0.65, 0, 0.35, 1)"
const STEP_MS = 2600
/** A step the visitor chose stays longer, so it can be read. */
const CHOSEN_MS = 6000

/** What the project looks like at each step. */
function Stage({ step, lap }: { step: number; lap: (typeof LAPS)[number] }) {
  if (step === 0)
    return (
      <>
        <div className="text-muted-foreground text-xs sm:text-sm">Today&apos;s lesson</div>
        <div className="mt-1 text-lg leading-tight font-semibold tracking-tight sm:text-2xl">{lap.lesson}</div>
        <ul className="mt-3 space-y-1.5 text-sm sm:text-base">
          {lap.points.map((p) => (
            <li key={p} className="flex items-center gap-2">
              <CheckIcon className="size-4 shrink-0 text-(--site-accent)" /> {p}
            </li>
          ))}
        </ul>
      </>
    )
  if (step === 1)
    return (
      <>
        <div className="text-muted-foreground text-xs sm:text-sm">You&apos;re building</div>
        <div className="mt-3 space-y-2.5">
          {["w-1/2 bg-foreground", "w-full bg-muted-foreground/30", "w-4/5 bg-muted-foreground/30"].map((c, i) => (
            <div key={c} className={cn("loop-build h-2.5 origin-left rounded-full", c)} style={{ animationDelay: `${300 + i * 220}ms` }} />
          ))}
          <div className="loop-build h-9 w-2/5 origin-left rounded-md bg-(--site-accent-fill)" style={{ animationDelay: "960ms" }} />
        </div>
      </>
    )
  if (step === 2)
    return (
      <div className="flex flex-col items-center py-2 text-center">
        <span className="loop-send flex size-12 items-center justify-center rounded-full bg-(--site-accent-fill) text-white sm:size-14">
          <SendIcon className="size-5 sm:size-6" />
        </span>
        <div className="mt-3 text-lg font-semibold tracking-tight sm:text-2xl">Sent for marking</div>
        <div className="text-muted-foreground mt-0.5 text-sm">Your mentor has it</div>
      </div>
    )
  return (
    <>
      <div className="text-muted-foreground text-xs sm:text-sm">Example mark</div>
      <div className="text-5xl font-semibold tracking-tight tabular-nums sm:text-6xl">{lap.mark}</div>
      <div className="mt-2 rounded-md bg-[#fff0cf] px-3 py-2 text-sm font-medium text-[#0d1b2a]">{lap.note}</div>
    </>
  )
}

/** The teaching loop, drawn as a loop: one project goes round, and comes back with a better mark each time. */
export function MethodSection() {
  const box = useRef<HTMLDivElement>(null)
  // Counts every step ever taken, so the project always moves forward round the track.
  const [count, setCount] = useState(0)
  const [inView, setInView] = useState(false)
  const [chosen, setChosen] = useState(false)

  useEffect(() => {
    const el = box.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.35 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Runs by itself while it is on screen.
  useEffect(() => {
    if (!inView) return
    const t = window.setTimeout(
      () => {
        setChosen(false)
        setCount((c) => c + 1)
      },
      chosen ? CHOSEN_MS : STEP_MS
    )
    return () => window.clearTimeout(t)
  }, [inView, count, chosen])

  const step = count % 4
  const round = Math.floor(count / 4)
  const lapIndex = round % LAPS.length
  const lap = LAPS[lapIndex]!
  const distance = round * 100 + STOPS[step]!.at
  // The bright part of the track covers the way from the previous stop.
  const trail = step === 0 ? 100 - STOPS[3]!.at : STOPS[step]!.at - STOPS[step - 1]!.at

  /** Goes forward to a step. The loop carries on from there. */
  const goTo = (i: number) => {
    setChosen(true)
    setCount((c) => c + ((i - (c % 4) + 4) % 4))
  }

  return (
    <section id="method" className="scroll-mt-20 py-10 sm:py-14">
      <div className={siteContainer}>
        <SectionLabel>{"// 004 method"}</SectionLabel>
        <SectionTitle>One loop in every lesson.</SectionTitle>
        <p className="text-muted-foreground mt-4 max-w-md text-[15px] leading-relaxed">
          The same four steps, again and again. Each time round, the work gets better.
        </p>

        <div ref={box} className="mt-10 grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-[1fr_35rem_1fr] lg:grid-rows-2 lg:gap-x-6">
          <div className="relative col-span-2 aspect-[56/40] w-full max-w-[35rem] justify-self-center lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1" aria-hidden>
            <svg viewBox="0 0 560 400" className="absolute inset-0 size-full overflow-visible">
              <path d={TRACK} fill="none" stroke="var(--border)" strokeWidth={14} />
              <path
                d={TRACK}
                fill="none"
                stroke="var(--site-accent-fill)"
                strokeWidth={14}
                strokeLinecap="round"
                pathLength={100}
                // A zero-length start keeps the round cap hidden before the first step.
                strokeDasharray={count === 0 ? "0 100" : `${trail} ${100 - trail}`}
                strokeDashoffset={-(distance - (count === 0 ? 0 : trail))}
                className="motion-reduce:transition-none!"
                style={{ transition: `stroke-dashoffset ${EASE}, stroke-dasharray ${EASE}`, opacity: count === 0 ? 0 : 1 }}
              />
              {STOPS.map((s, i) => (
                <g key={i}>
                  <circle cx={s.x} cy={s.y} r={19} fill="var(--background)" stroke={i === step ? "var(--site-accent-fill)" : "var(--border)"} strokeWidth={3} />
                  <text x={s.x} y={s.y + 6} textAnchor="middle" fontSize={17} fontWeight={600} fill="currentColor">
                    {i + 1}
                  </text>
                </g>
              ))}
              {/* The project itself. */}
              <g
                className="motion-reduce:transition-none!"
                style={{ offsetPath: `path("${TRACK}")`, offsetRotate: "0deg", offsetDistance: `${distance}%`, transition: `offset-distance ${EASE}` }}
              >
                <circle r={25} fill="#ffb01f" stroke="var(--background)" strokeWidth={5} />
                <path d="M-7-10h9l6 6v14H-7z" fill="#0d1b2a" />
                <path d="M-3 0h7M-3 4h7" stroke="#ffb01f" strokeWidth={1.8} />
              </g>
            </svg>
            <div className="absolute inset-[17%] flex items-center justify-center">
              <div key={count} className="loop-stage w-full max-w-[17rem]">
                <Stage step={step} lap={lap} />
              </div>
            </div>
          </div>

          {STEPS.map((s, i) => (
            <button
              key={s.title}
              type="button"
              onClick={() => goTo(i)}
              aria-pressed={i === step}
              className={cn(
                "flex flex-col items-start rounded-lg p-3 text-left transition-opacity duration-300 lg:p-2",
                s.place,
                i === step ? "opacity-100" : "opacity-65 hover:opacity-100"
              )}
            >
              <span className={cn("text-xl font-semibold tracking-tight transition-colors duration-300 sm:text-2xl", i === step && "text-(--site-accent)")}>
                <span className="lg:hidden">{i + 1}. </span>
                {s.title}
              </span>
              <span className="mt-1 max-w-56 text-sm leading-relaxed">{s.text}</span>
            </button>
          ))}
        </div>

        <div className="mt-6 flex justify-center">
          <ol className="flex items-center gap-3" aria-label="Example marks, one per time round">
            {LAPS.map((l, i) => {
              const earned = i < lapIndex || (i === lapIndex && step === 3)
              return (
                <li key={l.mark} className="flex items-center gap-3">
                  {i > 0 && <span className="border-border w-6 border-t-2" aria-hidden />}
                  <span
                    className={cn(
                      "flex size-11 items-center justify-center rounded-full border-2 text-sm font-semibold tabular-nums transition-colors duration-300",
                      earned ? "border-transparent bg-(--site-accent-fill) text-white" : "border-border text-muted-foreground"
                    )}
                  >
                    {l.mark}
                  </span>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
