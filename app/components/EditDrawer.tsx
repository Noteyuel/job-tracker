import { useEffect } from "react"
import { useFormStatus } from "react-dom"
import { updateApplication } from "@/app/actions/applications"
import type { BoardApplication } from "@/app/components/KanbanBoard"

function SaveButton() {
    const { pending } = useFormStatus()
    return (
        <button 
            disabled={pending}
            className="rounded-lg bg-black px-4 py-2 text-white disabled:opacity-50"
        >
            {pending ? "Saving..." : "Save Changes"}
        </button>
    )
}

export default function EditDrawer({
    app,
    onClose,
}: {
    app: BoardApplication
    onClose: () => void
}) {
    const input = "w-full rounded-lg border border-gray-300 px-3 py-2 text-black"

    //  close with escape key feature
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
        window.addEventListener("keydown", onKey)
        return () =>window.removeEventListener("keydown", onKey)
    }, [onClose])

    async function handleSave(formData: FormData) {
        await updateApplication(app.id, formData)
        onClose()
    }


return (
    <div className="fixed inset-0 z-50 flex justify-end">
        <div className="absolute inst-0 bg-black/40" onClick={onClose} />
        
        <aside className="relative h-full w-full max-w-md space-y-4 overflow-y-auto bg-white p-6 text-black shadow-xl">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Edit application</h2>
                <button onClick={onClose} className="text-sm text-gray-500" aria-label="close">
                    Close
                </button>
            </div>

            <form action={handleSave} className="space-y-3">
                <label className="block text-sm">
                    Company 
                    <input name="company" defaultValue={app.company} required className={input}/>
                </label>
                <label className="block text-sm">
                    Role 
                    <input name="role" defaultValue={app.role} required className={input}/>
                </label>
                <label className="block text-sm">
                    Job posting Link
                    <input name="link" type="url" defaultValue={app.link ?? ""} className={input}/>
                </label>
                <label className="block text-sm">
                    Deadline
                    <input name="deadline" type="date" defaultValue={app.deadline ?? ""} className={input}/>
                </label>
                <label className="block text-sm">
                    Notes
                    <textarea name="notes" rows={5} defaultValue={app.notes ?? ""} className={input}/>
                </label>
                <SaveButton />

            </form>
        </aside>
             
    </div>
)

}