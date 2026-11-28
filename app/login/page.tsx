import Link from "next/link";
import AuthForm from "@/app/components/AuthForm";
import SocialButtons from "@/app/components/SocialButtons";
import { login } from "@/app/actions/auth";

export default function LoginPage() {
    return (
        <main className="mx-auto mt-24 max-w-sm space-y-6 px-4">
            <h1 className="text-2xl font-bold">Log In</h1>
            <SocialButtons />
            <p className="text-center text-sm text-gray-500">or use your email</p>
            <AuthForm action={login} mode="login" />
            <p className="text-center text-sm">
                Don't have an account? <Link href="/signup" className="underline"> Sign Up</Link>
            </p>
        </main>
    )
}