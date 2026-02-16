import Image from 'next/image'
import React from 'react'

export default function CartItem({ product }: any) {
    return (
        <div className="flex w-full items-center justify-between gap-4 rounded-3xl border border-gray-100 bg-white p-5 transition-all hover:shadow-md">
            <div className="flex items-center gap-5">
                <div className="h-20 w-20 overflow-hidden rounded-2xl border border-gray-50 bg-[#fbfbfb]">
                    <Image 
                        src={product.thumbnail} 
                        alt={product.title} 
                        width={80} 
                        height={80} 
                        className="h-full w-full object-contain p-2" 
                    />
                </div>
                <div className="space-y-1">
                    <div className="text-base font-bold text-gray-900 line-clamp-1">
                        {product.title}
                    </div>
                    <div className="text-sm font-medium text-gray-400">
                        Unit price: ${product.price}
                    </div>
                </div>
            </div>
            <div className="flex items-center gap-6">
                <span className="text-sm font-semibold text-gray-500">
                    Qty: {product.quantity}
                </span>
                <span className="text-lg font-black text-black">
                    ${product.total}
                </span>
            </div>
        </div>
    )
}