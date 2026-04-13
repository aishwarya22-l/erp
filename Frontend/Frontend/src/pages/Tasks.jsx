import { useEffect, useState } from "react";
import Sidebar from "../sidebar/sidebar.jsx";
import { fetchTasks, createTask } from "../api.js";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: "", assigned_to: "", status: "pending" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTasks = async () => {
    try {
      setLoading(true);
      const data = await fetchTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message || "Unable to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createTask({
        title: form.title,
        assigned_to: form.assigned_to ? Number(form.assigned_to) : null,
        status: form.status,
      });
      setForm({ title: "", assigned_to: "", status: "pending" });
      await loadTasks();
    } catch (err) {
      setError(err.message || "Failed to create task");
    }
  };

  return (
    <div className="page-shell" style={{ display: "flex" }}>
      <Sidebar />
      <main className="page-main" style={{ marginLeft: 240, padding: 24 }}>
        <h1>Tasks</h1>
        {error && <div className="text-danger">{error}</div>}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 24 }}>
          <section className="card p-3">
            <h2>Task list</h2>
            {loading ? (
              <p>Loading...</p>
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Assigned</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((task) => (
                    <tr key={task.id}>
                      <td>{task.title}</td>
                      <td>{task.assigned_name || "-"}</td>
                      <td>{task.status}</td>
                      <td>{new Date(task.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>

          <section className="card p-3">
            <h2>Add task</h2>
            <form onSubmit={handleSubmit}>
              <label>Title</label>
              <input name="title" value={form.title} onChange={handleChange} required />
              <label>Assigned user ID</label>
              <input name="assigned_to" value={form.assigned_to} onChange={handleChange} placeholder="user id" />
              <label>Status</label>
              <select name="status" value={form.status} onChange={handleChange}>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
              <button className="btn btn-primary" type="submit">Create Task</button>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}
