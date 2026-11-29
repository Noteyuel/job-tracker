"use client"

import {
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts"

export type WeeklyPoint = { week: string; count: number }
export type StatusPoint = { name: string ; count: number; color: string }

export default function StatsCharts({
    weekly,
    statuses,
}:{
    weekly: WeeklyPoint[]
    statuses: StatusPoint[]
}) {
    return (
        <div className="grid gap-6 md:grid-cols-2">
            <section className="space-y-2 rounded-xl border p-4">
                <h2 className="font-semibold">Applications per week</h2>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={weekly}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="week" fontSize={12} />
                            <YAxis allowDecimals={false} fontSize={12} />
                            <Tooltip />
                            <Bar dataKey="count" name="Applications" fill="#2563eb" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </section>

            <section className="space-y-2 rounded-xl border p-4"> 
                <h2 className="font-semibold">By status</h2>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={statuses.filter((s) => s.count > 0)}
                                dataKey="count"
                                nameKey="name"
                                innerRadius={50}
                                outerRadius={85}
                                paddingAngle={2}
                                label
                            >
                                {statuses
                                    .filter((s) => s.count > 0)
                                    .map((s) => (
                                        <Cell key={s.name} fill={s.color} />
                                    ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
                <ul className="flex flex-wrap gap-3 text-sm">
                    {statuses.map((s) => (
                        <li key={s.name} className="flex items-center gap-1">
                            <span className="inline-block h-3 w-3 rounded-full" style={{ background: s.color}} />
                            {s.name} ({s.count})
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    )
}