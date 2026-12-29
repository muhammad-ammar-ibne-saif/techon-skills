import { cn } from "@/lib/helpers"

/** The three things wrong with the sample login page. */
export type SampleFix = "label" | "error" | "button"
export type SamplePart = SampleFix | "password"

const PIN: Record<SampleFix, number> = { label: 1, error: 2, button: 3 }

/**
 * A small login page made by an imaginary student. It is always drawn on white paper, in both themes.
 * With `onPick`, its parts can be tapped (the marking exercise); without it, it is only a picture.
 */
export function LoginSample({
  fixed = [],
  pins = false,
  onPick,
  className,
}: {
  fixed?: SampleFix[]
  pins?: boolean
  onPick?: (part: SamplePart) => void
  className?: string
}) {
  const ok = (f: SampleFix) => fixed.includes(f)

  const part = (id: SamplePart, name: string, children: React.ReactNode) => {
    const isFix = id !== "password"
    const done = isFix && ok(id)
    const body = (
      <>
        {children}
        {isFix && (pins || done) && (
          <span
            aria-hidden
            className={cn(
              "absolute -top-2.5 -right-2.5 flex size-6 items-center justify-center rounded-full text-[11px] font-semibold text-white",
              done ? "bg-emerald-600" : "bg-[#c2410c]"
            )}
          >
            {done ? "✓" : PIN[id]}
          </span>
        )}
      </>
    )
    const box = "relative block w-full rounded-lg p-2 text-left"
    if (!onPick) return <div className={box}>{body}</div>
    return (
      <button
        type="button"
        onClick={() => onPick(id)}
        disabled={done}
        aria-label={done ? `${name}: fixed` : `Check the ${name}`}
        className={cn(
          box,
          "outline-offset-2 transition-[background-color,box-shadow] duration-150 focus-visible:outline-2 focus-visible:outline-[#4b48f2]",
          done ? "cursor-default" : "hover:bg-[#fff4d6] hover:shadow-[inset_0_0_0_2px_#ffb01f]"
        )}
      >
        {body}
      </button>
    )
  }

  const field = "mt-1 block rounded-md border border-[#b9c6d4] bg-white px-3 py-2 text-sm"

  return (
    <div className={cn("w-full rounded-xl bg-white p-5 text-[#0d1b2a] shadow-[0_24px_60px_-28px_rgba(15,15,40,0.5)] sm:p-7", className)}>
      <div className="px-2 text-xl font-semibold tracking-tight">Welcome back</div>
      <div className="mt-3 space-y-1">
        {part(
          "label",
          "first field",
          <>
            {ok("label") && <span className="block text-sm font-medium">Email</span>}
            <span className={cn(field, "text-[#5a6b7d]")}>{ok("label") ? "you@example.com" : "Enter text"}</span>
          </>
        )}
        {part(
          "password",
          "password field",
          <>
            <span className="block text-sm font-medium">Password</span>
            <span className={field}>••••••••</span>
          </>
        )}
        {part(
          "error",
          "error message",
          <span className="block text-sm text-[#b42318]">
            {ok("error") ? "That password doesn’t match this email. Try again or reset it." : "Error 401"}
          </span>
        )}
        {part(
          "button",
          "button",
          <span className="block rounded-md bg-[#0d1b2a] px-4 py-2.5 text-center text-sm font-medium text-white">
            {ok("button") ? "Log in" : "Submit"}
          </span>
        )}
      </div>
    </div>
  )
}
