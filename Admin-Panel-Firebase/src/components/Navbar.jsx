import React from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  return (
    <nav className="bg-gray-800 text-white px-6 py-4 flex justify-between items-center shadow-lg">
      <h2 className="text-2xl font-bold tracking-wide">Admin Panel</h2>

      <div className="flex gap-6">
        <Link
          to="/"
          className={`px-3 py-2 rounded-md font-medium transition-colors ${
            location.pathname === "/"
              ? "bg-indigo-600 text-white"
              : "text-gray-300 hover:bg-indigo-500 hover:text-white"
          }`}
        >
          Dashboard
        </Link>
        <Link
          to="/products"
          className={`px-3 py-2 rounded-md font-medium transition-colors ${
            location.pathname === "/products"
              ? "bg-indigo-600 text-white"
              : "text-gray-300 hover:bg-indigo-500 hover:text-white"
          }`}
        >
          Products
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
