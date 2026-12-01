import Link from "next/link"

const features = [
  {
    title: "Drag-and-drop Dashboard",
    text: "Move applications between Applied, Interview, Offer, and Rejected. Changes show instantly and save in the background.",
  },
  {
    title: "Everything in one place",
    text: "Keep the job link, deadline, and notes with each application, and edit them anytime.",
  },
  {
   title: "See how you're doing",
    text: "Track applications per week, your response rate, and where everything stands.",
  },
]

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4">
      <header className="flex items-center justify-between py-6">
        <span className="text-lg font-bold">Job Tracker</span>
        <nav className="flex gap-2">
          <Link href="/login" className="rounded-lg border px-3 py-2 text-sm">
            Log in
          </Link>
          <Link href="/signup" className="rounded-lg bg-black px-3 py-2 text-sm text-white">
            Sign up
          </Link>
        </nav>
      </header>

      <section className="space-y-6 py-20 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Keep your job search organized
        </h1>
        <p className="mx-auto max-w-xl text-lg text-gray-500">
          Track every application on a simple kanban board, so you always know what to follow up on next.
        </p>
        <div className="flex justify-center gap-3">
          <Link href="/signup" className="rounded-lg bg-black px-5 py-3 text-white">
            Get started free
          </Link>
          <Link href="/login" className="rounded-lg border px-5 py-3">
            Log in
          </Link>
        </div>
      </section>

      <section className="grid gap-4 pb-20 md:grid-cols-3">
        {features.map((f) => (
          <div key={f.title} className="space-y-2 rounded-xl border p-5">
            <h2 className="font-semibold">{f.title}</h2>
            <p className="text-sm text-gray-500">{f.text}</p>
          </div>
        ))}
      </section>

      <footer className="border-t py-6 text-center text-sm text-gray-500">
        Built with Next.js, Prisma, PostgreSQL, and Auth.js
      </footer>
    </main>
  )
}