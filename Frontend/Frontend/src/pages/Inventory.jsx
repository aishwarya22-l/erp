import { useEffect, useState } from "react";
import Sidebar from "../sidebar/sidebar.jsx";
import { fetchInventory, createInventoryItem, fetchVendors } from "../api.js";

export default function Inventory() {
  const [items, setItems] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [form, setForm] = useState({ product_name: "", quantity: "", price: "", vendor_id: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      setLoading(true);
      const [inventoryData, vendorData] = await Promise.all([fetchInventory(), fetchVendors()]);
      setItems(inventoryData);
      setVendors(vendorData);
    } catch (err) {
      setError(err.message || "Unable to load inventory");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createInventoryItem({
        vendor_id: form.vendor_id || null,
        product_name: form.product_name,
        quantity: parseInt(form.quantity, 10),
        price: parseFloat(form.price),
      });
      setForm({ product_name: "", quantity: "", price: "", vendor_id: "" });
      await loadData();
    } catch (err) {
      setError(err.message || "Failed to add inventory item");
    }
  };

  return (
    <div className="page-shell" style={{ display: "flex" }}>
      <Sidebar />
      <main className="page-main" style={{ marginLeft: 240, padding: 24 }}>
        <h1>Inventory</h1>
        {error && <div className="text-danger">{error}</div>}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 24 }}>
          <section className="card p-3">
            <h2>Products</h2>
            {loading ? (
              <p>Loading...</p>
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Vendor</th>
                    <th>Stock</th>
                    <th>Price</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id}>
                      <td>{item.product_name}</td>
                      <td>{item.vendor_name || "-"}</td>
                      <td>{item.quantity}</td>
                      <td>${Number(item.price).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>

          <section className="card p-3">
            <h2>Add product</h2>
            <form onSubmit={handleSubmit}>
              <label>Product Name</label>
              <input name="product_name" value={form.product_name} onChange={handleChange} required />
              <label>Vendor</label>
              <select name="vendor_id" value={form.vendor_id} onChange={handleChange}>
                <option value="">Select vendor</option>
                {vendors.map((vendor) => (
                  <option key={vendor.id} value={vendor.id}>{vendor.name}</option>
                ))}
              </select>
              <label>Quantity</label>
              <input name="quantity" type="number" value={form.quantity} onChange={handleChange} required />
              <label>Price</label>
              <input name="price" type="number" step="0.01" value={form.price} onChange={handleChange} required />
              <button className="btn btn-primary" type="submit">Add Product</button>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}
