"use client"

import { createContext, useContext, useMemo, type ReactNode } from "react"

import { mapApiCourseToICourse, type IApiCourse } from "@/lib/helpers/course"
import type { ICourse } from "@/utils/interfaces"

/** Public data fetched on the server. A null field means the API could not be reached. */
export type PublicData = {
  courses: IApiCourse[] | null
  openJobs: number | null
}

type PublicDataContextValue = { courses: ICourse[]; openJobs: number | null }

const PublicDataContext = createContext<PublicDataContextValue>({ courses: [], openJobs: null })

/** Lets public pages arrive with courses and the job count in the HTML, before the browser's own requests finish. */
export function PublicDataProvider({ data, children }: { data: PublicData; children: ReactNode }) {
  const value = useMemo(
    () => ({
      courses: (data.courses ?? []).map((c) => mapApiCourseToICourse(c)),
      openJobs: data.openJobs,
    }),
    [data]
  )
  return <PublicDataContext.Provider value={value}>{children}</PublicDataContext.Provider>
}

export const usePublicData = () => useContext(PublicDataContext)
