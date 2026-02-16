"use client"
import ProductCard from '@/components/productCard'
import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'

export default function ProductsByCategory() {
    const params = useParams()
    const category = params.category as string

    const query = useQuery({
        queryKey: ["products", category],
        queryFn: async () => {
            const response = await fetch(`/api/products/${category}`)
            return response.json()
        }
    })

    const products = query.data || { products: [] };
    return (
        <section className="space-y-4">
            <header className="space-y-1">
                <h1 className="text-2xl font-semibold tracking-tight text-black capitalize">
                    {category}
                </h1>
                <p className="text-sm text-slate-400">
                    Products filtered by selected category.
                </p>
            </header>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 justify-center">
                {products.products.map((product: any) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </section>
    )
}
