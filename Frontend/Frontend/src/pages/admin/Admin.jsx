import Sidebar from "../../sidebar/sidebar.jsx";

function AdminDashboard() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ marginLeft: "220px", padding: "20px" }}>
        <h1>👑 Admin Dashboard</h1>
        <p>Welcome Admin</p>
      </div>
    </div>
  );
}

export default AdminDashboard;