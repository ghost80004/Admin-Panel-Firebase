import React, { useState } from "react";
import { FaPlus, FaBoxes, FaBoxOpen } from "react-icons/fa";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../Firebase/FireStore.js";

export default function AdminPanel() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState(0);
  const [rating, setRating] = useState(0);
  const [dec, setDec] = useState("");
  const [imgUrl, setImgURl] = useState("");




  const handleAddProduct = async (e) => {
    e.preventDefault();

    if (
      title.trim() === "" ||
      dec.trim() === "" ||
      imgUrl.trim() === "" ||
      price <= 0 ||
      rating < 1 ||
      rating > 5
    )
      return alert("⚠️ Please enter valid details!");

    try {
      await addDoc(collection(db, "Products"), {
        title,
        price,
        rating,
        dec,
        imgUrl,
      });

      alert("✅ Product added successfully!");
      setTitle("");
      setPrice(0);
      setRating(0);
      setDec("");
      setImgURl("");
    } catch (error) {
      console.error("Error adding document: ", error);
      alert("❌ Error adding product!");
    }
  };

  return (
    <div className="h-screen overflow-y-auto bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 p-6 sm:p-10">
      {/* ================= HEADER ================= */}
    
      {/* ================= FORM ================= */}
      <div className="max-w-xl mx-auto p-6 sm:p-8 rounded-2xl shadow-lg bg-white/90 backdrop-blur-xl border border-gray-200">
        <h2 className="mb-6 text-xl sm:text-2xl font-bold text-gray-800">
          ➕ Add Product
        </h2>

        <form className="grid gap-5 sm:gap-6" onSubmit={handleAddProduct}>
          {/* Title */}
          <div className="flex flex-col">
            <label className="mb-1 text-gray-700 font-medium">Product Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              type="text"
              placeholder="Enter product title"
              className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>

          {/* Price */}
          <div className="flex flex-col">
            <label className="mb-1 text-gray-700 font-medium">Price</label>
            <input
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              type="number"
              placeholder="Enter price in ₹"
              className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          {/* Rating */}
          <div className="flex flex-col">
            <label className="mb-1 text-gray-700 font-medium">Rating</label>
            <input
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              type="number"
              placeholder="1 to 5 stars"
              className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
            />
          </div>

          {/* Description */}
          <div className="flex flex-col">
            <label className="mb-1 text-gray-700 font-medium">Description</label>
            <textarea
              value={dec}
              onChange={(e) => setDec(e.target.value)}
              placeholder="Write a brief description"
              rows="3"
              className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition resize-none"
            ></textarea>
          </div>

          {/* Image URL */}
          <div className="flex flex-col">
            <label className="mb-1 text-gray-700 font-medium">Image URL</label>
            <input
              value={imgUrl}
              onChange={(e) => setImgURl(e.target.value)}
              type="url"
              placeholder="Paste image link"
              className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="flex items-center justify-center gap-2 px-4 py-3 text-lg font-semibold text-white rounded-xl shadow-md bg-gradient-to-r from-indigo-600 to-blue-600 hover:scale-105 hover:shadow-lg hover:from-indigo-700 hover:to-blue-700 transition"
          >
            <FaPlus /> Add Product
          </button>
        </form>
      </div>
    </div>
  );
}
