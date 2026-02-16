export function getProducts() {
    return fetch('https://dummyjson.com/products')
        .then(res => res.json());
}
    
export async function getProductsByCategory(category: string) {
    const response = await fetch(`https://dummyjson.com/products/category/${category}`)
    const products = await response.json()
    return products;
}