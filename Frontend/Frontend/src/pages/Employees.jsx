import { useEffect, useState } from "react";
import Sidebar from "../sidebar/sidebar.jsx";
import { fetchEmployees, createEmployee, deleteEmployee, fetchDepartments, fetchRoles } from "../api.js";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [roles, setRoles] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", department_id: "", role_id: "", salary: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      setLoading(true);
      const [employeeData, departmentData, roleData] = await Promise.all([
        fetchEmployees(),
        fetchDepartments(),
        fetchRoles(),
      ]);
      setEmployees(employeeData);
      setDepartments(departmentData);
      setRoles(roleData);
    } catch (err) {
      setError(err.message || "Unable to load employees");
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
      await createEmployee({
        name: form.name,
        email: form.email,
        department_id: form.department_id ? Number(form.department_id) : null,
        role_id: form.role_id ? Number(form.role_id) : null,
        salary: parseFloat(form.salary),
      });
      setForm({ name: "", email: "", department_id: "", role_id: "", salary: "" });
      await loadData();
    } catch (err) {
      setError(err.message || "Failed to add employee");
    }
  };

  const handleRemove = async (id) => {
    await deleteEmployee(id);
    await loadData();
  };

  return (
    <div className="page-shell" style={{ display: "flex" }}>
      <Sidebar />
      <main className="page-main" style={{ marginLeft: 240, padding: 24 }}>
        <h1>Employees</h1>
        {error && <div className="text-danger">{error}</div>}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 24 }}>
          <section>
            <div className="card p-3">
              <h2>Employee list</h2>
              {loading ? (
                <p>Loading...</p>
              ) : (
                <table className="table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Department</th>
                      <th>Role</th>
                      <th>Salary</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {employees.map((employee) => (
                      <tr key={employee.id}>
                        <td>{employee.name}</td>
                        <td>{employee.email}</td>
                        <td>{employee.department_name || "-"}</td>
                        <td>{employee.role_name || "-"}</td>
                        <td>${Number(employee.salary).toFixed(2)}</td>
                        <td>
                          <button className="btn btn-sm btn-danger" onClick={() => handleRemove(employee.id)}>
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </section>

          <section className="card p-3">
            <h2>Add employee</h2>
            <form onSubmit={handleSubmit}>
              <label>Name</label>
              <input name="name" value={form.name} onChange={handleChange} required />
              <label>Email</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} required />
              <label>Department</label>
              <select name="department_id" value={form.department_id} onChange={handleChange}>
                <option value="">Select department</option>
                {departments.map((department) => (
                  <option key={department.id} value={department.id}>{department.name}</option>
                ))}
              </select>
              <label>Role</label>
              <select name="role_id" value={form.role_id} onChange={handleChange}>
                <option value="">Select role</option>
                {roles.map((role) => (
                  <option key={role.id} value={role.id}>{role.name}</option>
                ))}
              </select>
              <label>Salary</label>
              <input name="salary" type="number" value={form.salary} onChange={handleChange} required />
              <button className="btn btn-primary" type="submit">Add Employee</button>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}
