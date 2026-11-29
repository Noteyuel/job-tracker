// import { redirect } from "next/navigation"
// import { auth } from "@/auth"
// import { prisma } from "@/lib/prisma"
// import { logout } from "@/app/actions/auth"
// import { deleteApplication, updateStatus } from "@/app/actions/applications"
// import AddApplicationForm from "@/app/components/AddApplicationForm"
// import { Suspense } from "react";
// import { connection } from "next/server"

// const STATUSES = ["APPLIED", "INTERVIEW", "OFFER", "REJECTED"]

// export default function DashboardPage() {
//     return (
//         <Suspense fallback={<p className="mx-auto mt-12 max-w-3xl px-4">Loading...</p>}>
//             <DashboardContent />
//         </Suspense>
//     )
// }

// async function DashboardContent () {
//     await connection();
//   const session = await auth()
//   if (!session?.user?.id) redirect("/login")

//   const applications = await prisma.application.findMany({
//     where: { userId: session.user.id },
//     orderBy: { createdAt: "desc" },
//   })

//   return (
    
//     <main className="mx-auto mt-12 max-w-3xl space-y-6 px-4 pb-12">
//       <div className="flex items-center justify-between">
//         <h1 className="text-2xl font-bold">
//           Welcome, {session.user.name ?? session.user.email}
//         </h1>
//         <form action={logout}>
//           <button className="rounded-lg border px-3 py-2">Log out</button>
//         </form>
//       </div>

//       <AddApplicationForm />

//       <section className="space-y-3">
//         <h2 className="text-lg font-semibold">Your applications ({applications.length})</h2>
//         {applications.length === 0 && (
//           <p className="text-gray-500">Nothing yet. Add your first application above.</p>
//         )}

//         {applications.map((app) => (
//           <div key={app.id} className="space-y-2 rounded-xl border p-4">
//             <div className="flex items-start justify-between gap-4">
//               <div>
//                 <p className="font-semibold">
//                     {app.company}
//                     <span className="ml-2 rounded-full border px-2 py-0.5 text-xs font-normal">
//                         {app.status}
//                     </span>
//                 </p>
//                 <p className="text-sm text-gray-600">{app.role}</p>
//                 {app.deadline && (
//                   <p className="text-xs text-gray-500">
//                     Deadline: {app.deadline.toISOString().slice(0, 10)}
//                   </p>
//                 )}
//                 {app.link && (
//                   <a href={app.link} target="_blank" rel="noreferrer" className="text-sm underline">
//                     Job posting
//                   </a>
//                 )}
//                 {app.notes && <p className="mt-1 text-sm">{app.notes}</p>}
//               </div>

//               <form action={deleteApplication.bind(null, app.id)}>
//                 <button className="text-sm text-red-600">Delete</button>
//               </form>
//             </div>

//             <form action={updateStatus.bind(null, app.id)} className="flex gap-2">
//               <select
//                 key={app.status}
//                 name="status"
//                 defaultValue={app.status}
//                 className="rounded-lg border px-2 py-1 text-black"
//               >
//                 {STATUSES.map((s) => (
//                   <option key={s} value={s}>{s}</option>))}
//               </select>
//               <button className="rounded-lg border px-3 py-1 text-sm">Update status</button>
//             </form>
//           </div>
//         ))}
//       </section>
//     </main>
//   )
// }

import { Suspense } from "react"
import { redirect } from "next/navigation"
import { connection } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { logout } from "@/app/actions/auth"
import AddApplicationForm from "@/app/components/AddApplicationForm"
import KanbanBoard, { type BoardApplication } from "@/app/components/KanbanBoard"
import Link from "next/link"

export default function DashboardPage() {
  return (
    <Suspense fallback={<p className="mx-auto mt-12 max-w-6xl px-4">Loading...</p>}>
      <DashboardContent />
    </Suspense>
  )
}

async function DashboardContent() {
  await connection()

  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const rows = await prisma.application.findMany({
    where: { userId: session.user.id },
    orderBy: [{ position: "asc" }, { createdAt: "desc" }],
  })

  // Dates can't be passed to client components as-is, so convert to plain values
  const applications: BoardApplication[] = rows.map((a) => ({
    id: a.id,
    company: a.company,
    role: a.role,
    status: a.status,
    link: a.link,
    notes: a.notes,
    deadline: a.deadline ? a.deadline.toISOString().slice(0, 10) : null,
    position: a.position,
  }))

  return (
    <main className="mx-auto mt-12 max-w-6xl space-y-6 px-4 pb-12">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          Welcome, {session.user.name ?? session.user.email}
        </h1>
       <div className="flex gap-2">
        <Link href="/stats" className="rounded-lg border px-3 py-2">Stats</Link>
        {/* added stats to access the stats page */}
        <form action={logout}>
          <button className="rounded-lg border px-3 py-2">Log out</button>
        </form>
      </div>
      </div>

      <AddApplicationForm />

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Your applications ({applications.length})</h2>
        {applications.length === 0 && (
          <p className="text-gray-500">Nothing yet. Add your first application above.</p>
        )}
        <KanbanBoard applications={applications} />
      </section>
    </main>
  )
}