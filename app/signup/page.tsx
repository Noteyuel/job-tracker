import Link from "next/link"
import AuthForm from "@/app/components/AuthForm"
import SocialButtons from "@/app/components/SocialButtons"
import { signup } from "@/app/actions/auth"


export default function SignupPage() {
  return (
    <main className="mx-auto mt-24 max-w-sm space-y-6 px-4">
      <h1 className="text-2xl font-bold">Create account</h1>
      <SocialButtons />
      <p className="text-center text-sm text-gray-500">or use your email</p>
      <AuthForm action={signup} mode="signup" />
      <p className="text-center text-sm">
        Already registered? <Link href="/login" className="underline">Log in</Link>
      </p>
    </main>
  )
}