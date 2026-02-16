export function addToCart(productId: number, quantity: number) {
    return fetch('https://dummyjson.com/carts/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            userId: 1,
            products: [
                {
                    id: productId,
                    quantity: quantity,
                }
            ]
        })
    })
        .then(res => res.json());
}