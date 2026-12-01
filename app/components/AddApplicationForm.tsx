import { createApplication } from "@/app/actions/applications";

export default function AddApplicationForm() {
    const input = "w-full rounded-lg border border-gray-300 px py-2 text-black";

    return (
        <form action={createApplication} className="space-y-3 rounded-xl border p-4">
            <h2 className="text-lg font-semibold">Add Application</h2>
            <div className="grid gap-3 sm:grid-cols-2">
                <label className="block text-sm font-semibold">
                    Company Name
                    <input name="company" placeholder="Company" required className={input} />
                </label>
                <label className="block text-sm font-semibold">
                    Role
                    <input name="role" placeholder="Role" required className={input} />
                </label>
                <label className="block text-sm font-semibold">
                    Link
                    <input name="link" type="url" placeholder="Job posting Link" className={input}/>
                </label>
                <label className="block text-sm font-semibold">
                    Deadline
                    <input name="deadline" type="date" className={input} />
                </label>
                
            </div>
            <textarea name="notes" placeholder="Notes" rows={2} className={input} />
            <button className="rounded-lg bg-black px-4 py-2 text-white">Add</button>
            
        </form>

    )

}