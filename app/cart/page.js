

"use client";
import { useState } from "react";
import { useCartStore } from "@/lib/store";
import { Trash2, Plus, Minus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const { products, totalPrice, removeFromCart, resetCart } = useCartStore();
  const router = useRouter();

  // ১. স্টেট ম্যানেজমেন্ট
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
  });

  // ইনপুট হ্যান্ডলার
  const handleChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  // ২. ফাইনাল চেকআউট হ্যান্ডলার (অর্ডার এবং ইউজার ডিটেইলস ডাটাবেজে সেভ করা)
  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // আপনার স্কিমা অনুযায়ী ডাটা অবজেক্ট তৈরি
    const orderData = {
      customer: {
        name: customer.name,
        phone: customer.phone,
        address: customer.address,
      },
      products: products.map((item) => ({
        id: item._id,
        title: item.title,
        quantity: item.quantity,
        price: item.prices[0],
      })),
      total: totalPrice + 5, // ডেলিভারি ফি সহ
      status: "Pending",
    };

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      if (response.ok) {
        const savedOrder = await response.json();
        alert("Order Placed Successfully!");
        resetCart(); // কার্ট ক্লিয়ার করা
        router.push(`/orders/${savedOrder._id}`); // ইউজারকে অর্ডার ডিটেইলস পেজে নিয়ে যাওয়া (ঐচ্ছিক)
      } else {
        const errorData = await response.json();
        alert("Error: " + errorData.message);
      }
    } catch (error) {
      console.error("Checkout Error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // কার্ট খালি থাকলে যা দেখাবে
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h2 className="text-2xl font-bold text-gray-500">Your cart is empty</h2>
        <Link href="/" className="mt-4 bg-orange-500 text-white px-6 py-2 rounded-full">
          Go to Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-10">
      
      {/* Left: Product List */}
      <div className="lg:col-span-2">
        <h1 className="text-3xl font-black mb-8">Your Order</h1>
        <div className="space-y-4">
          {products.map((item) => (
            <div key={item._id} className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border">
              <div className="flex items-center gap-4">
                <img src={item.img} className="w-20 h-20 object-cover rounded-xl" alt={item.title} />
                <div>
                  <h3 className="font-bold text-lg">{item.title}</h3>
                  <p className="text-orange-600 font-bold">${item.prices[0]}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="flex items-center bg-gray-100 rounded-lg px-2 text-sm">
                  <span className="px-4 font-bold">Qty: {item.quantity}</span>
                </div>
                <button onClick={() => removeFromCart(item._id)} className="text-red-400 hover:text-red-600">
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Summary or Shipping Form */}
      <div className="bg-white p-6 rounded-3xl shadow-lg border h-fit sticky top-24">
        {!showForm ? (
          <>
            <h2 className="text-xl font-bold mb-4">Summary</h2>
            <div className="space-y-3 border-b pb-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${totalPrice}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                <span>$5.00</span>
              </div>
            </div>
            <div className="flex justify-between text-xl font-black py-4">
              <span>Total</span>
              <span>${totalPrice + 5}</span>
            </div>
            <button 
              onClick={() => setShowForm(true)}
              className="w-full bg-orange-500 text-white py-4 rounded-2xl font-bold text-lg hover:bg-orange-600 transition"
            >
              Checkout Now
            </button>
          </>
        ) : (
          <form onSubmit={handleOrderSubmit} className="space-y-4">
            <h2 className="text-xl font-bold mb-4 text-orange-600">Delivery Details</h2>
            <div className="space-y-3">
              <input
                required
                type="text"
                name="name"
                placeholder="Full Name"
                value={customer.name}
                onChange={handleChange}
                className="w-full p-3 border rounded-xl focus:outline-orange-500"
              />
              <input
                required
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={customer.phone}
                onChange={handleChange}
                className="w-full p-3 border rounded-xl focus:outline-orange-500"
              />
              <textarea
                required
                name="address"
                placeholder="Full Delivery Address"
                value={customer.address}
                onChange={handleChange}
                className="w-full p-3 border rounded-xl focus:outline-orange-500"
                rows="3"
              />
            </div>

            <div className="pt-4">
              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-green-700 transition disabled:bg-gray-400"
              >
                {loading ? "Processing..." : `Confirm Order ($${totalPrice + 5})`}
              </button>
              <button 
                type="button" 
                onClick={() => setShowForm(false)}
                className="w-full mt-3 text-gray-500 font-medium hover:underline"
              >
                Go Back to Summary
              </button>
            </div>
          </form>
        )}
        
        {!showForm && (
            <button onClick={resetCart} className="w-full mt-4 text-red-400 text-sm hover:underline">
              Clear Cart
            </button>
        )}
      </div>
    </div>
  );
}