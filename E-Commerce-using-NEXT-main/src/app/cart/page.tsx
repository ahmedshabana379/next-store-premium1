import CartItem from '@/components/cartItem';
import React, { Suspense } from 'react'
import Loading from '../loading';
import CartList from '@/components/cartList';

export const metadata = {
    title: "Cart",
}

export const revalidate = 0;

export default function Cart() {
    

    return (
        <section className="space-y-4">
            <header className="space-y-1">
                <h1 className="text-2xl font-semibold tracking-tight text-black">
                    Cart
                </h1>
                <p className="text-sm text-slate-400">
                    Review the products you have added and check the totals.
                </p>
            </header>
            <Suspense fallback={<Loading />}>
                <CartList />
            </Suspense>
        </section>
    )
}
