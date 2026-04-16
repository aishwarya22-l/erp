import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";
import Login from "./pages/auth/Login.jsx";
import Register from "./pages/auth/Register.jsx";
import Logout from "./pages/auth/Logout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Employees from "./pages/Employees.jsx";
import Finance from "./pages/Finance.jsx";
import Inventory from "./pages/Inventory.jsx";
import Procurement from "./pages/Procurement.jsx";
import Tasks from "./pages/Tasks.jsx";
import Vendors from "./pages/Vendors.jsx";
import Departments from "./pages/Departments.jsx";
import Roles from "./pages/Roles.jsx";
import CRM from "./pages/CRM.jsx";
import AdminDashboard from "./pages/admin/Admin.jsx";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/logout" element={<Logout />} />

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/finance" element={<Finance />} />
          <Route path="/crm" element={<CRM />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/roles" element={<Roles />} />
          <Route path="/vendors" element={<Vendors />} />
          <Route path="/procurement" element={<Procurement />} />
          <Route path="/tasks" element={<Tasks />} />

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;