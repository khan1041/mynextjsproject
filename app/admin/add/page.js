

"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Upload, X } from "lucide-react";

export default function AddProduct() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("pizza");
  const [uploading, setUploading] = useState(false);
  const router = useRouter();

  const handleImageChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please upload an image");
    setUploading(true);

    try {
      // ১. Cloudinary-তে ছবি আপলোড
      const data = new FormData();
      data.append("file", file);
      
      // আপনার তৈরি করা Unsigned Preset নাম এখানে দিন (যেমন 'delivery_app')
      data.append("upload_preset", "delivery_app"); 

      const uploadRes = await fetch(
        `https://api.cloudinary.com/v1_1/dgzbxc1df/image/upload`,
        { method: "POST", body: data }
      );
      
      const uploadData = await uploadRes.json();
      
      if (!uploadRes.ok) throw new Error(uploadData.error.message);

      const imageUrl = uploadData.secure_url;

      // ২. আপনার নিজের API-তে ডেটা পাঠানো
      const newProduct = {
        title,
        desc,
        img: imageUrl,
        prices: [Number(price)],
        category,
      };

      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProduct),
      });

      if (res.ok) {
        alert("Product Created Successfully!");
        router.push("/admin");
        router.refresh();
      }
    } catch (err) {
      console.error("Submission Error:", err);
      alert("Error: " + err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    // ... আপনার বাকি UI কোড আগের মতোই থাকবে
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Add New Product</h1>
      <form onSubmit={handleCreate} className="space-y-4 bg-white p-6 rounded-2xl shadow-sm border">
        {/* Image Upload Section */}
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-700">Product Image</label>
          {preview ? (
            <div className="relative w-full h-48 mb-4">
              <img src={preview} alt="Preview" className="w-full h-full object-cover rounded-xl" />
              <button 
                type="button"
                onClick={() => {setFile(null); setPreview(null);}}
                className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full shadow-lg"
              >
                <X size={18} />
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-center w-full">
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition">
                <Upload className="text-gray-400" />
                <span className="text-sm text-gray-400 mt-2 text-center px-4">Click to upload image</span>
                <input type="file" className="hidden" onChange={handleImageChange} required />
              </label>
            </div>
          )}
        </div>

        {/* Inputs Section */}
        <input
          type="text"
          placeholder="Product Title"
          className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-orange-500 outline-none"
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Description"
          className="w-full p-3 border rounded-xl h-24 focus:ring-2 focus:ring-orange-500 outline-none"
          onChange={(e) => setDesc(e.target.value)}
          required
        />
        <div className="grid grid-cols-2 gap-4">
          <input
            type="number"
            placeholder="Price"
            className="w-full p-3 border rounded-xl outline-none"
            onChange={(e) => setPrice(e.target.value)}
            required
          />
          <select 
            className="p-3 border rounded-xl bg-white outline-none"
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="pizza">Pizza</option>
            <option value="burger">Burger</option>
            <option value="drinks">Drinks</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={uploading}
          className={`w-full py-4 rounded-xl font-bold text-white transition ${
            uploading ? "bg-gray-400" : "bg-orange-600 hover:bg-orange-700"
          }`}
        >
          {uploading ? "Processing..." : "Create Product"}
        </button>
      </form>
    </div>
  );
}