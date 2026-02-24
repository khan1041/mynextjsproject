

import dbConnect from "@/lib/db";
import Product from "@/models/Product";

export default async function AdminDashboard() {
  await dbConnect();
  const products = await Product.find().lean();

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-blue-500 text-white p-6 rounded-xl shadow">
          <p>Total Products</p>
          <h2 className="text-4xl font-bold">{products.length}</h2>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4">Image</th>
              <th className="p-4">Title</th>
              <th className="p-4">Price</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item) => (
              <tr key={item._id} className="border-b hover:bg-gray-50">
                <td className="p-4">
                  <img src={item.img} className="w-12 h-12 rounded object-cover" alt="" />
                </td>
                <td className="p-4 font-medium">{item.title}</td>
                <td className="p-4">
                  <button className="text-red-500 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}