import { useEffect, useState } from "react";
import Sidebar from "../sidebar/sidebar.jsx";
import { fetchDashboardSummary } from "../api.js";

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await fetchDashboardSummary();
        setSummary(data);
      } catch (err) {
        setError(err.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="page-shell" style={{ display: "flex" }}>
      <Sidebar />
      <main className="page-main" style={{ marginLeft: 240, padding: 24 }}>
        <h1>Dashboard</h1>
        {loading && <p>Loading dashboard...</p>}
        {error && <p className="text-danger">{error}</p>}
        {summary && (
          <div className="grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
            <div className="card p-3">
              <h4>Total Employees</h4>
              <p className="h1">{summary.totalEmployees}</p>
            </div>
            <div className="card p-3">
              <h4>Total Orders</h4>
              <p className="h1">{summary.totalOrders}</p>
            </div>
            <div className="card p-3">
              <h4>Total Tasks</h4>
              <p className="h1">{summary.totalTasks}</p>
            </div>
            <div className="card p-3">
              <h4>Total Revenue</h4>
              <p className="h1">${summary.totalRevenue.toFixed(2)}</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
