"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

import { cn } from "@/lib/helpers"
import { siteContainer } from "@/lib/ui/useable-components/site-chrome/ui"
import { LoginSample } from "./login-sample"

const STEPS = [
  {
    title: "It starts with one short lesson.",
    text: "Classes are live on Google Meet. Today it's login pages. Miss it, and the recording is on your dashboard.",
  },
  {
    title: "Then you build your own.",
    text: "Not a copy of the teacher's. Yours, on the same day. The first version is rough, and that's normal.",
  },
  {
    title: "You send it in.",
    text: "It goes through your dashboard, and now it feels different. Someone is going to look at this.",
  },
  {
    title: "A mentor marks it.",
    text: "You get a mark, and more useful than the mark, you get notes on what to fix next.",
  },
]

function Frame({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <div className="border-border bg-muted-surface flex h-full flex-col rounded-2xl border p-4 sm:p-6">
      <div className="text-muted-foreground text-xs">{caption}</div>
      <div className="flex flex-1 items-center justify-center py-4">
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  )
}

const CODE = [
  ["w-24", "bg-(--site-accent)"],
  ["w-40 ml-4", "bg-muted-foreground/40"],
  ["w-32 ml-4", "bg-muted-foreground/40"],
  ["w-44 ml-8", "bg-emerald-600/60"],
  ["w-28 ml-8", "bg-muted-foreground/40"],
  ["w-36 ml-4", "bg-muted-foreground/40"],
  ["w-20", "bg-(--site-accent)"],
]

/** What the student's project looks like at each step (an example, so it is hidden from screen readers). */
function Scene({ step }: { step: number }) {
  if (step === 0)
    return (
      <Frame caption="Live class, sample">
        <div className="bg-card border-border rounded-xl border p-5 sm:p-7">
          <div className="flex items-center gap-2 text-sm font-medium text-red-700 dark:text-red-400">
            <span className="size-2 rounded-full bg-current" /> Live
          </div>
          <div className="mt-3 text-2xl font-semibold tracking-tight">Login pages people understand</div>
          <ul className="text-muted-foreground mt-4 space-y-2 text-sm">
            <li>Name every field.</li>
            <li>Say what went wrong, in plain words.</li>
            <li>Name the button after what it does.</li>
          </ul>
        </div>
      </Frame>
    )
  if (step === 1)
    return (
      <Frame caption="Your editor, the same day">
        <div className="bg-card border-border space-y-3 rounded-xl border p-5 sm:p-7">
          {CODE.map(([size, color], i) => (
            <div key={i} className={cn("h-2.5 rounded-full", size, color)} />
          ))}
          <div className="text-muted-foreground pt-2 font-mono text-xs">login.tsx, version 1</div>
        </div>
      </Frame>
    )
  if (step === 2)
    return (
      <Frame caption="Sent for marking">
        <LoginSample />
        <div className="bg-card border-border mt-4 flex items-center justify-between rounded-lg border px-4 py-3 text-sm">
          <span className="font-medium">Login page</span>
          <span className="text-amber-800 dark:text-amber-300">Waiting for your mentor</span>
        </div>
      </Frame>
    )
  return (
    <Frame caption="Marked, sample">
      <LoginSample pins />
      <div className="bg-card border-border mt-4 flex items-center justify-between rounded-lg border px-4 py-3 text-sm">
        <span className="font-medium">3 notes to fix</span>
        <span className="font-semibold tabular-nums">61 / 100</span>
      </div>
    </Frame>
  )
}

/** One project from class to mark. On wide screens the picture stays put and changes as the steps scroll past. */
export function ProjectStory() {
  const [step, setStep] = useState(0)
  const items = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    // The step crossing the middle of the screen is the current one.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset.step))
      },
      { rootMargin: "-50% 0px -50% 0px" }
    )
    items.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className={cn(siteContainer, "grid lg:grid-cols-2 lg:gap-16")}>
      <ol className="space-y-16 lg:space-y-0">
        {STEPS.map((s, i) => (
          <li
            key={s.title}
            ref={(el) => {
              items.current[i] = el
            }}
            data-step={i}
            className="lg:flex lg:min-h-[70vh] lg:flex-col lg:justify-center"
          >
            <div className={cn("transition-opacity duration-300 motion-reduce:transition-none", i !== step && "lg:opacity-45")}>
              <h3 className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">{s.title}</h3>
              <p className="text-muted-foreground mt-3 max-w-md text-base leading-relaxed">{s.text}</p>
            </div>
            <div className="mt-6 lg:hidden" aria-hidden>
              <Scene step={i} />
            </div>
          </li>
        ))}
      </ol>
      <div className="hidden lg:block" aria-hidden>
        <div className="sticky top-24 flex h-[calc(100vh-7rem)] max-h-[44rem] items-center">
          <div className="grid h-[36rem] max-h-full w-full">
            {STEPS.map((s, i) => (
              <div
                key={s.title}
                className={cn(
                  "transition-[opacity,transform] duration-500 ease-out [grid-area:1/1] motion-reduce:transition-none",
                  i === step ? "opacity-100" : "pointer-events-none opacity-0",
                  i < step && "-translate-y-4",
                  i > step && "translate-y-4"
                )}
              >
                <Scene step={i} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
