"use client"
import { signIn, signOut } from "next-auth/react"

export default function GoogleAuthButton({ session }: any) {
    if (session) {
        return (
            <button 
                onClick={() => signOut()}
                className="text-xs font-bold text-gray-500 hover:text-black transition-colors"
            >
                Sign Out
            </button>
        )
    }

    return (
        <button
            onClick={() => signIn('google')}
            className="flex items-center gap-3 rounded-full border border-gray-200 bg-white px-5 py-2 text-sm font-semibold text-gray-700 transition-all hover:bg-gray-50 hover:border-gray-300 active:scale-95"
        >
            <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="google" className="h-4 w-4" />
            <span>Continue with Google</span>
        </button>
    )
}
