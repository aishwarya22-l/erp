import { useEffect, useState } from "react";
import Sidebar from "../sidebar/sidebar.jsx";
import { fetchOrders, createOrder, fetchVendors, fetchInventory } from "../api.js";

export default function Procurement() {
  const [orders, setOrders] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [form, setForm] = useState({ vendor_id: "", customer_name: "", customer_email: "", inventory_id: "", quantity: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      setLoading(true);
      const [ordersData, vendorsData, inventoryData] = await Promise.all([fetchOrders(), fetchVendors(), fetchInventory()]);
      setOrders(ordersData);
      setVendors(vendorsData);
      setInventory(inventoryData);
    } catch (err) {
      setError(err.message || "Unable to load procurement data");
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
      await createOrder({
        vendor_id: form.vendor_id || null,
        customer_name: form.customer_name,
        customer_email: form.customer_email,
        items: [
          {
            inventory_id: Number(form.inventory_id),
            quantity: Number(form.quantity),
          },
        ],
      });
      setForm({ vendor_id: "", customer_name: "", customer_email: "", inventory_id: "", quantity: "" });
      await loadData();
    } catch (err) {
      setError(err.message || "Failed to create procurement order");
    }
  };

  return (
    <div className="page-shell" style={{ display: "flex" }}>
      <Sidebar />
      <main className="page-main" style={{ marginLeft: 240, padding: 24 }}>
        <h1>Procurement</h1>
        {error && <div className="text-danger">{error}</div>}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 24 }}>
          <section className="card p-3">
            <h2>Purchase orders</h2>
            {loading ? (
              <p>Loading...</p>
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Vendor</th>
                    <th>Customer</th>
                    <th>Status</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td>{order.id}</td>
                      <td>{order.vendor || "-"}</td>
                      <td>{order.customer_name}</td>
                      <td>{order.status}</td>
                      <td>${Number(order.total_amount).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>

          <section className="card p-3">
            <h2>Create order</h2>
            <form onSubmit={handleSubmit}>
              <label>Vendor</label>
              <select name="vendor_id" value={form.vendor_id} onChange={handleChange}>
                <option value="">Select vendor</option>
                {vendors.map((vendor) => (
                  <option key={vendor.id} value={vendor.id}>{vendor.name}</option>
                ))}
              </select>
              <label>Customer Name</label>
              <input name="customer_name" value={form.customer_name} onChange={handleChange} required />
              <label>Customer Email</label>
              <input name="customer_email" type="email" value={form.customer_email} onChange={handleChange} required />
              <label>Product</label>
              <select name="inventory_id" value={form.inventory_id} onChange={handleChange} required>
                <option value="">Select product</option>
                {inventory.map((item) => (
                  <option key={item.id} value={item.id}>{item.product_name}</option>
                ))}
              </select>
              <label>Quantity</label>
              <input name="quantity" type="number" min="1" value={form.quantity} onChange={handleChange} required />
              <button className="btn btn-primary" type="submit">Create Order</button>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}
