"use client"

import { getApiDisplayMessage, getPostLoginHomePath, logger, saveSession } from "@/lib/helpers"
import { apiService } from "@/lib/services"
import { CONFIG, VERIFY_MAGIC_LINK_STATUS_CONTENT } from "@/utils/constants"
import { MagicLinkStatus } from "@/utils/enums"
import { LoggerLevel } from "@/utils/enums/logger"
import { ApiResponse, IUserProfileInfo } from "@/utils/interfaces"
import { useRouter, useSearchParams } from "next/navigation"
import { useCallback, useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"
import { TwoFactorPrompt, type TwoFactorSession } from "@/lib/ui/useable-components/two-factor"

export const VerifyMagicLinkScreen = () => {
    const router = useRouter()

    const searchParams = useSearchParams()
    const token = searchParams.get("token")
    /** The link is single-use; never send it twice (React dev mode runs effects twice). */
    const startedRef = useRef(false)

    const [verifyingStatus, setVerifyingStatus] = useState<MagicLinkStatus>(MagicLinkStatus.IDLE)
    const [challenge, setChallenge] = useState<string | null>(null)

    const finishSignIn = useCallback((session?: TwoFactorSession) => {
        saveSession(session?.accessToken, session?.user)
        setVerifyingStatus(MagicLinkStatus.VERIFIED)
        const home = getPostLoginHomePath(session?.user?.role)
        // Signed in by email link: offer to set (or reset) a password so next time no email is needed.
        router.push(`${CONFIG.ROUTES.AUTH.SET_PASSWORD}?next=${encodeURIComponent(home)}${session?.needsPassword ? "&first=1" : ""}`)
    }, [router])

    const handleVerifyMagicLink = useCallback(async () => {
        if (startedRef.current) return
        startedRef.current = true
        setVerifyingStatus(MagicLinkStatus.VERIFYING)
        const toastId = toast.loading("Please wait while we verify your sign-in link...")
        try {
            if (token) {
                const data = await apiService.verifyMagicLink(token) as ApiResponse<{ user?: IUserProfileInfo; accessToken?: string; refreshToken?: string; needsPassword?: boolean; twoFactorRequired?: boolean; challenge?: string }>
                if (!data.success) {
                    logger({ type: LoggerLevel.ERROR, message: getApiDisplayMessage(data, "Unable to verify magic link."), showToast: true })
                    setVerifyingStatus(MagicLinkStatus.ERROR)
                } else if (data.data?.twoFactorRequired && data.data.challenge) {
                    setChallenge(data.data.challenge)
                } else {
                    finishSignIn(data.data)
                }
            } else {
                logger({ type: LoggerLevel.ERROR, message: "Unable to verify magic link please try again", showToast: true })
                router.push(CONFIG.ROUTES.PUBLIC.HOME)
            }
        } catch (error) {
            logger({ type: LoggerLevel.ERROR, message: JSON.stringify(error), showToast: true })
            setVerifyingStatus(MagicLinkStatus.ERROR)
            toast.error("Failed to verify magic link")
        } finally {
            toast.dismiss(toastId)
        }
    }, [token, router, finishSignIn])

    useEffect(() => {
        handleVerifyMagicLink()
    }, [handleVerifyMagicLink])

    if (!token && typeof window !== "undefined") {
        logger({ type: LoggerLevel.ERROR, message: "Unable to verify magic link please try again", showToast: true })
        router.push(CONFIG.ROUTES.PUBLIC.HOME)
        return null
    }

    if (challenge) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center px-4">
                <main className="bg-card w-full max-w-md space-y-4 rounded-3xl border p-8 shadow-xl">
                    <div>
                        <h1 className="text-xl font-semibold">Two-factor sign-in</h1>
                        <p className="text-muted-foreground text-sm">One more step to confirm it&apos;s you.</p>
                    </div>
                    <TwoFactorPrompt challenge={challenge} onSuccess={finishSignIn} onCancel={() => router.push(CONFIG.ROUTES.PUBLIC.HOME)} />
                </main>
            </div>
        )
    }

    const statusContent = VERIFY_MAGIC_LINK_STATUS_CONTENT[verifyingStatus]

    return (
        <div className="flex min-h-[70vh] items-center justify-center px-4">
            <div className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-xl backdrop-blur">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.12),transparent_55%)]" />
                <div className="flex items-center gap-4">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${statusContent.accent}`}>
                        {verifyingStatus === MagicLinkStatus.VERIFYING && (
                            <span className="h-5 w-5 animate-spin rounded-full border-2 border-indigo-400 border-t-transparent" />
                        )}
                        {verifyingStatus === MagicLinkStatus.VERIFIED && (
                            <span className="text-xl">✓</span>
                        )}
                        {verifyingStatus === MagicLinkStatus.ERROR && (
                            <span className="text-xl">!</span>
                        )}
                        {verifyingStatus === MagicLinkStatus.IDLE && (
                            <span className="text-xl">…</span>
                        )}
                    </div>
                    <div>
                        <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Sign-in link</p>
                        <h1 className="text-2xl font-semibold text-slate-900">{statusContent.title}</h1>
                    </div>
                </div>

                <p className="mt-4 text-base text-slate-600">{statusContent.description}</p>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {[
                        { label: "Secure connection", value: "TLS encrypted" },
                        { label: "Session status", value: verifyingStatus === MagicLinkStatus.VERIFIED ? "Active" : "Pending" },
                        { label: "Redirect", value: verifyingStatus === MagicLinkStatus.VERIFIED ? "In progress" : "Queued" },
                    ].map((item) => (
                        <div
                            key={item.label}
                            className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                        >
                            <p className="text-xs uppercase tracking-widest text-slate-400">{item.label}</p>
                            <p className="mt-2 text-sm font-medium text-slate-700">{item.value}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-6 flex items-center gap-3">
                    <span className="relative flex h-3 w-3">
                        <span
                            className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${verifyingStatus === MagicLinkStatus.ERROR ? "animate-ping bg-rose-400" : "animate-ping bg-indigo-400"
                                }`}
                        />
                        <span
                            className={`relative inline-flex h-3 w-3 rounded-full ${verifyingStatus === MagicLinkStatus.ERROR ? "bg-rose-500" : "bg-indigo-500"
                                }`}
                        />
                    </span>
                    <p className="text-sm text-slate-500">
                        {verifyingStatus === MagicLinkStatus.ERROR
                            ? "We couldn’t validate this link."
                            : "We’ll move you forward as soon as verification completes."}
                    </p>
                </div>
            </div>
        </div>
    )
}