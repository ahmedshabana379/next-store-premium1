import CategoriesList from '@/components/categoriesList';
import React, { Suspense } from 'react'
import Loading from '../loading';

export const metadata = {
  title: "Categories"
}

export default function Categories() {
  return (
    <section className="space-y-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-black">
          Categories
        </h1>
        <p className="text-sm text-slate-400">
          Browse products by category and discover new collections.
        </p>
      </header>
      <Suspense fallback={<Loading />}>
        <CategoriesList />
      </Suspense>
    </section>
  )
}
