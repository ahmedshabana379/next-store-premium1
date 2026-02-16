"use client"

import React from "react"
import { signIn, signOut } from "next-auth/react"

export default function FacebookAuthButton({ session }: { session: any }) {
    const user = session?.user

    if (user) {
        return (
            <>
                <img
                    src={user.image ?? "/avatar-placeholder.png"}
                    alt={user.name ?? "avatar"}
                    className="w-8 h-8 rounded-full"
                />
                <span className="ml-2 text-sm text-slate-200">Hi {user.name}</span>
                <button
                    onClick={() => signOut()}
                    className="flex items-center gap-2 text-sm text-slate-200 hover:text-emerald-300"
                >
                    <span className="cursor-pointer">Logout</span>
                </button>
            </>
        )
    }

    return (
        <button
            onClick={() => signIn("facebook")}
            className="text-sm text-slate-200 hover:text-emerald-300 cursor-pointer"
        >
            Login
        </button>
    )
}
