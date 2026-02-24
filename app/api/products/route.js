
// import dbConnect from "@/lib/db";
// import Product from "@/models/Product";
// import { NextResponse } from "next/server";

// export async function POST(req) {

//   try {
//     await dbConnect();
//     const body = await req.json();
//     const newProduct = await Product.create(body);
//     return NextResponse.json(newProduct, { status: 201 });
//   } catch (err) {
//     return NextResponse.json({ error: err.message }, { status: 500 });
//   }
// }



import dbConnect from "@/lib/db";
import Product from "@/models/Product";
import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.API_SECRET_KEY,
});

export async function POST(req) {
  try {
    await dbConnect();
    
    // Parse the body sent from your Admin Frontend form
    const body = await req.json();

    /* Expected body structure:
       {
         title: "Product Name",
         desc: "Description text",
         img: "https://res.cloudinary.com/...", // URL from Frontend upload
         prices: [10, 20, 30],
         category: "pizza"
       }
    */

    const newProduct = await Product.create(body);
    
    return NextResponse.json(newProduct, { status: 201 });
  } catch (err) {
    console.error("Product Creation Error:", err);
    return NextResponse.json(
      { error: "Failed to create product", details: err.message }, 
      { status: 500 }
    );
  }
}

// Optional: GET method to show products on the frontend
export async function GET() {
  try {
    await dbConnect();
    const products = await Product.find().sort({ createdAt: -1 });
    return NextResponse.json(products, { status: 200 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

