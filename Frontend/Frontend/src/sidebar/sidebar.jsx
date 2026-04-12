import { Link } from "react-router-dom";
import "./sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>ERP System</h2>

      <nav>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/finance">Finance</Link>
        <Link to="/hr">HR</Link>
        <Link to="/crm">CRM</Link>
        <Link to="/inventory">Inventory</Link>
      </nav>
    </div>
  );
}

export default Sidebar;