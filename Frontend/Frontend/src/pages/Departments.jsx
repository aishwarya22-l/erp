import { useEffect, useState } from "react";
import Sidebar from "../sidebar/sidebar.jsx";
import { fetchDepartments, createDepartment } from "../api.js";

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDepartments = async () => {
    try {
      setLoading(true);
      const data = await fetchDepartments();
      setDepartments(data);
    } catch (err) {
      setError(err.message || "Unable to load departments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createDepartment({ name });
      setName("");
      await loadDepartments();
    } catch (err) {
      setError(err.message || "Failed to create department");
    }
  };

  return (
    <div className="page-shell" style={{ display: "flex" }}>
      <Sidebar />
      <main className="page-main" style={{ marginLeft: 240, padding: 24 }}>
        <h1>Departments</h1>
        {error && <div className="text-danger">{error}</div>}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 24 }}>
          <section className="card p-3">
            <h2>Department list</h2>
            {loading ? (
              <p>Loading...</p>
            ) : (
              <ul>
                {departments.map((department) => (
                  <li key={department.id}>{department.name}</li>
                ))}
              </ul>
            )}
          </section>

          <section className="card p-3">
            <h2>Create department</h2>
            <form onSubmit={handleSubmit}>
              <label>Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} required />
              <button className="btn btn-primary" type="submit">Create Department</button>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}
