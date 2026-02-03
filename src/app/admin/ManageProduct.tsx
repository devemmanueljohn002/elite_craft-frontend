import { useEffect, useState } from "react";
import { adminService, Product } from "../services/admin.service";

export function ManageProducts() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    adminService.getProducts().then(setProducts);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Manage Products</h1>

      <div className="overflow-x-auto bg-white rounded-xl shadow">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3">Category</th>
              <th className="p-3">Price</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t">
                <td className="p-3">{p.name}</td>
                <td className="p-3 text-center">{p.category}</td>
                <td className="p-3 text-center">₦{p.price.toLocaleString()}</td>
                <td className="p-3 text-center">{p.stock}</td>
                <td className="p-3 text-center">
                  <button className="text-red-600 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

