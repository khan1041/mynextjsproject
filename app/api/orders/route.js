

import dbConnect from "@/lib/db";
import Order from "@/models/Order";
import { NextResponse } from "next/server";

export async function POST(req) {
  await dbConnect();
  try {
    const body = await req.json();

    // ডাটাবেজে সেভ করার চেষ্টা
    const order = await Order.create(body);
    
    return NextResponse.json(order, { status: 201 });
  } catch (err) {
    console.error("Mongoose Error:", err);
    
    // ভ্যালিডেশন এরর হলে নির্দিষ্ট মেসেজ পাঠানো
    return NextResponse.json({ 
      message: "Order creation failed", 
      error: err.message 
    }, { status: 400 }); // 400 for validation errors
  }
}

export async function GET() {
  await dbConnect();
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    return NextResponse.json(orders);
  } catch (err) {
    return NextResponse.json({ message: "Error fetching orders" }, { status: 500 });
  }
}