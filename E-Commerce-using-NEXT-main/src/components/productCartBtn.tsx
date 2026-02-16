"use client"
import { toast } from 'react-toastify';

export default function ProductCartBtn({ id, title }: any) {

    async function addToCart(id: number, title: string) {
        const data = await fetch('/api/cart/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                userId: 1,
                products: [
                    {
                        id: id,
                        quantity: 1,
                    }
                ]
            })
        })
        .then(res => res.json());
        
        toast.success(`Added ${title} to cart`, {
            position: "bottom-center",
            autoClose: 2000,
            hideProgressBar: true,
            theme: "dark"
        });
    }

    return (
        <button
            className="group relative inline-flex w-full items-center justify-center overflow-hidden rounded-full bg-black px-6 py-3 text-sm font-bold text-white transition-all hover:bg-gray-800 active:scale-95 cursor-pointer"
            onClick={() => { addToCart(id, title) }}
        >
            <span className="relative">Add to cart</span>
        </button>
    )
}
