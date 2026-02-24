
"use client";
import { useCartStore } from "@/lib/store";

import toast from "react-hot-toast"; // npm install react-hot-toast

export default function ProductCard({ product }) {
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAdd = () => {
    addToCart(product);
    toast.success(`${product.title} added to cart!`);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all p-4 border border-gray-100 group">
      <div className="overflow-hidden rounded-xl h-48">
        <img src={product.img} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
      </div>
      <div className="mt-4">
        <h3 className="text-lg font-bold">{product.title}</h3>
        <p className="text-orange-600 font-bold text-xl mt-1">${product.prices[0]}</p>
        <button 
          onClick={handleAdd}
          className="w-full mt-4 bg-gray-900 text-white py-3 rounded-xl hover:bg-orange-600 transition font-bold"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}