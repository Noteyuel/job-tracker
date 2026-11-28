import { socialSignIn } from "@/app/actions/auth";

export default function SocialButtons() {
    const btn = "w-full rounded-lg border border-gray-300 px-3 py-2"
    return (
        <div className="space-y-3">
            <form action={socialSignIn.bind(null, "github")}>
                <button className={btn}>Continue with GitHub</button>
            </form>
            <form action={socialSignIn.bind(null, "google")}>
                <button className={btn}>Continue with Google</button>
            </form>
        </div>
    )
}