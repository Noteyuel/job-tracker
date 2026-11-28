"use server"

import bcrypt from "bcryptjs"
import { AuthError } from "next-auth"
import { prisma } from "@/lib/prisma"
import { signIn, signOut } from "@/auth"

type FormState = { error?: string } | undefined

export async function signup(_prev: FormState, formData: FormData): Promise<FormState> {
  const name = String(formData.get("name") ?? "").trim()
  const email = String(formData.get("email") ?? "").toLowerCase().trim()
  const password = String(formData.get("password") ?? "")

  if (!email || !email.includes("@")) return { error: "Enter a valid email." }
  if (password.length < 8) return { error: "Password must be at least 8 characters." }

  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) return { error: "An account with this email already exists." }

  const passwordHash = await bcrypt.hash(password, 12)
  await prisma.user.create({ data: { name: name || null, email, passwordHash } })

  await signIn("credentials", { email, password, redirectTo: "/dashboard" })
}

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await signIn("credentials", {
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      redirectTo: "/dashboard",
    })
  } catch (error) {
    if (error instanceof AuthError) return { error: "Invalid email or password." }
    throw error // lets the successful redirect through
  }
}

export async function socialSignIn(provider: "github" | "google") {
  await signIn(provider, { redirectTo: "/dashboard" })
}

export async function logout() {
  await signOut({ redirectTo: "/" })
}