import { NavLink } from "react-router-dom";
import "./sidebar.css";

function Sidebar() {
  return (
    <aside className="erp-sidebar">
      <div className="sidebar-brand">ERP System</div>
      <nav className="sidebar-nav">
        <NavLink to="/admin" className={({ isActive }) => (isActive ? "active" : "")}>Dashboard</NavLink>
        <NavLink to="/admin" className={({ isActive }) => (isActive ? "active" : "")}>Employees</NavLink>
        <NavLink to="/admin" className={({ isActive }) => (isActive ? "active" : "")}>Finance</NavLink>
        <NavLink to="/admin" className={({ isActive }) => (isActive ? "active" : "")}>Procurement</NavLink>
        <NavLink to="/admin" className={({ isActive }) => (isActive ? "active" : "")}>Inventory</NavLink>
        <NavLink to="/admin" className={({ isActive }) => (isActive ? "active" : "")}>Tasks</NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;