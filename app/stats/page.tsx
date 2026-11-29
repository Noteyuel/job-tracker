import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma";
import StatsCharts, { type StatusPoint, type WeeklyPoint} from "@/app/components/StatsCharts";

export default function StatsPage() {
    return (
        <Suspense fallback={<p className="mx-auto mt-12 max-w-5xl px-4">Loading...</p>}>
            <StatsContent />
        </Suspense>
    )
}

function startOfWeek(d: Date) {
    const date = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()))
    const daysSinceMonday = (date.getUTCDay() + 6) % 7
    date.setUTCDate(date.getUTCDate() - daysSinceMonday)
    return date
}

async function StatsContent() {
    await connection()

    const session = await auth()
    if (!session?.user?.id) redirect("/login")

    const apps = await prisma.application.findMany({
        where: { userId: session.user.id },
        select: { status: true, appliedDate: true},
    })

    const total = apps.length
    const count = (s: string) => apps.filter((a) => a.status === s).length
    const applied = count("APPLIED")
    const interview = count("INTERVIEW")
    const offer = count("OFFER")
    const rejected = count("REJECTED")

    //response rate = git ti interview or offer, out of everything you applied to

    const responseRate = total === 0 ? 0 : Math.round(((interview + offer) / total) * 100)

    //last 8 weeks, oldest first
    const thisWeek = startOfWeek(new Date())
    const weekStarts = Array.from({ length: 8}, (_, i) => {
        const d = new Date(thisWeek)
        d.setUTCDate(d.getUTCDate() - 7 * (7 - i))
        return d
    })

    const perWeek = new Map<string, number>()
    for(const a of apps) {
        const key = startOfWeek(a.appliedDate).toISOString().slice(0, 10)
        perWeek.set(key, (perWeek.get(key) ?? 0) + 1)
    }

    const weekly: WeeklyPoint[] = weekStarts.map((d) => ({
        week: d.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC"}),
        count: perWeek.get(d.toISOString().slice(0, 10)) ?? 0,
    }))

    const statuses: StatusPoint[] = [
        { name: "Applied", count: applied, color: "#2563eb"},
        { name: "Interview", count: interview, color: "#f59e0b" },
        { name: "Offer", count: offer, color: "#16a34a" },
        { name: "Rejected", count: rejected, color: "#dc2626" },
    ]

    const cards = [
        { label: "Total applications", value: total },
        { label: "Still active", value: applied + interview },
        { label: "Response rate", value: `${responseRate}%` },
        { label: "Offers", value: offer },
    ]

    return (
        <main className="mx-auto mt-12 max-w-5xl space-y-6 px-4 pb-12">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Stats</h1>
                <Link href="/dashboard" className="rounded-lg border px-3 py-2 text-sm">
                    Back to dashboard
                </Link>
            </div>

            {total === 0 ? (
                <p className="text-gray-500">No Data Yet. Add Some Applications on your board first.</p>
                ) : (
                    <>
                        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
                            {cards.map((c) => (
                                <div key={c.label} className="rounded-xl border p-4">
                                    <p className="text-sm text-gray-500">{c.label}</p>
                                    <p className="text-2xl font-bold">{c.value}</p>
                                </div>
                            ))}
                        </div>
                        <StatsCharts weekly={weekly} statuses={statuses}/>
                    </>
                )
            }
        </main>
    )
}