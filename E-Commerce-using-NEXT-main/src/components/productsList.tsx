"use client"
import React from 'react'
import ProductCard from './productCard';
import Filter from './Filter';
import { useQuery } from '@tanstack/react-query';

export default function ProductsList({ filteredValue }: any) {
    const query = useQuery({
        queryKey: ["products", filteredValue],
        queryFn: async () => {
            const response = await fetch('/api/products')
            return response.json()
        }
    })

    let filteredProducts: any[] = [];

    if (filteredValue === "all") {
        filteredProducts = query.data?.products || [];
    }
    else if (filteredValue === "cheap") {
        filteredProducts = query.data?.products.filter((product: any) => product.price <= 4.99) || [];
    }
    else if (filteredValue === "medium") {
        filteredProducts = query.data?.products.filter(
            (product: any) => product.price > 4.99 && product.price <= 9.99,
        ) || [];
    }
    else if (filteredValue === "expensive") {
        filteredProducts = query.data?.products.filter((product: any) => product.price > 9.99) || [];
    }
    console.log(filteredValue);

    console.log(filteredProducts);

    return (
        <>
            <Filter />
            {/* <div className="grid grid-cols-4 gap-4 justify-items-center pt-8">
                {filteredProducts.map((product: any) => <ProductCard key={product.id} product={product} />)} */}
            <div className="mt-6 grid grid-cols-1 gap-5 justify-items-center sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredProducts.map((product: any) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </>
    )
}
