import React from "react";
import ProductList from "./components/ProductList";
import "./index.css";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <h1 className="text-2xl font-bold text-indigo-600" color="blue">
          My Store
        </h1>
      </header>

      <main>
        <ProductList />
      </main>
    </div>
  );
};

export default App
