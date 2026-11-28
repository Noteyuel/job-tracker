import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import Credentials from "next-auth/providers/credentials";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export const { handlers, auth, signIn, signOut } = NextAuth({
    secret: process.env.BETTER_AUTH_SECRET,
    adapter: PrismaAdapter(prisma),
    session: { strategy: "jwt" },
    pages: { signIn: "/login" },
    providers: [
        GitHub,
        Google,
        Credentials({
            credentials: { email: {}, password: {} },
            async authorize(credentials) {
                const email = String(credentials?.email ?? "").toLowerCase().trim()
                const password = String(credentials?.password ?? "")
                if (!email || !password) return null

                const user = await prisma.user.findUnique({ where: { email } })
                if(!user?.passwordHash) return null

                const valid = await bcrypt.compare(password, user.passwordHash)
                if (!valid) return null

                return {id: user.id, email: user.email, name: user.name}
            },
        }),
    
],

callbacks: {
    session({ session, token }) {
        if (token.sub) session.user.id = token.sub
        return session
    
        },
    },

})