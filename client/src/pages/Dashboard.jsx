import { useEffect, useState } from "react";
import { fetchProducts } from "../services/api";

const Dashboard = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  return (
    <div className="min-h-screen bg-green-100 text-black p-10">

      <div className="mb-10">
        <h1 className="text-5xl font-bold mb-2">
          Inventory Dashboard
        </h1>

        <p className="text-green-900">
          Manage products and categories
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-10">

        <div className="bg-green-200 p-6 rounded-2xl shadow-md">
          <h2 className="text-green-900 mb-2">
            Total Products
          </h2>

          <p className="text-4xl font-bold">
            {products.length}
          </p>
        </div>

        <div className="bg-green-200 p-6 rounded-2xl shadow-md">
          <h2 className="text-green-900 mb-2">
            Categories
          </h2>

          <p className="text-4xl font-bold">
            3
          </p>
        </div>

        <div className="bg-green-200 p-6 rounded-2xl shadow-md">
          <h2 className="text-green-900 mb-2">
            Inventory Value
          </h2>

          <p className="text-4xl font-bold">
            €
            {products
              .reduce((acc, product) => acc + Number(product.price), 0)
              .toFixed(2)}
          </p>
        </div>

      </div>

      <div className="bg-green-200 rounded-2xl shadow-md overflow-hidden">

        <table className="w-full">

          <thead className="bg-green-300">
            <tr>
              <th className="text-left p-4">Product</th>
              <th className="text-left p-4">Category</th>
              <th className="text-left p-4">Price</th>
              <th className="text-left p-4">Stock</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr
                key={product.id}
                className="border-t border-green-300 hover:bg-green-300/40 transition"
              >
                <td className="p-4 font-medium">
                  {product.name}
                </td>

                <td className="p-4">
                  {product.category}
                </td>

                <td className="p-4">
                  €{product.price}
                </td>

                <td className="p-4">
                  {product.stock}
                </td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Dashboard;