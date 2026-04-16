import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import "./sidebar.css";

function Sidebar() {
  const { user } = useAuth();
  const role = user?.role?.toLowerCase() || null;
console.log("USER:", user);
console.log("ROLE:", role);
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">ERP System</div>

      <nav className="sidebar-nav">

        <NavLink to="/dashboard">Dashboard</NavLink>
  {/* <NavLink to="/roles">role</NavLink> */}
   {/* {(role === "admin" || role === "hr") && <NavLink to="/employees">Employees</NavLink>} */}
{role === "admin" && <NavLink to="/departments">Departments</NavLink>}
{role === "admin" && <NavLink to="/roles">Roles</NavLink>}
{/* {role === "finance" && <NavLink to="/finance">Finance</NavLink>}
{role === "procurement" && <NavLink to="/inventory">Inventory</NavLink>}
{role === "procurement" && <NavLink to="/vendors">Vendors</NavLink>}
{role === "procurement" && <NavLink to="/procurement">Procurement</NavLink>}
{(role === "procurement" || role === "hr") && <NavLink to="/tasks">Tasks</NavLink>} */}
        <NavLink to="/logout">Logout</NavLink>

      </nav>
    </aside>
  );
}

export default Sidebar;