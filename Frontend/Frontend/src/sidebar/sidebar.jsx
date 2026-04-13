import { NavLink } from "react-router-dom";
import "./sidebar.css";

function Sidebar() {
  const role = localStorage.getItem("role"); // get role

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">ERP System</div>

      <nav className="sidebar-nav">

        {/* COMMON */}
        <NavLink to="/dashboard">Dashboard</NavLink>

        {/* ADMIN ONLY */}
        {role === "admin" && (
          <>
            <NavLink to="/employees">Employees</NavLink>
            <NavLink to="/finance">Finance</NavLink>
            <NavLink to="/procurement">Procurement</NavLink>
            <NavLink to="/inventory">Inventory</NavLink>
            <NavLink to="/tasks">Tasks</NavLink>
          </>
        )}

        {/* HR ONLY */}
        {role === "hr" && (
          <>
            <NavLink to="/employees">Employees</NavLink>
          </>
        )}

        {/* FINANCE ONLY */}
        {role === "finance" && (
          <>
            <NavLink to="/finance">Finance</NavLink>
          </>
        )}

      </nav>
    </aside>
  );
}

export default Sidebar;