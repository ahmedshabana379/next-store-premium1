"use client"
import React from 'react'
import CategoryCard from './categoryCard';
import { useQuery } from '@tanstack/react-query'

export default function CategoriesList() {
    const query = useQuery({
        queryKey: ["categories"],
        queryFn: async () => {
            const response = await fetch('/api/categories')
            return response.json()
        }
    })
    const categories = query.data || [];

    return (
        <div className="py-10">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
                {categories.map((category: any) => (
                    <CategoryCard key={category} category={category} />
                ))}
            </div>
        </div>
    );
}
