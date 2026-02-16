import ProductCard from '@/components/productCard';
import { Suspense } from 'react';
import Loading from '../loading';
import ProductsList from '@/components/productsList';

export const metadata = {
  title: "Products"
}

export const revalidate = 15;

export default async function Products({searchParams}: any) {
  const { price } = await searchParams;
  console.log(price);
  
  const filteredValue = price ?? "all";
  console.log(filteredValue);
  

  return (
    <section className="space-y-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-black">
          Products
        </h1>
        <p className="text-sm text-slate-400">
          Shop as much as you can and filter items by price range.
        </p>
      </header>
      <Suspense fallback={<Loading />}>
        <ProductsList filteredValue={filteredValue} />
      </Suspense>
    </section>
    // <>
    //   <h1>These are all our products.</h1>
    //   <h4>Shop as much as you can!</h4>
    //   <Suspense fallback={<Loading />}>
    //     <ProductsList filteredValue={filteredValue} />
    //   </Suspense>
    // </>

  );
}
