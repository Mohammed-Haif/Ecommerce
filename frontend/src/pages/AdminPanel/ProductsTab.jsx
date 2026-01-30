import React, { useContext, useState } from "react";
import { AdminContext } from "../../components/Context/AdminContext";
import ProductForm from "./ProductForm";
import './AdminPanel.css';

const ProductsTab = () => {
  const { products, deleteProduct } = useContext(AdminContext);
  const [editingProduct, setEditingProduct] = useState(null);

  return (
    <div>
      <h2>Products Management</h2>
      <ProductForm editingProduct={editingProduct} onCancel={() => setEditingProduct(null)} />
      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Image</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price (₹)</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>
                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.name}
                    style={{ maxWidth: "80px", borderRadius: "4px" }}
                  />
                ) : (
                  "No Image"
                )}
              </td>
              <td>{p.name}</td>
              <td>{p.category}</td>
              <td>{p.price}</td>
              <td>
                <button onClick={() => setEditingProduct(p)}>✏️ Edit</button>
                <button onClick={() => deleteProduct(p.id)}>🗑️ Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductsTab;
