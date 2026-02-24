
"use client";
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/">
              <Image 
                src="/logo.jpg" // Ensure your logo is in the public folder
                alt="Shohoj Kenakata Logo" 
                width={120} 
                height={60} 
                className="cursor-pointer object-contain"
              />
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium transition">Home</Link>
            <Link href="/shop" className="text-gray-700 hover:text-blue-600 font-medium transition">Shop</Link>
            <Link href="/categories" className="text-gray-700 hover:text-blue-600 font-medium transition">Categories</Link>
            <Link href="/offers" className="text-gray-700 hover:text-blue-600 font-medium transition">Offers</Link>
          </div>

          {/* Right Side Icons */}
          <div className="hidden md:flex items-center space-x-5">
            <button className="text-gray-600 hover:text-blue-600">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <button className="relative text-gray-600 hover:text-green-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="absolute -top-2 -right-2 bg-green-500 text-white text-[10px] rounded-full px-1.5 py-0.5">0</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 focus:outline-none">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-2 pb-6 space-y-1">
            <Link href="/" className="block px-3 py-4 text-base font-medium text-gray-700 hover:bg-gray-50">Home</Link>
            <Link href="/shop" className="block px-3 py-4 text-base font-medium text-gray-700 hover:bg-gray-50">Shop</Link>
            <Link href="/categories" className="block px-3 py-4 text-base font-medium text-gray-700 hover:bg-gray-50">Categories</Link>
            <Link href="/offers" className="block px-3 py-4 text-base font-medium text-gray-700 hover:bg-gray-50">Offers</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;