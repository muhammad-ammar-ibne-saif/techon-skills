"use client"

import { type FormEvent, useState } from "react"
import { useMutation, useQuery } from "@apollo/client/react"
import { Loader2Icon, StarIcon } from "lucide-react"
import toast from "react-hot-toast"

import { GET_MY_COURSE_REVIEW, SUBMIT_COURSE_REVIEW } from "@/lib/graphql"
import { cn, getGraphQLErrorMessage } from "@/lib/helpers"
import { Button } from "@/lib/ui/useable-components/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/lib/ui/useable-components/card"
import { Textarea } from "@/lib/ui/useable-components/textarea"
import { GOOGLE_WRITE_REVIEW_URL } from "@/utils/constants/google-reviews"

type MyReview = { id: string; rating: number; comment: string; status: string }

const STATUS_TEXT: Record<string, string> = {
  PENDING: "Your review is waiting for approval.",
  APPROVED: "Your review is live on the course page.",
  REJECTED: "Your review wasn't published. You can edit it and send it again.",
}

/** Lets an enrolled student add or edit a review of the course. */
export function CourseReviewCard({ courseId }: { courseId: string }) {
  const { data, refetch } = useQuery<{ myCourseReview: MyReview | null }>(GET_MY_COURSE_REVIEW, { variables: { courseId }, skip: !courseId })
  const [submit, { loading }] = useMutation(SUBMIT_COURSE_REVIEW)
  const mine = data?.myCourseReview ?? null
  const [draft, setDraft] = useState<{ rating: number; comment: string } | null>(null)
  const [justSent, setJustSent] = useState(0)

  const rating = draft?.rating ?? mine?.rating ?? 0
  const comment = draft?.comment ?? mine?.comment ?? ""

  const save = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!rating) return toast.error("Choose a star rating")
    try {
      await submit({ variables: { courseId, rating, comment: comment.trim() } })
      toast.success("Thanks for your review")
      setJustSent(rating)
      setDraft(null)
      await refetch()
    } catch (err) {
      toast.error(getGraphQLErrorMessage(err, "Could not save your review"))
    }
  }

  return (
    <Card className="rounded-3xl">
      <CardHeader>
        <CardTitle className="text-base">Review this course</CardTitle>
        <CardDescription className="text-xs">{mine ? STATUS_TEXT[mine.status] : "Your first name and last initial appear with your review, after approval."}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={save} className="space-y-3">
          <fieldset>
            <legend className="text-sm font-medium">Your rating</legend>
            <div className="mt-1 flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <label key={n} className="cursor-pointer rounded focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-(--brand-secondary)">
                  <input
                    type="radio"
                    name={`rating-${courseId}`}
                    value={n}
                    checked={rating === n}
                    onChange={() => setDraft({ rating: n, comment })}
                    className="sr-only"
                  />
                  <span className="sr-only">
                    {n} {n === 1 ? "star" : "stars"}
                  </span>
                  <StarIcon className={cn("size-7", n <= rating ? "fill-[#FFB020] text-[#FFB020]" : "text-muted-foreground")} aria-hidden />
                </label>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor={`review-${courseId}`} className="text-sm font-medium">
              What was it like?
            </label>
            <Textarea
              id={`review-${courseId}`}
              value={comment}
              onChange={(e) => setDraft({ rating, comment: e.target.value })}
              rows={4}
              maxLength={1000}
              required
              minLength={10}
              className="mt-1.5"
            />
          </div>
          <Button type="submit" variant="brand-secondary" size="sm" disabled={loading}>
            {loading && <Loader2Icon className="size-4 animate-spin" />} {mine ? "Update review" : "Send review"}
          </Button>
          {justSent >= 4 && GOOGLE_WRITE_REVIEW_URL && (
            <p className="text-sm">
              Glad it helped. It would mean a lot if you also{" "}
              <a href={GOOGLE_WRITE_REVIEW_URL} target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-2">
                left us a Google review
              </a>
              .
            </p>
          )}
        </form>
      </CardContent>
    </Card>
  )
}
