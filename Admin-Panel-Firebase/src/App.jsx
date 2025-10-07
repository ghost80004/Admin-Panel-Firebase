import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import AdminPanel from "./components/AdminPanel";
import ProductsPage from "./components/ProductPage";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<AdminPanel />} />
        <Route path="/products" element={<ProductsPage />} />
      </Routes>
    </div>
  );
}

export default App;
