"use client"

import { type FormEvent, useState } from "react"
import { useMutation, useQuery } from "@apollo/client/react"
import toast from "react-hot-toast"
import { Loader2Icon, PencilIcon, StarIcon, Trash2Icon } from "lucide-react"

import {
  CREATE_SUCCESS_STORY,
  DELETE_SUCCESS_STORY,
  GET_ADMIN_COURSE_REVIEWS,
  GET_ADMIN_SUCCESS_STORIES,
  GET_COURSES,
  MODERATE_COURSE_REVIEW,
  UPDATE_SUCCESS_STORY,
} from "@/lib/graphql"
import { cn, formatDate, getGraphQLErrorMessage } from "@/lib/helpers"
import { Button } from "@/lib/ui/useable-components/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/lib/ui/useable-components/card"
import { Input } from "@/lib/ui/useable-components/input"
import { Textarea } from "@/lib/ui/useable-components/textarea"

type Review = { id: string; rating: number; comment: string; status: string; studentName: string; studentEmail: string; courseTitle: string; updatedAt: string }

const FILTERS = [
  { value: "PENDING", label: "Waiting" },
  { value: "APPROVED", label: "Approved" },
  { value: "REJECTED", label: "Rejected" },
]

function ReviewsCard() {
  const [status, setStatus] = useState("PENDING")
  const { data, refetch, loading } = useQuery<{ adminCourseReviews: Review[] }>(GET_ADMIN_COURSE_REVIEWS, { variables: { status }, fetchPolicy: "cache-and-network" })
  const [moderate] = useMutation(MODERATE_COURSE_REVIEW)
  const rows = data?.adminCourseReviews ?? []

  const act = async (id: string, next: string) => {
    try {
      await moderate({ variables: { id, status: next } })
      toast.success(next === "APPROVED" ? "Review published" : "Review hidden")
      await refetch()
    } catch (err) {
      toast.error(getGraphQLErrorMessage(err, "Could not update the review"))
    }
  }

  return (
    <Card className="rounded-3xl">
      <CardHeader>
        <CardTitle className="text-base">Course reviews</CardTitle>
        <CardDescription className="text-xs">Approved reviews appear on the course page with the student&apos;s first name and last initial.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex gap-2" role="group" aria-label="Filter reviews">
          {FILTERS.map((f) => (
            <Button key={f.value} type="button" size="sm" variant={status === f.value ? "brand-secondary" : "outline"} aria-pressed={status === f.value} onClick={() => setStatus(f.value)}>
              {f.label}
            </Button>
          ))}
        </div>
        {loading && !rows.length && <Loader2Icon className="size-5 animate-spin" aria-label="Loading" />}
        {!loading && !rows.length && <p className="text-muted-foreground text-sm">No reviews here.</p>}
        <ul className="space-y-3">
          {rows.map((r) => (
            <li key={r.id} className="rounded-xl border p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-medium">
                  {r.studentName} <span className="text-muted-foreground font-normal">· {r.courseTitle}</span>
                </p>
                <span className="flex items-center gap-1 text-sm" aria-label={`${r.rating} out of 5 stars`}>
                  <StarIcon className="size-4 fill-[#FFB020] text-[#FFB020]" aria-hidden /> {r.rating}/5
                </span>
              </div>
              <p className="mt-2 text-sm whitespace-pre-line">{r.comment}</p>
              <p className="text-muted-foreground mt-1 text-xs">
                {r.studentEmail} · {formatDate(r.updatedAt)}
              </p>
              <div className="mt-2 flex gap-2">
                {r.status !== "APPROVED" && (
                  <Button type="button" size="sm" variant="brand-secondary" onClick={() => void act(r.id, "APPROVED")}>
                    Approve
                  </Button>
                )}
                {r.status !== "REJECTED" && (
                  <Button type="button" size="sm" variant="outline" onClick={() => void act(r.id, "REJECTED")}>
                    Reject
                  </Button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

type Story = {
  id: string
  fullName: string
  role: string
  company: string
  courseId: string | null
  courseTitle: string | null
  quote: string
  photoUrl: string
  linkedinUrl: string
  consentGiven: boolean
  isPublished: boolean
  isFeatured: boolean
}

const EMPTY = { fullName: "", role: "", company: "", courseId: "", quote: "", photoUrl: "", linkedinUrl: "", consentGiven: false, isPublished: false, isFeatured: false }

function StoriesCard() {
  const { data, refetch } = useQuery<{ adminSuccessStories: Story[] }>(GET_ADMIN_SUCCESS_STORIES, { fetchPolicy: "cache-and-network" })
  const { data: courses } = useQuery<{ getCourses: { id: string; title: string }[] }>(GET_COURSES)
  const [create, { loading: creating }] = useMutation(CREATE_SUCCESS_STORY)
  const [update, { loading: updating }] = useMutation(UPDATE_SUCCESS_STORY)
  const [remove] = useMutation(DELETE_SUCCESS_STORY)
  const [form, setForm] = useState(EMPTY)
  const [editId, setEditId] = useState<string | null>(null)

  const text = (key: "fullName" | "role" | "company" | "photoUrl" | "linkedinUrl", label: string, required = false, max?: number, placeholder?: string) => (
    <div>
      <label htmlFor={`story-${key}`} className="text-sm font-medium">
        {label}
      </label>
      <Input id={`story-${key}`} required={required} maxLength={max} placeholder={placeholder} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className="mt-1.5" />
    </div>
  )

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const input = { ...form, courseId: form.courseId || null }
    try {
      if (editId) await update({ variables: { id: editId, input } })
      else await create({ variables: { input } })
      toast.success("Saved")
      setForm(EMPTY)
      setEditId(null)
      await refetch()
    } catch (err) {
      toast.error(getGraphQLErrorMessage(err, "Could not save the story"))
    }
  }

  const check = (key: "consentGiven" | "isPublished" | "isFeatured", label: string) => (
    <label className="flex items-start gap-2 text-sm">
      <input type="checkbox" className="mt-0.5" checked={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.checked })} /> {label}
    </label>
  )

  return (
    <Card className="rounded-3xl">
      <CardHeader>
        <CardTitle className="text-base">Success stories</CardTitle>
        <CardDescription className="text-xs">Shown on the public Success stories page and on the matching course page.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={submit} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            {text("fullName", "Graduate's name", true, 80)}
            {text("role", "Role", true, 80, "Frontend Developer")}
            {text("company", "Company (optional)", false, 80)}
            <div>
              <label htmlFor="story-course" className="text-sm font-medium">
                Course (optional)
              </label>
              <select id="story-course" className="border-input bg-background mt-1.5 h-9 w-full rounded-md border px-3 text-sm" value={form.courseId} onChange={(e) => setForm({ ...form, courseId: e.target.value })}>
                <option value="">None</option>
                {(courses?.getCourses ?? []).map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>
            {text("photoUrl", "Photo link (optional)", false, undefined, "https://")}
            {text("linkedinUrl", "LinkedIn link (optional)", false, undefined, "https://")}
          </div>
          <div>
            <label htmlFor="story-quote" className="text-sm font-medium">
              Their words
            </label>
            <Textarea id="story-quote" required rows={3} maxLength={700} value={form.quote} onChange={(e) => setForm({ ...form, quote: e.target.value })} className="mt-1.5" />
          </div>
          {check("consentGiven", "The graduate agreed to their name, role and words being public")}
          {check("isPublished", "Published")}
          {check("isFeatured", "Show first")}
          <div className="flex gap-2">
            <Button type="submit" size="sm" variant="brand-secondary" disabled={creating || updating}>
              {editId ? "Save changes" : "Add story"}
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
        <ul className="space-y-2">
          {(data?.adminSuccessStories ?? []).map((s) => (
            <li key={s.id} className="flex items-start justify-between gap-2 rounded-xl border p-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{s.fullName}</p>
                <p className="text-muted-foreground truncate text-xs">
                  {s.role}
                  {s.company ? ` at ${s.company}` : ""} · <span className={cn(s.isPublished && "text-emerald-700 dark:text-emerald-400")}>{s.isPublished ? "Published" : "Draft"}</span>
                </p>
              </div>
              <div className="flex shrink-0">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={`Edit ${s.fullName}`}
                  onClick={() => {
                    setEditId(s.id)
                    setForm({
                      fullName: s.fullName,
                      role: s.role,
                      company: s.company,
                      courseId: s.courseId ?? "",
                      quote: s.quote,
                      photoUrl: s.photoUrl,
                      linkedinUrl: s.linkedinUrl,
                      consentGiven: s.consentGiven,
                      isPublished: s.isPublished,
                      isFeatured: s.isFeatured,
                    })
                  }}
                >
                  <PencilIcon className="size-4" aria-hidden />
                </Button>
                <Button type="button" variant="ghost" size="icon" aria-label={`Delete ${s.fullName}`} onClick={() => void remove({ variables: { id: s.id } }).then(() => refetch())}>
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

export const AdminTestimonialsScreen = () => (
  <div className="w-full py-10">
    <div className="mb-8">
      <h1 className="text-3xl font-semibold tracking-tight">Reviews &amp; stories</h1>
      <p className="text-muted-foreground mt-2">Approve student reviews and publish graduate success stories.</p>
    </div>
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <ReviewsCard />
      <StoriesCard />
    </div>
  </div>
)
