"use client"

import { useState } from "react"
import { RotateCcwIcon } from "lucide-react"

import { cn } from "@/lib/helpers"
import { siteContainer } from "@/lib/ui/useable-components/site-chrome/ui"
import { LoginSample, type SampleFix, type SamplePart } from "./login-sample"

const NOTES: Record<SampleFix, { title: string; text: string }> = {
  label: { title: "Name the field", text: "Enter what? Say it’s the email, and keep the name visible while people type." },
  error: { title: "Explain the error", text: "Nobody can act on “Error 401”. Say what happened and what to do next." },
  button: { title: "Name the action", text: "“Submit” could mean anything. “Log in” is what will happen." },
}

/** Sample marks after 0, 1, 2 and 3 fixes. */
const MARKS = [61, 72, 84, 95]

/** The visitor plays mentor: tap a mistake on the sample page, it gets fixed and the mark goes up. */
export function MarkIt() {
  const [found, setFound] = useState<SampleFix[]>([])
  const [message, setMessage] = useState("Three things here would confuse a visitor. Tap one.")
  const mark = MARKS[found.length]!
  const done = found.length === 3

  const pick = (part: SamplePart) => {
    if (part === "password") return setMessage("That one is clear. Good marking means leaving good work alone.")
    if (found.includes(part)) return
    const next = [...found, part]
    setFound(next)
    const left = 3 - next.length
    setMessage(left ? `Good catch. ${left} more to find.` : "That’s all three. You just did what our mentors do.")
  }

  const hint = () => {
    const next = (["button", "error", "label"] as const).find((f) => !found.includes(f))
    if (next === "button") setMessage("Hint: read the button. Do you know what it will do?")
    if (next === "error") setMessage("Hint: imagine seeing that red text. What would you do next?")
    if (next === "label") setMessage("Hint: look at the first box. What should go in it?")
  }

  return (
    <div className={cn(siteContainer, "grid gap-x-20 gap-y-8 lg:grid-cols-[1fr_26rem] lg:grid-rows-[auto_1fr]")}>
      <div>
        <h2 id="mark-title" className="max-w-xl text-4xl font-semibold tracking-[-0.03em] text-balance sm:text-5xl sm:leading-[1.05]">
          Now you&apos;re the mentor.
        </h2>
        <p role="status" className="mt-5 min-h-14 max-w-md text-lg leading-relaxed">
          {message}
        </p>

        <div className="mt-8 max-w-md">
          <div className="flex items-baseline justify-between">
            <span className="text-sm">Sample mark</span>
            <span className="text-5xl font-semibold tracking-tight tabular-nums">
              {mark}
              <span className="text-xl font-normal opacity-80"> / 100</span>
            </span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/25">
            <div
              className="h-full origin-left rounded-full bg-[#ffb01f] transition-transform duration-500 ease-out motion-reduce:transition-none"
              style={{ transform: `scaleX(${mark / 100})` }}
            />
          </div>
        </div>
      </div>

      <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-2">
        <LoginSample fixed={found} onPick={pick} />
        <div className="mt-4 flex min-h-11 items-center">
          {done ? (
            <button
              type="button"
              onClick={() => {
                setFound([])
                setMessage("Three things here would confuse a visitor. Tap one.")
              }}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <RotateCcwIcon className="size-4" aria-hidden /> Mark it again
            </button>
          ) : (
            <button
              type="button"
              onClick={hint}
              className="inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Give me a hint
            </button>
          )}
        </div>
      </div>

      {/* After the page in the markup, so on phones a new note never pushes the page away from your thumb. */}
      <ul className="max-w-md lg:min-h-72" aria-label="Your notes to the student">
        {found.map((f) => (
          <li key={f} className="border-t border-white/30 py-3">
            <div className="font-semibold">{NOTES[f].title}</div>
            <p className="mt-0.5 text-sm leading-relaxed">{NOTES[f].text}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
