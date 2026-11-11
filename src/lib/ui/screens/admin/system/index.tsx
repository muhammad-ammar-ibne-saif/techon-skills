"use client"

import { type FormEvent, useState } from "react"
import { useMutation, useQuery } from "@apollo/client/react"
import toast from "react-hot-toast"
import { Loader2Icon, PencilIcon, RefreshCwIcon, Trash2Icon } from "lucide-react"

import {
  CREATE_CHANGELOG_ENTRY,
  DELETE_CHANGELOG_ENTRY,
  GET_ADMIN_CHANGELOG,
  GET_ADMIN_STATUS_BANNER,
  GET_STATUS_BANNER,
  GET_SYSTEM_HEALTH,
  SET_STATUS_BANNER,
  UPDATE_CHANGELOG_ENTRY,
} from "@/lib/graphql"
import { cn, formatDate, getGraphQLErrorMessage } from "@/lib/helpers"
import { Button } from "@/lib/ui/useable-components/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/lib/ui/useable-components/card"
import { Input } from "@/lib/ui/useable-components/input"
import { Textarea } from "@/lib/ui/useable-components/textarea"

const selectCls = "border-input bg-background mt-1.5 h-9 w-full rounded-md border px-3 text-sm"
const labelCls = "text-sm font-medium"

type Check = { status: string; since: string | null }
type Health = { database: Check; website: Check; lastCheckedAt: string | null; errorsLastHour: number; email: boolean; whatsapp: boolean; sentry: boolean }

const STATUS_TEXT: Record<string, { label: string; cls: string }> = {
  up: { label: "Up", cls: "text-emerald-700 dark:text-emerald-400" },
  down: { label: "Down", cls: "text-red-700 dark:text-red-400" },
  unknown: { label: "Checking", cls: "text-muted-foreground" },
  skipped: { label: "Production only", cls: "text-muted-foreground" },
}

function HealthCard() {
  const { data, refetch, loading } = useQuery<{ systemHealth: Health }>(GET_SYSTEM_HEALTH, { pollInterval: 60_000, fetchPolicy: "cache-and-network" })
  const h = data?.systemHealth
  const row = (label: string, c?: Check) => {
    const s = STATUS_TEXT[c?.status ?? "unknown"]
    return (
      <div className="flex items-center justify-between gap-3 py-2 text-sm">
        <dt>{label}</dt>
        <dd className={cn("font-medium", s.cls)}>
          {s.label}
          {c?.since && c.status === "down" ? ` since ${new Date(c.since).toLocaleTimeString()}` : ""}
        </dd>
      </div>
    )
  }
  const channel = (label: string, on?: boolean) => (
    <div className="flex items-center justify-between gap-3 py-2 text-sm">
      <dt>{label}</dt>
      <dd className={cn("font-medium", on ? "text-emerald-700 dark:text-emerald-400" : "text-muted-foreground")}>{on ? "On" : "Not set up"}</dd>
    </div>
  )
  return (
    <Card className="rounded-3xl">
      <CardHeader className="flex flex-row items-start justify-between gap-3">
        <div>
          <CardTitle className="text-base">System health</CardTitle>
          <CardDescription className="text-xs">
            Checked every minute. Admins are alerted after three failed checks in a row, and when it recovers.
          </CardDescription>
        </div>
        <Button type="button" variant="ghost" size="icon" aria-label="Refresh system health" onClick={() => void refetch()} disabled={loading}>
          <RefreshCwIcon className={cn("size-4", loading && "animate-spin")} aria-hidden />
        </Button>
      </CardHeader>
      <CardContent>
        <dl className="divide-y">
          {row("Database", h?.database)}
          {row("Website", h?.website)}
          <div className="flex items-center justify-between gap-3 py-2 text-sm">
            <dt>Unexpected errors, last hour</dt>
            <dd className="font-medium">{h?.errorsLastHour ?? 0}</dd>
          </div>
          {channel("Email alerts", h?.email)}
          {channel("WhatsApp alerts", h?.whatsapp)}
          {channel("Sentry error reports", h?.sentry)}
        </dl>
      </CardContent>
    </Card>
  )
}

type Banner = { active: boolean; level: string; message: string; linkLabel: string; linkUrl: string; endsAt: string | null }

/** datetime-local works in the browser's own time; the API stores UTC. */
const toLocalInput = (iso: string | null) => {
  if (!iso) return ""
  const d = new Date(iso)
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16)
}

function BannerForm({ initial }: { initial: Banner }) {
  const [form, setForm] = useState({ ...initial, endsAt: toLocalInput(initial.endsAt) })
  const [save, { loading }] = useMutation(SET_STATUS_BANNER, { refetchQueries: [{ query: GET_ADMIN_STATUS_BANNER }, { query: GET_STATUS_BANNER }] })

  const submit = async (e: FormEvent<HTMLFormElement>, active: boolean) => {
    e.preventDefault()
    try {
      await save({
        variables: {
          input: {
            active,
            level: form.level,
            message: form.message,
            linkLabel: form.linkLabel,
            linkUrl: form.linkUrl,
            endsAt: form.endsAt ? new Date(form.endsAt).toISOString() : null,
          },
        },
      })
      setForm((f) => ({ ...f, active }))
      toast.success(active ? "Banner is live" : "Banner turned off")
    } catch (err) {
      toast.error(getGraphQLErrorMessage(err, "Could not save the banner"))
    }
  }

  return (
    <form onSubmit={(e) => void submit(e, true)} className="space-y-3">
      <div>
        <label htmlFor="banner-message" className={labelCls}>
          Message
        </label>
        <Textarea id="banner-message" rows={2} maxLength={300} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-1.5" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="banner-level" className={labelCls}>
            Type
          </label>
          <select id="banner-level" className={selectCls} value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })}>
            <option value="INFO">Information (can be dismissed)</option>
            <option value="WARNING">Maintenance or warning</option>
            <option value="OUTAGE">Outage</option>
          </select>
        </div>
        <div>
          <label htmlFor="banner-ends" className={labelCls}>
            Hide automatically at (optional)
          </label>
          <Input id="banner-ends" type="datetime-local" value={form.endsAt} onChange={(e) => setForm({ ...form, endsAt: e.target.value })} className="mt-1.5" />
        </div>
        <div>
          <label htmlFor="banner-link-label" className={labelCls}>
            Link text (optional)
          </label>
          <Input id="banner-link-label" maxLength={40} value={form.linkLabel} onChange={(e) => setForm({ ...form, linkLabel: e.target.value })} className="mt-1.5" />
        </div>
        <div>
          <label htmlFor="banner-link" className={labelCls}>
            Link (optional)
          </label>
          <Input id="banner-link" placeholder="/contact" value={form.linkUrl} onChange={(e) => setForm({ ...form, linkUrl: e.target.value })} className="mt-1.5" />
        </div>
      </div>
      <p className="text-muted-foreground text-xs" role="status">
        {form.active ? "The banner is on." : "The banner is off."}
      </p>
      <div className="flex flex-wrap gap-2">
        <Button type="submit" size="sm" variant="brand-secondary" disabled={loading}>
          {loading && <Loader2Icon className="size-4 animate-spin" />} {form.active ? "Update banner" : "Publish banner"}
        </Button>
        {form.active && (
          <Button type="button" size="sm" variant="outline" disabled={loading} onClick={(e) => void submit(e as unknown as FormEvent<HTMLFormElement>, false)}>
            Turn off
          </Button>
        )}
      </div>
    </form>
  )
}

function BannerCard() {
  const { data } = useQuery<{ adminStatusBanner: Banner }>(GET_ADMIN_STATUS_BANNER, { fetchPolicy: "network-only" })
  return (
    <Card className="rounded-3xl">
      <CardHeader>
        <CardTitle className="text-base">Status banner</CardTitle>
        <CardDescription className="text-xs">Shown at the top of every page, on the public site and in the portal.</CardDescription>
      </CardHeader>
      <CardContent>{data?.adminStatusBanner ? <BannerForm initial={data.adminStatusBanner} /> : <Loader2Icon className="size-5 animate-spin" aria-label="Loading" />}</CardContent>
    </Card>
  )
}

type Entry = { id: string; title: string; body: string; category: string; audience: string; isPublished: boolean; publishedAt: string | null }
const EMPTY = { title: "", body: "", category: "NEW", audience: "ALL", isPublished: true }

function ChangelogCard() {
  const { data, refetch } = useQuery<{ adminChangelog: Entry[] }>(GET_ADMIN_CHANGELOG, { fetchPolicy: "cache-and-network" })
  const [create, { loading: creating }] = useMutation(CREATE_CHANGELOG_ENTRY)
  const [update, { loading: updating }] = useMutation(UPDATE_CHANGELOG_ENTRY)
  const [remove] = useMutation(DELETE_CHANGELOG_ENTRY)
  const [form, setForm] = useState(EMPTY)
  const [editId, setEditId] = useState<string | null>(null)

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    try {
      if (editId) await update({ variables: { id: editId, input: form } })
      else await create({ variables: { input: form } })
      toast.success("Saved")
      setForm(EMPTY)
      setEditId(null)
      await refetch()
    } catch (err) {
      toast.error(getGraphQLErrorMessage(err, "Could not save"))
    }
  }

  return (
    <Card className="rounded-3xl lg:col-span-2">
      <CardHeader>
        <CardTitle className="text-base">What&apos;s new</CardTitle>
        <CardDescription className="text-xs">Updates shown behind the sparkle button in the portal, to the audience you choose.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6 lg:grid-cols-2">
        <form onSubmit={submit} className="space-y-3">
          <div>
            <label htmlFor="log-title" className={labelCls}>
              Title
            </label>
            <Input id="log-title" maxLength={120} required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="mt-1.5" />
          </div>
          <div>
            <label htmlFor="log-body" className={labelCls}>
              Details (optional)
            </label>
            <Textarea id="log-body" rows={3} maxLength={1000} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} className="mt-1.5" />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="log-category" className={labelCls}>
                Type
              </label>
              <select id="log-category" className={selectCls} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                <option value="NEW">New</option>
                <option value="IMPROVED">Improved</option>
                <option value="FIXED">Fixed</option>
              </select>
            </div>
            <div>
              <label htmlFor="log-audience" className={labelCls}>
                Who sees it
              </label>
              <select id="log-audience" className={selectCls} value={form.audience} onChange={(e) => setForm({ ...form, audience: e.target.value })}>
                <option value="ALL">Everyone</option>
                <option value="STUDENT">Students</option>
                <option value="STAFF">Staff</option>
                <option value="EMPLOYER">Employers</option>
              </select>
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} /> Published
          </label>
          <div className="flex gap-2">
            <Button type="submit" size="sm" variant="brand-secondary" disabled={creating || updating}>
              {editId ? "Save changes" : "Add update"}
            </Button>
            {editId && (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => {
                  setEditId(null)
                  setForm(EMPTY)
                }}
              >
                Cancel
              </Button>
            )}
          </div>
        </form>
        <ul className="max-h-96 space-y-2 overflow-y-auto">
          {(data?.adminChangelog ?? []).map((e) => (
            <li key={e.id} className="flex items-start justify-between gap-2 rounded-xl border p-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{e.title}</p>
                <p className="text-muted-foreground text-xs">
                  {e.category} · {e.audience} · {e.isPublished && e.publishedAt ? formatDate(e.publishedAt) : "Draft"}
                </p>
              </div>
              <div className="flex shrink-0">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={`Edit ${e.title}`}
                  onClick={() => {
                    setEditId(e.id)
                    setForm({ title: e.title, body: e.body, category: e.category, audience: e.audience, isPublished: e.isPublished })
                  }}
                >
                  <PencilIcon className="size-4" aria-hidden />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={`Delete ${e.title}`}
                  onClick={() => void remove({ variables: { id: e.id } }).then(() => refetch())}
                >
                  <Trash2Icon className="size-4" aria-hidden />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

export const AdminSystemScreen = () => (
  <div className="w-full py-10">
    <div className="mb-8">
      <h1 className="text-3xl font-semibold tracking-tight">System</h1>
      <p className="text-muted-foreground mt-2">Site health, the status banner and portal updates.</p>
    </div>
    <div className="grid gap-6 lg:grid-cols-2">
      <BannerCard />
      <HealthCard />
      <ChangelogCard />
    </div>
  </div>
)
