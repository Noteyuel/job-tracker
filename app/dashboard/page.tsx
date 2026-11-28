import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { logout } from "@/app/actions/auth";

export default async function DashboardPage() {
    const session = await auth();
    if (!session?.user) redirect("/login");

    return (
        <main className="mx-auto mt-24 max-w-2xl space-y-4 px-4">
            <h1 className="text-2xl font-bold text-italic"> welcome, {session.user.email}</h1>
            <p>Your job board will live here.</p>
            <form action={logout}>
                <button className="rounded-lg bg-black px-3 py-2 text-white">Log Out</button>
            </form>
        </main>
    )
}