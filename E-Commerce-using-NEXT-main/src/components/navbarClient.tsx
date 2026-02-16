'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

export default function NavbarClient({ path, title }: any) {
    const pathname = usePathname()

    return (
        <Link
            href={path}
            className={`
                text-xs sm:text-sm font-medium cursor-pointer select-none
                rounded-full px-4 py-2.5
                transition-colors duration-200
                ${pathname === path
                    ? 'bg-emerald-500 text-slate-950 shadow-sm shadow-emerald-500/40'
                    : 'text-slate-200 hover:text-emerald-300 hover:bg-slate-800'
                }
            `}
            key={path}
        >
            {title}
        </Link>
    )
}
