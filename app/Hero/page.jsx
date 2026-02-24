

import Image from 'next/image';
import Link from 'next/link';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content: Text & CTAs */}
          <div className="text-center lg:text-left space-y-8 z-10">
            <div className="inline-block px-4 py-1.5 bg-green-100 text-green-700 font-semibold text-sm rounded-full tracking-wide uppercase">
              সহজ কেনাকাটা, সেরা দাম! (Easy Shopping, Best Price!)
            </div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight">
              Shop Smarter, <br />
              <span className="text-blue-600">Live Better</span> with Us.
            </h1>
            
            <p className="text-lg text-slate-600 max-w-xl mx-auto lg:mx-0">
              Discover thousands of premium products at your fingertips. From daily essentials to the latest trends, we make online shopping simple and fast.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link 
                href="/shop" 
                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 text-center"
              >
                Shop Now
              </Link>
              <Link 
                href="/offers" 
                className="px-8 py-4 bg-white border-2 border-green-500 text-green-600 hover:bg-green-50 font-bold rounded-lg transition-all duration-300 text-center"
              >
                View Offers
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="pt-8 flex items-center justify-center lg:justify-start space-x-6 text-slate-400">
              <div className="flex items-center space-x-2">
                <span className="text-sm">✓ Fast Delivery</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm">✓ Secure Payment</span>
              </div>
            </div>
          </div>

          {/* Right Content: Visual/Image */}
          <div className="relative flex justify-center lg:justify-end">
            {/* Background Decorative Circles */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
            
            <div className="relative w-full max-w-md md:max-w-lg">
              {/* This is a placeholder for a lifestyle image or your logo character */}
              <div className="bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 transform hover:scale-105 transition-transform duration-500">
                <Image 
                  src="/logo.jpg" // You can replace this with a lifestyle shopping photo
                  alt="Shohoj Kenakata Shopping" 
                  width={600} 
                  height={600} 
                  className="rounded-2xl"
                  priority
                />
              </div>
              
              {/* Floating Card Element */}
              <div className="absolute -bottom-6 -left-6 md:-left-12 bg-white p-4 rounded-xl shadow-xl border border-gray-50 flex items-center space-x-4 animate-bounce-slow">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">10k+ Orders</p>
                  <p className="text-xs text-slate-500">Delivered this month</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;