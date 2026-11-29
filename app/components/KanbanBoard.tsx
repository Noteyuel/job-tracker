"use client"

import { useState } from "react"
import { useOptimistic, useTransition } from "react"
import {
    DndContext,
    PointerSensor,
    TouchSensor,
    useDraggable,
    useDroppable,
    useSensor,
    useSensors,
    type DragEndEvent,
} from "@dnd-kit/core"
import { CSS } from "@dnd-kit/utilities"
import { deleteApplication, moveApplication } from "@/app/actions/applications"
import EditDrawer from "@/app/components/EditDrawer"

export type Status = "APPLIED" | "INTERVIEW" | "OFFER" | "REJECTED"

export type BoardApplication = {
    id: string
    company: string
    role: string
    status: Status
    link: string | null
    notes: string | null
    deadline: string | null
    position: number
}

const COLUMNS: { id: Status; label: string }[] = [
    { id: "APPLIED", label: "Applied" },
    { id: "INTERVIEW", label: "Interview" },
    { id: "OFFER", label: "Offer" },
    { id: "REJECTED", label: "Rejected" }
]

function Card({ app, onOpen }: { app: BoardApplication; onOpen: (a: BoardApplication) => void }) {
    const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
        id: app.id,
    })

    return (
        <div 
            ref={setNodeRef}
            {...listeners}
            {...attributes}
            onClick={() => onOpen(app)}
            style={{ transform: CSS.Translate.toString(transform) }}
            className={`cursor-grab touch-none space-y-1 rounded-lg border bg-white p-3 text-black shadow-sm ${
                isDragging ? "relative z-10 opacity-80 shadow-lg" : "" 
            }`}>
                <div className="flex items-start justify-between gap-2">
                    <div>
                        <p className="font-semibold">{app.company}</p>
                        <p className="text-sm text-gray-600">{app.role}</p>
                    </div>
                    <form action={deleteApplication.bind(null,app.id)} onClick={(e) => e.stopPropagation()}>
                        <button className="text-xs text-red-600" aria-label="Delete application">
                            Delete
                        </button>
                    </form>
                </div>
                {app.deadline && <p className="text-xs text-gray-500">Deadline: {app.deadline}</p>}
                {app.link && (
                    <a href={app.link} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="text-xs underline">
                        Job posting
                    </a>
                )}
                {app.notes && <p className="text-xs">{app.notes}</p>}
            </div>
    )
}

function Column({
    id,
    label,
    apps,
    onOpen,
}: {
    id: Status
    label: string
    apps: BoardApplication[]
    onOpen: (a: BoardApplication) => void
}) {
    const { setNodeRef, isOver } = useDroppable({ id })
    
    return (
        <div
            ref={setNodeRef}
            className={`min-h-48 space-y-3 rounded-xl border p-3 transition-colors ${ isOver ? "bg-gray-100 dark:bg-gray-800": ""

            }`}
        >
            <h3 className="text-sm font-semibold">
                {label} <span className="text-gray-500">({apps.length})</span>
            </h3>
            {apps.map((app) => (
                <Card key={app.id} app={app} onOpen={onOpen} />
            ))}
        </div>
    )
}

export default function KanbanBoard({ applications }: { applications: BoardApplication[] }) {
    const [, startTransition ] = useTransition()
    const [selected, setSelected] = useState<BoardApplication | null>(null)

    const [optimisticApps, moveOptimistic ] = useOptimistic(
        applications, 
        (state, { id, status }: { id: string; status: Status }) =>
            state.map((a) =>
                a.id === id ? {...a, status, position: Number.MAX_SAFE_INTEGER } : a
            )
    )

    //distance/delay so clicking Delete or link doesn't start a drag
    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
        useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 6 } })
    )

    function handleDragEnd(event: DragEndEvent) {
        const { active, over } = event
        if (!over) return 

        const id = String(active.id)
        const status= over.id as Status
        const current = optimisticApps.find((a) => a.id)
        if (!current || current.status === status) return

        startTransition(async () => {
            moveOptimistic({ id, status })
            await moveApplication(id, status)
        })
    }

    return (
        <>
        <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
            <div className="grid gap-4 md:grid-cols-4">
                {COLUMNS.map((col) =>(
                    <Column 
                    key={col.id}
                    id={col.id}
                    label={col.label}
                    apps={optimisticApps
                        .filter((a) => a.status === col.id)
                        .sort((a, b) => a.position - b.position)}
                    onOpen={setSelected} 
                        />
                ))}
            </div>
        </DndContext>
        {selected && <EditDrawer key={selected.id} app={selected} onClose={() => setSelected(null)}/>}
        </>
    )

}
