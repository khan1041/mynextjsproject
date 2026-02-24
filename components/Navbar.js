

"use client"; // Required for hooks
import Link from 'next/link';
import { ShoppingCart, Menu, User } from 'lucide-react';
import { useCartStore } from '@/lib/store'; // Import your store

export default function Navbar() {
  // Access the total quantity from our Zustand store
  const totalQuantity = useCartStore((state) => state.totalQuantity);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-orange-500 p-2 rounded-xl text-white font-black text-xl">D</div>
          <span className="text-2xl font-bold tracking-tight text-gray-900">
            Sohoj<span className="text-orange-500">kinakata</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 font-medium text-gray-600">
          <Link href="/" className="hover:text-orange-500 transition">Menu</Link>
          <Link href="/orders" className="hover:text-orange-500 transition">Track Order</Link>
          <Link href="/admin" className="hover:text-orange-500 transition text-xs bg-gray-100 px-3 py-1 rounded-full text-gray-400">Admin</Link>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-full text-gray-600">
            <User size={24} />
          </button>
          
          <Link href="/cart" className="relative p-2 bg-orange-100 text-orange-600 rounded-full hover:bg-orange-200 transition">
            <ShoppingCart size={24} />
            {/* Dynamic Badge */}
            {totalQuantity > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white animate-in zoom-in">
                {totalQuantity}
              </span>
            )}
          </Link>

          <button className="md:hidden p-2">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
}