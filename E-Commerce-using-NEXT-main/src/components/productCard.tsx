import Image from 'next/image'
import React from 'react'
import ProductCartBtn from './productCartBtn'

export default function ProductCard({ product }: any) {
    return (
        <div className="group flex flex-col overflow-hidden rounded-[2.5rem] border border-gray-100 bg-white transition-all duration-500 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-2">
            <div className="relative aspect-square w-full overflow-hidden bg-[#fbfbfb]">
                <img
                    src={product.images[0]}
                    alt={product.title}
                    className="h-full w-full object-contain p-8 transition duration-700 group-hover:scale-110"
                />
            </div>
            
            <div className="flex flex-1 flex-col justify-between gap-2 p-6">
                <div>
                    <div className="line-clamp-1 text-base font-bold text-gray-900">
                        {product.title}
                    </div>
                    <div className="mt-1 flex items-center gap-3">
                        <span className="text-lg font-black text-black">
                            ${product.price}
                        </span>
                        {product.rating && (
                            <span className="text-[12px] font-medium text-gray-400">
                                ★ {product.rating}
                            </span>
                        )}
                    </div>
                </div>

                <div className="pt-4">
                    <ProductCartBtn id={Number(product?.id ?? "1")} title={product?.title ?? "Unknown Product"} />
                </div>
            </div>
        </div>
    )
}