"use client"

import { type FormEvent, useCallback, useEffect, useState } from "react"
import { Loader2Icon, ShieldCheckIcon } from "lucide-react"
import toast from "react-hot-toast"

import { getApiDisplayMessage } from "@/lib/helpers"
import { apiService } from "@/lib/services"
import { Button } from "@/lib/ui/useable-components/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/lib/ui/useable-components/card"
import { Input } from "@/lib/ui/useable-components/input"
import { QrCode } from "@/lib/ui/useable-components/qr-code"
import { IUserProfileInfo } from "@/utils/interfaces"

export type TwoFactorSession = { user?: IUserProfileInfo; accessToken?: string; refreshToken?: string; needsPassword?: boolean }

/** Second sign-in step: asks for an authenticator or recovery code. */
export function TwoFactorPrompt({
  challenge,
  onSuccess,
  onCancel,
}: {
  challenge: string
  onSuccess: (session: TwoFactorSession) => void | Promise<void>
  onCancel: () => void
}) {
  const [code, setCode] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setBusy(true)
    setError(null)
    try {
      const res = await apiService.verifyTwoFactor<TwoFactorSession>(challenge, code.trim())
      if (res.success && res.data?.accessToken) {
        await onSuccess(res.data)
        return
      }
      setError(getApiDisplayMessage(res, "That code is not correct."))
      setCode("")
    } catch {
      setError("Unable to check the code right now. Please try again.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label htmlFor="two-factor-code" className="text-sm font-medium">
          Authentication code
        </label>
        <Input
          id="two-factor-code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          inputMode="text"
          autoComplete="one-time-code"
          autoFocus
          required
          maxLength={20}
          placeholder="123456"
          aria-describedby="two-factor-help"
          aria-invalid={!!error}
          className="mt-1.5 font-mono tracking-widest"
        />
        <p id="two-factor-help" className="text-muted-foreground mt-1.5 text-xs">
          Enter the 6-digit code from your authenticator app, or one of your recovery codes.
        </p>
      </div>
      {error && (
        <p role="alert" className="text-destructive text-sm">
          {error}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <Button type="submit" variant="brand-secondary" shape="pill" disabled={busy || !code.trim()}>
          {busy && <Loader2Icon className="size-4 animate-spin" />} Verify
        </Button>
        <Button type="button" variant="ghost" shape="pill" onClick={onCancel}>
          Back
        </Button>
      </div>
    </form>
  )
}

type Status = { available: boolean; enabled: boolean; enabledAt: string | null; recoveryCodesLeft: number }
type Stage = { name: "idle" } | { name: "password" } | { name: "scan"; secret: string; url: string } | { name: "codes"; codes: string[] } | { name: "disable" }

/** Settings card for staff: turn two-factor sign-in on or off. Renders nothing for other roles. */
export function TwoFactorCard() {
  const [status, setStatus] = useState<Status | null>(null)
  const [stage, setStage] = useState<Stage>({ name: "idle" })
  const [value, setValue] = useState("")
  const [busy, setBusy] = useState(false)

  const load = useCallback(async () => {
    const res = await apiService.twoFactorStatus<Status>()
    if (res.success && res.data) setStatus(res.data)
  }, [])

  useEffect(() => {
    let live = true
    apiService.twoFactorStatus<Status>().then((res) => {
      if (live && res.success && res.data) setStatus(res.data)
    })
    return () => {
      live = false
    }
  }, [])

  if (!status?.available) return null

  const go = (next: Stage) => {
    setValue("")
    setStage(next)
  }

  const run = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setBusy(true)
    try {
      if (stage.name === "password") {
        const res = await apiService.startTwoFactorSetup<{ secret: string; otpauthUrl: string }>(value)
        if (res.success && res.data) go({ name: "scan", secret: res.data.secret, url: res.data.otpauthUrl })
        else toast.error(getApiDisplayMessage(res, "Could not start set-up"))
      } else if (stage.name === "scan") {
        const res = await apiService.enableTwoFactor<{ recoveryCodes: string[] }>(value)
        if (res.success && res.data) {
          go({ name: "codes", codes: res.data.recoveryCodes })
          await load()
        } else toast.error(getApiDisplayMessage(res, "That code is not correct"))
      } else if (stage.name === "disable") {
        const res = await apiService.disableTwoFactor(value)
        if (res.success) {
          toast.success("Two-factor sign-in is off")
          go({ name: "idle" })
          await load()
        } else toast.error(getApiDisplayMessage(res, "That code is not correct"))
      }
    } catch {
      toast.error("Something went wrong. Please try again.")
    } finally {
      setBusy(false)
    }
  }

  const field = (id: string, label: string, type: string, help?: string) => (
    <div>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <Input id={id} type={type} value={value} onChange={(e) => setValue(e.target.value)} className="mt-1.5" autoFocus autoComplete="off" />
      {help && <p className="text-muted-foreground mt-1.5 text-xs">{help}</p>}
    </div>
  )

  const actions = (label: string) => (
    <div className="flex flex-wrap gap-2">
      <Button type="submit" variant="brand-secondary" size="sm" disabled={busy}>
        {busy && <Loader2Icon className="size-4 animate-spin" />} {label}
      </Button>
      <Button type="button" variant="ghost" size="sm" onClick={() => go({ name: "idle" })}>
        Cancel
      </Button>
    </div>
  )

  return (
    <Card className="bg-background/70 max-w-xl rounded-3xl backdrop-blur">
      <CardHeader>
        <div className="flex items-center gap-2">
          <ShieldCheckIcon className="size-5 text-(--brand-accent)" aria-hidden />
          <div>
            <CardTitle className="text-base">Two-factor sign-in</CardTitle>
            <CardDescription className="text-xs">
              {status.enabled
                ? `On. ${status.recoveryCodesLeft} recovery ${status.recoveryCodesLeft === 1 ? "code" : "codes"} left.`
                : "Protect your staff account with a code from an authenticator app."}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {stage.name === "idle" && (
          <Button type="button" size="sm" variant={status.enabled ? "outline" : "brand-secondary"} onClick={() => go({ name: status.enabled ? "disable" : "password" })}>
            {status.enabled ? "Turn off" : "Set up"}
          </Button>
        )}
        {stage.name === "password" && (
          <form onSubmit={run} className="space-y-3">
            {field("two-factor-password", "Your password", "password", "If you have no password yet, leave this empty.")}
            {actions("Continue")}
          </form>
        )}
        {stage.name === "scan" && (
          <form onSubmit={run} className="space-y-3">
            <p className="text-sm">Scan this with Google Authenticator, Microsoft Authenticator or a similar app.</p>
            <QrCode value={stage.url} size={168} label="Authenticator set-up code" />
            <p className="text-muted-foreground text-xs">
              Can&apos;t scan it? Enter this key: <span className="text-foreground font-mono break-all select-all">{stage.secret}</span>
            </p>
            {field("two-factor-first-code", "6-digit code from the app", "text")}
            {actions("Turn on")}
          </form>
        )}
        {stage.name === "codes" && (
          <div className="space-y-3">
            <p className="text-sm font-medium">Save these recovery codes somewhere safe. Each works once, and they won&apos;t be shown again.</p>
            <ul className="bg-muted-surface/50 grid grid-cols-2 gap-1 rounded-xl p-3 font-mono text-sm">
              {stage.codes.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => void navigator.clipboard.writeText(stage.codes.join("\n")).then(() => toast.success("Copied"))}
              >
                Copy
              </Button>
              <Button type="button" variant="brand-secondary" size="sm" onClick={() => go({ name: "idle" })}>
                I&apos;ve saved them
              </Button>
            </div>
          </div>
        )}
        {stage.name === "disable" && (
          <form onSubmit={run} className="space-y-3">
            {field("two-factor-disable", "Authentication or recovery code", "text")}
            {actions("Turn off")}
          </form>
        )}
      </CardContent>
    </Card>
  )
}
