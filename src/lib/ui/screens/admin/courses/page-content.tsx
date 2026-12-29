"use client"

import type { ReactNode } from "react"
import { PlusIcon } from "lucide-react"

import { PROJECT_ART_OPTIONS, ProjectArt } from "@/lib/ui/screens/public/courses/project-art"
import { Button } from "@/lib/ui/useable-components/button"
import { Input } from "@/lib/ui/useable-components/input"
import type { ICoursePage } from "@/utils/interfaces"

export const EMPTY_PAGE: ICoursePage = { outcome: "", intro: "", projects: [], modules: [], audience: [], requirements: [], faqs: [], finalIdeas: [] }

export const isPageEmpty = (p: ICoursePage) =>
  !p.outcome && !p.intro && !p.projects.length && !p.modules.length && !p.audience.length && !p.requirements.length && !p.faqs.length && !p.finalIdeas.length

type StepProps = { page: ICoursePage; onChange: (page: ICoursePage) => void }

const area = "w-full rounded-xl border border-input bg-background px-3 py-2 text-sm"

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium">{label}</span>
      {children}
      {hint && <span className="text-muted-foreground mt-1 block text-xs">{hint}</span>}
    </label>
  )
}

/** One item per line. Empty lines are dropped when the course is saved. */
function Lines({ value, onChange, placeholder, rows = 4 }: { value: string[]; onChange: (v: string[]) => void; placeholder: string; rows?: number }) {
  return (
    <textarea
      className={area}
      rows={rows}
      value={value.join("\n")}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value ? e.target.value.split("\n") : [])}
    />
  )
}

function Row({ title, onRemove, onUp, children }: { title: string; onRemove: () => void; onUp?: () => void; children: ReactNode }) {
  return (
    <div className="space-y-3 rounded-xl border p-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">{title}</span>
        <div className="flex gap-1">
          {onUp && (
            <Button type="button" variant="ghost" size="sm" onClick={onUp}>
              Move up
            </Button>
          )}
          <Button type="button" variant="ghost" size="sm" className="text-destructive" onClick={onRemove}>
            Remove
          </Button>
        </div>
      </div>
      {children}
    </div>
  )
}

const set = <T,>(list: T[], i: number, patch: Partial<T>) => list.map((x, j) => (j === i ? { ...x, ...patch } : x))
const without = <T,>(list: T[], i: number) => list.filter((_, j) => j !== i)
const up = <T,>(list: T[], i: number) => {
  const next = [...list]
  ;[next[i - 1], next[i]] = [next[i]!, next[i - 1]!]
  return next
}

export function ProjectsStep({ page, onChange }: StepProps) {
  const projects = page.projects
  return (
    <>
      <Field label="Promise in one line" hint="Shown large under the course name. Say what students can do at the end.">
        <Input value={page.outcome} maxLength={160} placeholder="Build and launch five web apps, front to back." onChange={(e) => onChange({ ...page, outcome: e.target.value })} />
      </Field>
      <Field label="Short introduction" hint="Two or three plain sentences. Avoid promises about income or jobs.">
        <textarea className={area} rows={3} maxLength={600} value={page.intro} onChange={(e) => onChange({ ...page, intro: e.target.value })} />
      </Field>
      <div>
        <div className="text-sm font-medium">What students build</div>
        <p className="text-muted-foreground mt-1 text-xs">Three to five work best. Choose products people could really use today, with accounts, live data, payments or AI, not practice exercises. Pick a drawing for each one. You don&apos;t need to upload pictures.</p>
      </div>
      {projects.map((p, i) => (
        <Row
          key={i}
          title={`Project ${i + 1}`}
          onRemove={() => onChange({ ...page, projects: without(projects, i) })}
          onUp={i > 0 ? () => onChange({ ...page, projects: up(projects, i) }) : undefined}
        >
          <div className="grid gap-4 sm:grid-cols-[1fr_9rem]">
            <div className="space-y-3">
              <Field label="Name">
                <Input value={p.title} maxLength={80} placeholder="Booking platform for local businesses" onChange={(e) => onChange({ ...page, projects: set(projects, i, { title: e.target.value }) })} />
              </Field>
              <Field label="What it does">
                <Input value={p.description} maxLength={300} placeholder="Clinics sign up, get their own page and take bookings." onChange={(e) => onChange({ ...page, projects: set(projects, i, { description: e.target.value }) })} />
              </Field>
              <Field label="Drawing">
                <select className={area} value={p.art} onChange={(e) => onChange({ ...page, projects: set(projects, i, { art: e.target.value }) })}>
                  {PROJECT_ART_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <ProjectArt art={p.art} className="aspect-[16/11] w-full self-start rounded-lg" />
          </div>
        </Row>
      ))}
      <Button type="button" variant="outline" size="sm" className="gap-2" onClick={() => onChange({ ...page, projects: [...projects, { title: "", description: "", art: "website" }] })}>
        <PlusIcon className="size-4" /> Add project
      </Button>
      <Field label="Final project ideas, one per line" hint="Every course page explains the proposal: the student writes one page, the instructor agrees the scope, then they build it. These are examples to inspire them.">
        <Lines rows={3} value={page.finalIdeas} placeholder={"A platform where tutors run paid classes\nAn ordering system for several restaurants"} onChange={(finalIdeas) => onChange({ ...page, finalIdeas })} />
      </Field>
    </>
  )
}

export function PlanStep({ page, onChange }: StepProps) {
  const modules = page.modules
  return (
    <>
      <p className="text-muted-foreground text-sm">The course plan, part by part. One part per month works well, or per week for short courses.</p>
      {modules.map((m, i) => (
        <Row
          key={i}
          title={`Part ${i + 1}`}
          onRemove={() => onChange({ ...page, modules: without(modules, i) })}
          onUp={i > 0 ? () => onChange({ ...page, modules: up(modules, i) }) : undefined}
        >
          <Field label="Title">
            <Input value={m.title} maxLength={100} placeholder="JavaScript" onChange={(e) => onChange({ ...page, modules: set(modules, i, { title: e.target.value }) })} />
          </Field>
          <Field label="Topics, one per line">
            <Lines value={m.topics} placeholder={"Logic and functions\nChanging the page"} onChange={(topics) => onChange({ ...page, modules: set(modules, i, { topics }) })} />
          </Field>
          <Field label="What students finish">
            <Input value={m.project} maxLength={160} placeholder="Weather app" onChange={(e) => onChange({ ...page, modules: set(modules, i, { project: e.target.value }) })} />
          </Field>
        </Row>
      ))}
      <Button type="button" variant="outline" size="sm" className="gap-2" onClick={() => onChange({ ...page, modules: [...modules, { title: "", topics: [], project: "" }] })}>
        <PlusIcon className="size-4" /> Add part
      </Button>
    </>
  )
}

export function QuestionsStep({ page, onChange }: StepProps) {
  const faqs = page.faqs
  return (
    <>
      <Field label="This is for you if, one per line">
        <Lines value={page.audience} placeholder={"You want to build sites for clients.\nYou're starting from zero."} onChange={(audience) => onChange({ ...page, audience })} />
      </Field>
      <Field label="What students need, one per line">
        <Lines value={page.requirements} placeholder={"A laptop and internet\nNo coding experience"} onChange={(requirements) => onChange({ ...page, requirements })} />
      </Field>
      <div>
        <div className="text-sm font-medium">Questions about this course</div>
        <p className="text-muted-foreground mt-1 text-xs">Fee, classes, certificate and job questions are added to every course page for you.</p>
      </div>
      {faqs.map((f, i) => (
        <Row key={i} title={`Question ${i + 1}`} onRemove={() => onChange({ ...page, faqs: without(faqs, i) })}>
          <Field label="Question">
            <Input value={f.question} maxLength={200} onChange={(e) => onChange({ ...page, faqs: set(faqs, i, { question: e.target.value }) })} />
          </Field>
          <Field label="Answer">
            <textarea className={area} rows={3} maxLength={1000} value={f.answer} onChange={(e) => onChange({ ...page, faqs: set(faqs, i, { answer: e.target.value }) })} />
          </Field>
        </Row>
      ))}
      <Button type="button" variant="outline" size="sm" className="gap-2" onClick={() => onChange({ ...page, faqs: [...faqs, { question: "", answer: "" }] })}>
        <PlusIcon className="size-4" /> Add question
      </Button>
    </>
  )
}
