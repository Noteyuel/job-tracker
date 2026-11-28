"use client";

import { useActionState } from "react";


type Action = (prev: { error?: string} | undefined, formData: FormData) => Promise<{ error?: string } | undefined>

export default function AuthForm({ action, mode }: { action: Action; mode: "login" | "signup"}) {
    const [state, formAction, pending] = useActionState(action, undefined);
    const input = " w-full rounded-md border border-gray-300 px-3 py-2 text-black";

    return (
        <form action={formAction} className="space-y-3">
            {mode === "signup" && <input name="name" placeholder="Name" className={input} />}
            <input name="email" type="email" placeholder="Email" required className={input} />
            <input name="password" type="password" placeholder="Password" required className={input} />
            {state?.error && <p className="text-sm text-red-600">{state.error} </p>}
            <button
               disabled={pending}
               className="w-full rounded-lg bg-black px-3 py-2 text-white disabled:opacity-50">
                {pending ? "Please wait..": mode === "login" ? "Log In" : "Create Account"}
                        
                </button> 
            
        </form>
        )
}
