import React from "react";
import { Routes, Route, Navigate  } from "react-router-dom";
// import HomePage from "./pages/HomePage";
import CartPage from "./pages/CartPage";
import PaymentPage from "./pages/PaymentPage";
import OrderPage from "./pages/OrderPage";
// import InvoicePage from "./pages/InvoicePage";
import ProductList from "./pages/ProductList";
import ProductDetails from "./pages/ProductDetails";

import { Toaster } from "react-hot-toast";

const App = () => {
  return (
      <div className="min-h-screen w-full bg-white text-gray-900">
       <div className="max-w-7xl mx-auto px-6 py-6">
        <Routes>
          <Route path="/" element={<ProductList />} />
          {/* <Route path="/home" element={<HomePage />} /> */}
          <Route path="/products" element={<Navigate to="/" />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/order" element={<OrderPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          {/* <Route path="/invoice" element={<InvoicePage />} /> */}
        </Routes>
      </div>

        <Toaster />
      </div>
    
  );
};

export default App;
