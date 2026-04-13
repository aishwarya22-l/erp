import { NavLink } from "react-router-dom";
import "./sidebar.css";

function Sidebar() {
  const role = localStorage.getItem("role"); // get role

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">ERP System</div>

      <nav className="sidebar-nav">

        <NavLink to="/dashboard">Dashboard</NavLink>

        {(role === "admin" || role === "hr") && <NavLink to="/employees">Employees</NavLink>}
        {role === "admin" && <NavLink to="/departments">Departments</NavLink>}
        {role === "admin" && <NavLink to="/roles">Roles</NavLink>}
        {(role === "admin" || role === "finance") && <NavLink to="/finance">Finance</NavLink>}
        {(role === "admin" || role === "procurement") && <NavLink to="/inventory">Inventory</NavLink>}
        {(role === "admin" || role === "procurement") && <NavLink to="/vendors">Vendors</NavLink>}
        {(role === "admin" || role === "procurement") && <NavLink to="/procurement">Procurement</NavLink>}
        {(role === "admin" || role === "hr") && <NavLink to="/tasks">Tasks</NavLink>}
        <NavLink to="/logout">Logout</NavLink>

      </nav>
    </aside>
  );
}

export default Sidebar;