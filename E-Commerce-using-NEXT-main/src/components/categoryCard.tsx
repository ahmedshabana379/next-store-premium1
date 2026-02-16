import Link from 'next/link'
import React from 'react'

export default function CategoryCard({ category }: any) {
  return (
    <Link
      href={`/categories/productsByCategory/${category}`}
      className="group flex h-24 w-full items-center justify-center rounded-3xl border border-gray-100 bg-[#f9f9f9] px-6 transition-all duration-300 hover:bg-black hover:shadow-xl hover:-translate-y-1"
    >
      <span className="truncate text-center text-sm font-bold capitalize text-gray-800 transition-colors duration-300 group-hover:text-white">
        {category}
      </span>
    </Link>
  )
}
