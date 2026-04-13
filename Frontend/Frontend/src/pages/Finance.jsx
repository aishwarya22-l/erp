import { useEffect, useState } from "react";
import Sidebar from "../sidebar/sidebar.jsx";
import { fetchFinance, createFinanceRecord } from "../api.js";

export default function Finance() {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({ type: "income", amount: "", description: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadFinance = async () => {
    try {
      setLoading(true);
      const data = await fetchFinance();
      setRecords(data);
    } catch (err) {
      setError(err.message || "Unable to load finance records");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFinance();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createFinanceRecord({
        type: form.type,
        amount: parseFloat(form.amount),
        description: form.description,
      });
      setForm({ type: "income", amount: "", description: "" });
      await loadFinance();
    } catch (err) {
      setError(err.message || "Failed to add finance record");
    }
  };

  return (
    <div className="page-shell" style={{ display: "flex" }}>
      <Sidebar />
      <main className="page-main" style={{ marginLeft: 240, padding: 24 }}>
        <h1>Finance</h1>
        {error && <div className="text-danger">{error}</div>}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 24 }}>
          <section className="card p-3">
            <h2>Records</h2>
            {loading ? (
              <p>Loading...</p>
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Description</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {records.map((record) => (
                    <tr key={record.id}>
                      <td>{record.type}</td>
                      <td>${Number(record.amount).toFixed(2)}</td>
                      <td>{record.description}</td>
                      <td>{new Date(record.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>

          <section className="card p-3">
            <h2>Add record</h2>
            <form onSubmit={handleSubmit}>
              <label>Type</label>
              <select name="type" value={form.type} onChange={handleChange}>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
              <label>Amount</label>
              <input name="amount" type="number" value={form.amount} onChange={handleChange} required />
              <label>Description</label>
              <textarea name="description" value={form.description} onChange={handleChange} rows={4} />
              <button className="btn btn-primary" type="submit">Save Record</button>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}
