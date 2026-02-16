import React from 'react'
import NavbarClient from './navbarClient'
import GoogleAuthButton from './GoogleAuthButton'
import { auth } from '@/services/auth'

export default async function Navbar() {
    const navigation = [
        { path: "/", title: "Home" },
        { path: "/products", title: "Products" },
        { path: "/categories", title: "Categories" },
        { path: "/cart", title: "Cart" }
    ]

    const session = await auth();

    return (
        <nav className="sticky top-0 z-50 flex items-center justify-between py-5 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 md:px-12">
            <div className="text-xl font-black tracking-tighter uppercase text-black">
                NEXT<span className="font-light text-gray-400">STORE</span>
            </div>
            <div className="flex items-center gap-8">
                <div className="hidden md:flex items-center gap-8">
                    {navigation.map(({ path, title }) => (
                        <NavbarClient key={title} path={path} title={title} />
                    ))}
                </div>
                <div className="h-6 w-[1px] bg-gray-200 hidden md:block"></div>
                <GoogleAuthButton session={session} />
            </div>
        </nav>
    )
}