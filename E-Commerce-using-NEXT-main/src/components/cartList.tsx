"use client"
import React from 'react'
import CartItem from './cartItem'
import { useQuery } from '@tanstack/react-query'

export default function CartList() {
    const query = useQuery({
        queryKey: ["cart", "1"],
        queryFn: async () => {
            const response = await fetch('/api/carts/1')
            return response.json()
        }
    })
    
    const data = query.data || { products: [], totalProducts: 0, total: 0 };

    return (
        <section className="max-w-4xl mx-auto space-y-8 py-10">
            <div className="space-y-4">
                {data.products.map((product: any) => (
                    <CartItem key={product.id} product={product} />
                ))}
            </div>
            
            <div className="flex flex-col items-end gap-3 border-t border-gray-100 pt-8">
                <div className="text-sm font-medium text-gray-500">
                    Total items: <span className="text-black font-bold">{data.totalProducts}</span>
                </div>
                <div className="flex items-center gap-4">
                    <span className="text-xl font-light text-gray-400">Grand Total:</span>
                    <span className="text-4xl font-black text-black">
                        ${data.total}
                    </span>
                </div>
                <button className="mt-4 w-full md:w-auto rounded-full bg-black px-12 py-4 text-sm font-bold text-white transition-all hover:bg-gray-800 active:scale-95">
                    Checkout Now
                </button>
            </div>
        </section>
    )
}