

import dbConnect from "@/lib/db";
import Product from "@/models/Product";
import ProductCard from "@/components/page"
export default async function Home() {
  await dbConnect();
  const products = await Product.find();

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-12 px-4">
        <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-10">
          Our Delicious Menu
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((p) => (
            <ProductCard key={p._id} product={JSON.parse(JSON.stringify(p))} />
          ))}
        </div>
      </div>
    </main>
  );
}