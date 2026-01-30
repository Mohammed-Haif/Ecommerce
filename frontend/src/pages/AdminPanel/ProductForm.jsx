import React, { useState, useEffect, useContext } from "react";
import { AdminContext } from "../../components/Context/AdminContext";
import './AdminPanel.css';

const ProductForm = ({ editingProduct, onCancel }) => {
  const { addProduct, updateProduct, categories } = useContext(AdminContext);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    image: "",
    spec: ""
  });

  useEffect(() => {
    if (editingProduct) setFormData(editingProduct);
  }, [editingProduct]);

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    if (editingProduct) await updateProduct(formData);
    else await addProduct(formData);
    setFormData({ name: "", category: "", price: "", image: "", spec: "" });
    if (onCancel) onCancel();
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h3>{editingProduct ? "Edit Product" : "Add New Product"}</h3>

      <input name="name" placeholder="Product Name" value={formData.name} onChange={handleChange} required />

      <select name="category" value={formData.category} onChange={handleChange} required>
        <option value="">Select Category</option>
        {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
      </select>

      <input name="price" type="number" placeholder="Price" value={formData.price} onChange={handleChange} required />

      <input
        name="image"
        placeholder="Image URL"
        value={formData.image}
        onChange={handleChange}
      />
      {formData.image && (
        <img
          src={formData.image}
          alt="Preview"
          style={{ maxWidth: "120px", margin: "10px 0", borderRadius: "4px" }}
        />
      )}

      <textarea name="spec" placeholder="Specifications" value={formData.spec} onChange={handleChange}></textarea>

      <div className="form-actions">
        <button type="submit">💾 {editingProduct ? "Update" : "Save"}</button>
        {editingProduct && <button type="button" onClick={onCancel}>❌ Cancel</button>}
      </div>
    </form>
  );
};

export default ProductForm;
