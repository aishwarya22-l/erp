import { useEffect, useState } from "react";
import Sidebar from "../sidebar/sidebar.jsx";
import { fetchRoles, createRole } from "../api.js";

export default function Roles() {
  const [roles, setRoles] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadRoles = async () => {
    try {
      setLoading(true);
      const data = await fetchRoles();
      setRoles(data);
    } catch (err) {
      setError(err.message || "Unable to load roles");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRoles();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createRole({ name });
      setName("");
      await loadRoles();
    } catch (err) {
      setError(err.message || "Failed to create role");
    }
  };

  return (
    <div className="page-shell" style={{ display: "flex" }}>
      <Sidebar />
      <main className="page-main" style={{ marginLeft: 240, padding: 24 }}>
        <h1>Roles</h1>
        {error && <div className="text-danger">{error}</div>}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 24 }}>
          <section className="card p-3">
            <h2>Role list</h2>
            {loading ? (
              <p>Loading...</p>
            ) : (
              <ul>
                {roles.map((role) => (
                  <li key={role.id}>{role.name}</li>
                ))}
              </ul>
            )}
          </section>

          <section className="card p-3">
            <h2>Create role</h2>
            <form onSubmit={handleSubmit}>
              <label>Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} required />
              <button className="btn btn-primary" type="submit">Create Role</button>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}
